"use strict";

const { loadClientConfig, getLeadMagnetConfig } = require("../lib/config");
const { validateSubmissionPayload, createRateLimiter } = require("../lib/validation");
const { inspectPdfAsset } = require("../lib/pdf");
const { createLeadStore } = require("../lib/lead-store");
const { sendLeadMagnetEmail } = require("../lib/email");

const defaultRateLimiter = createRateLimiter();

function getClientIp(req) {
  const forwarded = req.headers && (req.headers["x-forwarded-for"] || req.headers["X-Forwarded-For"]);
  if (typeof forwarded === "string" && forwarded.trim()) {
    return forwarded.split(",")[0].trim();
  }
  return (req.socket && req.socket.remoteAddress) || "unknown";
}

function sendJson(res, statusCode, body) {
  res.statusCode = statusCode;
  res.setHeader("Content-Type", "application/json; charset=utf-8");
  res.setHeader("Cache-Control", "no-store");
  res.end(JSON.stringify(body));
}

async function readJsonBody(req) {
  if (req.body && typeof req.body === "object") {
    return req.body;
  }
  if (typeof req.body === "string") {
    return JSON.parse(req.body);
  }
  return new Promise((resolve, reject) => {
    let raw = "";
    req.on("data", (chunk) => {
      raw += chunk;
      if (raw.length > 64 * 1024) {
        reject(new Error("Payload too large"));
      }
    });
    req.on("end", () => {
      if (!raw.trim()) return resolve({});
      try {
        resolve(JSON.parse(raw));
      } catch (err) {
        reject(err);
      }
    });
    req.on("error", reject);
  });
}

function createLeadMagnetHandler(deps = {}) {
  const rateLimiter = deps.rateLimiter || defaultRateLimiter;

  return async function leadMagnetHandler(req, res) {
    if (req.method !== "POST") {
      res.setHeader("Allow", "POST");
      return sendJson(res, 405, {
        ok: false,
        code: "METHOD_NOT_ALLOWED",
        message: "Method not allowed."
      });
    }

    const env = deps.env || process.env;
    const ip = getClientIp(req);
    const ipCheck = rateLimiter.checkIp(ip);
    if (!ipCheck.allowed) {
      res.setHeader("Retry-After", String(ipCheck.retryAfterSec));
      return sendJson(res, 429, {
        ok: false,
        code: "RATE_LIMITED",
        message: "Too many requests right now. Please wait a few minutes and try again."
      });
    }

    let body;
    try {
      body = await readJsonBody(req);
    } catch {
      return sendJson(res, 400, {
        ok: false,
        code: "INVALID_JSON",
        message: "Please enter a valid email address."
      });
    }

    const validation = validateSubmissionPayload(body, {
      now: deps.now ? deps.now() : Date.now()
    });
    if (!validation.ok) {
      return sendJson(res, validation.status, {
        ok: false,
        code: validation.code,
        message: validation.message
      });
    }

    const { email, firstName, leadMagnetId, marketingOptIn } = validation.data;

    let config;
    try {
      config = deps.config || loadClientConfig({ env, configPath: deps.configPath });
    } catch (err) {
      console.error("[lead-magnet] Failed to load client configuration:", err.message);
      return sendJson(res, 500, {
        ok: false,
        code: "CONFIG_ERROR",
        message: "We couldn't send your guide right now. Please try again."
      });
    }

    const leadMagnet = getLeadMagnetConfig(config, leadMagnetId);
    if (!leadMagnet) {
      return sendJson(res, 400, {
        ok: false,
        code: "UNKNOWN_LEAD_MAGNET",
        message: "We couldn't find that guide. Please refresh and try again."
      });
    }

    const pdfAsset = inspectPdfAsset(leadMagnet, {
      projectRoot: deps.projectRoot
    });
    if (!pdfAsset.valid) {
      console.error("[lead-magnet] Guide PDF verification failed:", pdfAsset.code, pdfAsset.reason);
      return sendJson(res, 503, {
        ok: false,
        code: "GUIDE_UNAVAILABLE",
        message: "We couldn't send your guide right now. Please try again later."
      });
    }

    const clientId = config.clientId || "default";
    const cooldownKey = `${clientId}:${leadMagnet.id}:${email}`;
    const emailCooldown = rateLimiter.checkEmailCooldown(cooldownKey);
    if (!emailCooldown.allowed) {
      res.setHeader("Retry-After", String(emailCooldown.retryAfterSec));
      return sendJson(res, 429, {
        ok: false,
        code: "DUPLICATE_RECENT",
        message: "We just sent your guide! Please check your inbox or wait a moment before requesting it again."
      });
    }

    const leadStore = deps.leadStore || createLeadStore({ env, fetchImpl: deps.fetchImpl });

    let savedRecord;
    try {
      const upsertResult = await leadStore.upsertLead({
        email,
        firstName,
        marketingOptIn,
        clientId,
        leadMagnet: leadMagnet.id,
        leadMagnetTitle: leadMagnet.title
      });
      savedRecord = upsertResult.lead;
    } catch (err) {
      console.error("[lead-magnet] Failed to persist lead:", err.message);
      return sendJson(res, 500, {
        ok: false,
        code: "LEAD_SAVE_FAILED",
        message: "We couldn't send your guide right now. Please try again."
      });
    }

    const publicPath = pdfAsset.publicPath.startsWith("/") ? pdfAsset.publicPath : `/${pdfAsset.publicPath}`;
    const downloadUrl = config.siteUrl ? `${config.siteUrl}${publicPath}` : publicPath;

    const emailResult = await sendLeadMagnetEmail({
      apiKey: env.RESEND_API_KEY,
      from: config.realtor && config.realtor.senderEmail,
      to: email,
      replyTo: config.realtor && config.realtor.email,
      config,
      leadMagnet,
      firstName,
      downloadUrl,
      pdfAsset,
      fetchImpl: deps.fetchImpl
    });

    if (!emailResult.ok) {
      console.error("[lead-magnet] Resend email delivery failed:", emailResult.code, emailResult.error);
      try {
        await leadStore.updateDeliveryStatus(savedRecord.id, {
          status: "failed",
          error: emailResult.error || emailResult.code
        });
      } catch (updateErr) {
        console.error("[lead-magnet] Failed to record failed delivery status:", updateErr.message);
      }

      return sendJson(res, 502, {
        ok: false,
        code: "EMAIL_DELIVERY_FAILED",
        leadSaved: true,
        retryable: true,
        message: "Your email was saved, but delivery failed. Please retry."
      });
    }

    try {
      await leadStore.updateDeliveryStatus(savedRecord.id, {
        status: "sent",
        resendMessageId: emailResult.id,
        error: null
      });
    } catch (updateErr) {
      console.error("[lead-magnet] Email sent but failed to update status:", updateErr.message);
    }

    rateLimiter.markEmailSent(cooldownKey);

    return sendJson(res, 200, {
      ok: true,
      status: "sent",
      leadId: savedRecord.id,
      leadMagnetId: leadMagnet.id,
      downloadUrl: publicPath,
      absoluteDownloadUrl: downloadUrl,
      downloadFilename: pdfAsset.downloadFilename,
      heading: "Your guide is ready!",
      message: "We've sent a copy with the download link to your email. You can also download it right now below."
    });
  };
}

module.exports = createLeadMagnetHandler();
module.exports.createLeadMagnetHandler = createLeadMagnetHandler;

"use strict";

const EMAIL_REGEX = /^[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-zA-Z0-9-]+(?:\.[a-zA-Z0-9-]+)+$/;
const MIN_HUMAN_SUBMIT_MS = 1200;

function sanitizeText(value, maxLength = 80) {
  if (typeof value !== "string") return "";
  return value
    .replace(/[\u0000-\u001F\u007F]/g, " ")
    .replace(/[<>]/g, "")
    .replace(/\s+/g, " ")
    .trim()
    .slice(0, maxLength);
}

function normalizeEmail(value) {
  if (typeof value !== "string") return "";
  return value.trim().toLowerCase();
}

function isValidEmail(email) {
  if (!email || email.length > 254) return false;
  if (!EMAIL_REGEX.test(email)) return false;
  const [local, domain] = email.split("@");
  if (!local || local.length > 64 || !domain || domain.length > 253) return false;
  if (local.startsWith(".") || local.endsWith(".") || local.includes("..")) return false;
  if (domain.includes("..")) return false;
  return true;
}

function validateSubmissionPayload(body, options = {}) {
  const now = typeof options.now === "number" ? options.now : Date.now();
  const minElapsedMs = typeof options.minElapsedMs === "number" ? options.minElapsedMs : MIN_HUMAN_SUBMIT_MS;

  if (!body || typeof body !== "object") {
    return {
      ok: false,
      status: 400,
      code: "INVALID_PAYLOAD",
      message: "Please enter a valid email address."
    };
  }

  // Honeypot spam check (must remain empty for human visitors)
  if (typeof body.website === "string" && body.website.trim().length > 0) {
    return {
      ok: false,
      status: 400,
      code: "SPAM_DETECTED",
      message: "We couldn't process your request right now. Please try again."
    };
  }

  // Timing anti-bot check (when client provides form render timestamp)
  if (body.startedAt !== undefined && body.startedAt !== null && body.startedAt !== "") {
    const startedAt = Number(body.startedAt);
    if (Number.isFinite(startedAt)) {
      const elapsed = now - startedAt;
      if (elapsed >= 0 && elapsed < minElapsedMs) {
        return {
          ok: false,
          status: 400,
          code: "TOO_FAST",
          message: "Please wait a moment and try submitting again."
        };
      }
    }
  }

  const firstName = sanitizeText(body.firstName || "", 80);
  if (!firstName) {
    return {
      ok: false,
      status: 400,
      code: "INVALID_NAME",
      message: "Please enter your name."
    };
  }

  const email = normalizeEmail(body.email);
  if (!isValidEmail(email)) {
    return {
      ok: false,
      status: 400,
      code: "INVALID_EMAIL",
      message: "Please enter a valid email address."
    };
  }

  const leadMagnetId = sanitizeText(body.leadMagnetId || "buyer-guide", 64);
  const marketingOptIn = Boolean(body.marketingOptIn);

  return {
    ok: true,
    data: {
      email,
      firstName,
      leadMagnetId,
      marketingOptIn
    }
  };
}

function createRateLimiter(options = {}) {
  const ipWindowMs = options.ipWindowMs || 10 * 60 * 1000; // 10 minutes
  const maxPerIp = options.maxPerIp || 10;
  const emailCooldownMs = options.emailCooldownMs || 15 * 1000; // 15 seconds for rapid duplicates

  const ipHits = new Map();
  const emailSentAt = new Map();

  function checkIp(ip, now = Date.now()) {
    const key = ip || "unknown";
    const recent = (ipHits.get(key) || []).filter((ts) => now - ts < ipWindowMs);
    if (recent.length >= maxPerIp) {
      ipHits.set(key, recent);
      return { allowed: false, retryAfterSec: Math.ceil((ipWindowMs - (now - recent[0])) / 1000) };
    }
    recent.push(now);
    ipHits.set(key, recent);
    return { allowed: true };
  }

  function checkEmailCooldown(compositeKey, now = Date.now()) {
    const lastSent = emailSentAt.get(compositeKey);
    if (lastSent && now - lastSent < emailCooldownMs) {
      return { allowed: false, retryAfterSec: Math.ceil((emailCooldownMs - (now - lastSent)) / 1000) };
    }
    return { allowed: true };
  }

  function markEmailSent(compositeKey, now = Date.now()) {
    emailSentAt.set(compositeKey, now);
  }

  function reset() {
    ipHits.clear();
    emailSentAt.clear();
  }

  return { checkIp, checkEmailCooldown, markEmailSent, reset };
}

module.exports = {
  MIN_HUMAN_SUBMIT_MS,
  sanitizeText,
  normalizeEmail,
  isValidEmail,
  validateSubmissionPayload,
  createRateLimiter
};

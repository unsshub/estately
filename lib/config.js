"use strict";

const fs = require("fs");
const path = require("path");

const DEFAULT_CONFIG_PATH = path.resolve(__dirname, "..", "config", "client-config.json");

function loadClientConfig(options = {}) {
  const configPath = options.configPath || DEFAULT_CONFIG_PATH;
  const env = options.env || process.env;

  const raw = fs.readFileSync(configPath, "utf8");
  const parsed = JSON.parse(raw);

  const siteUrl = resolveSiteUrl(parsed.siteUrl, env);
  const senderEmail = (env.RESEND_FROM_EMAIL || (parsed.realtor && parsed.realtor.senderEmail) || "").trim();

  return {
    ...parsed,
    siteUrl,
    realtor: {
      ...(parsed.realtor || {}),
      senderEmail
    }
  };
}

function resolveSiteUrl(configSiteUrl, env = process.env) {
  const explicit = (env.SITE_URL || "").trim();
  if (explicit) return explicit.replace(/\/+$/, "");

  const prodVercel = (env.VERCEL_PROJECT_PRODUCTION_URL || "").trim();
  if (prodVercel) {
    const normalized = /^https?:\/\//i.test(prodVercel) ? prodVercel : `https://${prodVercel}`;
    return normalized.replace(/\/+$/, "");
  }

  const previewVercel = (env.VERCEL_URL || "").trim();
  if (previewVercel) {
    const normalized = /^https?:\/\//i.test(previewVercel) ? previewVercel : `https://${previewVercel}`;
    return normalized.replace(/\/+$/, "");
  }

  return String(configSiteUrl || "").trim().replace(/\/+$/, "");
}

function getLeadMagnetConfig(config, leadMagnetId) {
  const id = String(leadMagnetId || "").trim();
  if (!config || !config.leadMagnets || !Object.prototype.hasOwnProperty.call(config.leadMagnets, id)) {
    return null;
  }
  return config.leadMagnets[id];
}

module.exports = {
  DEFAULT_CONFIG_PATH,
  loadClientConfig,
  resolveSiteUrl,
  getLeadMagnetConfig
};

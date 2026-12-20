"use strict";

const fs = require("fs");
const path = require("path");

// Resend caps total request payload at 40 MB; base64 adds ~33% overhead.
// Keeping raw attachment limit at 20 MB leaves generous headroom for email HTML/text.
const MAX_ATTACHMENT_BYTES = 20 * 1024 * 1024;
const PDF_MAGIC = Buffer.from("%PDF-", "ascii");

function resolveSafePath(projectRoot, relativePath) {
  const root = path.resolve(projectRoot);
  const resolved = path.resolve(root, relativePath);
  if (!resolved.startsWith(root + path.sep) && resolved !== root) {
    throw new Error("Configured PDF path escapes project root.");
  }
  return resolved;
}

function inspectPdfAsset(leadMagnet, options = {}) {
  const projectRoot = options.projectRoot || path.resolve(__dirname, "..");
  const maxAttachmentBytes = options.maxAttachmentBytes || MAX_ATTACHMENT_BYTES;

  if (!leadMagnet || !leadMagnet.pdfFile) {
    return {
      valid: false,
      code: "PDF_NOT_CONFIGURED",
      reason: "PDF path is not configured for this lead magnet."
    };
  }

  let filePath;
  try {
    filePath = resolveSafePath(projectRoot, leadMagnet.pdfFile);
  } catch (err) {
    return {
      valid: false,
      code: "PDF_INVALID_PATH",
      reason: err.message
    };
  }

  if (!fs.existsSync(filePath)) {
    return {
      valid: false,
      code: "PDF_MISSING",
      reason: `PDF file not found at ${leadMagnet.pdfFile}.`,
      filePath
    };
  }

  const stat = fs.statSync(filePath);
  if (!stat.isFile() || stat.size < 8) {
    return {
      valid: false,
      code: "PDF_INVALID",
      reason: `File at ${leadMagnet.pdfFile} is not a valid PDF document.`,
      filePath
    };
  }

  const fd = fs.openSync(filePath, "r");
  const headerBuf = Buffer.alloc(PDF_MAGIC.length);
  try {
    fs.readSync(fd, headerBuf, 0, PDF_MAGIC.length, 0);
  } finally {
    fs.closeSync(fd);
  }

  if (!headerBuf.equals(PDF_MAGIC)) {
    return {
      valid: false,
      code: "PDF_INVALID_HEADER",
      reason: `File at ${leadMagnet.pdfFile} does not have a valid %PDF- header.`,
      filePath
    };
  }

  const fileName = path.basename(filePath);
  return {
    valid: true,
    filePath,
    publicPath: leadMagnet.publicPath || `/${encodeURIComponent(fileName)}`,
    downloadFilename: leadMagnet.downloadFilename || fileName,
    sizeBytes: stat.size
  };
}

module.exports = {
  MAX_ATTACHMENT_BYTES,
  inspectPdfAsset
};

"use strict";

const RESEND_API_ENDPOINT = "https://api.resend.com/emails";

function escapeHtml(str) {
  return String(str || "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function buildContactLines(realtor) {
  const lines = [];
  if (realtor.phoneDisplay) lines.push(realtor.phoneDisplay);
  if (realtor.email) lines.push(realtor.email);
  return lines;
}

function buildGuideEmailContent({ config, leadMagnet, firstName, downloadUrl }) {
  const realtor = config.realtor || {};
  const brand = config.brand || {};
  const greeting = firstName ? `Hi ${firstName},` : "Hi,";
  const subject = leadMagnet.emailSubject || "Your Free Home Buying Guide Is Here!";
  const intro =
    leadMagnet.emailIntro ||
    "Thank you for requesting our Home Buying Guide.\n\nWe've prepared this guide to help you understand the home-buying process, make informed decisions, and feel more confident throughout your journey.";

  const introParagraphs = intro
    .split(/\n{2,}/)
    .map((p) => p.trim())
    .filter(Boolean);

  const contactLines = buildContactLines(realtor);

  const textParts = [
    greeting,
    "",
    ...introParagraphs.flatMap((p) => [p, ""]),
    "You can download your copy using the link below.",
    "",
    `Download Your Free Guide: ${downloadUrl}`,
    "",
    "If you have questions or need help with your real estate journey, feel free to get in touch.",
    "",
    "Best regards,",
    "",
    ...(realtor.fullName ? [realtor.fullName] : []),
    ...(brand.brokerage ? [brand.brokerage] : []),
    ...contactLines
  ];

  const htmlIntro = introParagraphs
    .map((p) => `<p style="margin:0 0 16px;color:#2E1C21;font-size:16px;line-height:1.6;">${escapeHtml(p)}</p>`)
    .join("");

  const htmlSignatureLines = [
    realtor.fullName ? `<strong style="color:#580816;">${escapeHtml(realtor.fullName)}</strong>` : "",
    brand.brokerage ? escapeHtml(brand.brokerage) : "",
    ...contactLines.map((line) => escapeHtml(line))
  ].filter(Boolean);

  const html = `<!DOCTYPE html>
<html lang="en">
<head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"></head>
<body style="margin:0;padding:24px 16px;background-color:#F7F4F0;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,sans-serif;">
  <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="max-width:580px;margin:0 auto;background:#FFFFFF;border-radius:16px;border:1px solid #E6DDD6;overflow:hidden;">
    <tr>
      <td style="background:#580816;padding:20px 28px;color:#F7F4F0;font-size:18px;font-weight:700;letter-spacing:0.01em;">
        ${escapeHtml(brand.name || "Estately")}
      </td>
    </tr>
    <tr>
      <td style="padding:32px 28px;">
        <p style="margin:0 0 16px;color:#2E1C21;font-size:16px;line-height:1.6;">${escapeHtml(greeting)}</p>
        ${htmlIntro}
        <p style="margin:0 0 22px;color:#2E1C21;font-size:16px;line-height:1.6;">You can download your copy using the link below.</p>
        <p style="margin:0 0 24px;">
          <a href="${escapeHtml(downloadUrl)}" style="display:inline-block;background:#580816;color:#F7F4F0;text-decoration:none;font-weight:600;font-size:15px;padding:13px 24px;border-radius:999px;">Download Your Free Guide</a>
        </p>
        <p style="margin:0 0 22px;color:#2E1C21;font-size:16px;line-height:1.6;">If you have questions or need help with your real estate journey, feel free to get in touch.</p>
        <p style="margin:0 0 8px;color:#2E1C21;font-size:16px;line-height:1.6;">Best regards,</p>
        <p style="margin:0;color:#554046;font-size:15px;line-height:1.6;">${htmlSignatureLines.join("<br>")}</p>
      </td>
    </tr>
  </table>
</body>
</html>`;

  return {
    subject,
    text: textParts.join("\n"),
    html
  };
}

async function sendLeadMagnetEmail({
  apiKey,
  from,
  to,
  replyTo,
  config,
  leadMagnet,
  firstName,
  downloadUrl,
  pdfAsset,
  fetchImpl = global.fetch
}) {
  if (!apiKey) {
    return {
      ok: false,
      code: "EMAIL_PROVIDER_NOT_CONFIGURED",
      error: "RESEND_API_KEY is not configured on the server."
    };
  }

  if (!from) {
    return {
      ok: false,
      code: "SENDER_NOT_CONFIGURED",
      error: "Sender email address is not configured."
    };
  }

  const { subject, text, html } = buildGuideEmailContent({
    config,
    leadMagnet,
    firstName,
    downloadUrl
  });

  const payload = {
    from,
    to: [to],
    subject,
    html,
    text
  };

  if (replyTo) {
    payload.reply_to = replyTo;
  }

  let response;
  try {
    response = await fetchImpl(RESEND_API_ENDPOINT, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json"
      },
      body: JSON.stringify(payload)
    });
  } catch (err) {
    return {
      ok: false,
      code: "EMAIL_NETWORK_ERROR",
      error: err && err.message ? err.message : "Network error contacting Resend."
    };
  }

  let data = null;
  try {
    data = await response.json();
  } catch {
    data = null;
  }

  if (!response.ok || !data || !data.id) {
    return {
      ok: false,
      code: "EMAIL_REJECTED",
      status: response.status,
      error: (data && (data.message || data.error)) || `Resend returned HTTP ${response.status}.`
    };
  }

  return {
    ok: true,
    id: data.id
  };
}

module.exports = {
  RESEND_API_ENDPOINT,
  buildGuideEmailContent,
  sendLeadMagnetEmail
};

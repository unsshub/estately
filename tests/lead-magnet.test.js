"use strict";

const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("fs");
const os = require("os");
const path = require("path");
const { chromium } = require("playwright-core");

const { loadClientConfig } = require("../lib/config");
const { validateSubmissionPayload, createRateLimiter } = require("../lib/validation");
const { inspectPdfAsset } = require("../lib/pdf");
const { createLocalJsonLeadStore, createSupabaseLeadStore } = require("../lib/lead-store");
const { buildGuideEmailContent } = require("../lib/email");
const { createLeadMagnetHandler } = require("../api/lead-magnet");
const { createServer } = require("../scripts/dev-server");

const PROJECT_ROOT = path.resolve(__dirname, "..");

function makeTempDir() {
  return fs.mkdtempSync(path.join(os.tmpdir(), "estately-test-"));
}

function makeMockReq(body, overrides = {}) {
  return {
    method: overrides.method || "POST",
    headers: overrides.headers || { "x-forwarded-for": "203.0.113.10" },
    socket: { remoteAddress: "203.0.113.10" },
    body
  };
}

function makeMockRes() {
  const headers = {};
  let resolveDone;
  const done = new Promise((r) => { resolveDone = r; });
  return {
    statusCode: 200,
    headers,
    body: "",
    setHeader(k, v) { headers[k.toLowerCase()] = v; },
    end(chunk) {
      if (chunk) this.body += chunk;
      resolveDone();
    },
    json() { return JSON.parse(this.body); },
    done
  };
}

function findChromiumExecutable() {
  const candidates = [
    process.env.CHROME_PATH,
    "/usr/bin/google-chrome",
    "/usr/bin/chromium",
    "/usr/bin/chromium-browser"
  ].filter(Boolean);
  let executablePath = candidates.find((p) => fs.existsSync(p));
  if (!executablePath && process.env.HOME) {
    const pwCache = path.join(process.env.HOME, ".cache/ms-playwright");
    if (fs.existsSync(pwCache)) {
      const dirs = fs.readdirSync(pwCache).filter((d) => d.startsWith("chromium"));
      for (const d of dirs) {
        for (const sub of ["chrome-linux/chrome", "chrome-linux64/chrome"]) {
          const p = path.join(pwCache, d, sub);
          if (fs.existsSync(p)) return p;
        }
      }
    }
  }
  return executablePath;
}

test("validation requires both name and valid email, and blocks honeypot/bot-speed submits", () => {
  const now = 10000;
  assert.equal(validateSubmissionPayload({ firstName: "", email: "user@example.com" }, { now }).code, "INVALID_NAME");
  assert.equal(validateSubmissionPayload({ firstName: "Alex", email: "" }, { now }).code, "INVALID_EMAIL");
  assert.equal(validateSubmissionPayload({ firstName: "Alex", email: "not-an-email" }, { now }).code, "INVALID_EMAIL");
  assert.equal(
    validateSubmissionPayload({ firstName: "Alex", email: "user@example.com", website: "http://spam.test" }, { now }).code,
    "SPAM_DETECTED"
  );
  assert.equal(
    validateSubmissionPayload({ firstName: "Alex", email: "user@example.com", startedAt: now - 200 }, { now }).code,
    "TOO_FAST"
  );

  const valid = validateSubmissionPayload(
    { email: "  Buyer@Example.COM ", firstName: " <b>Alex</b> ", leadMagnetId: "buyer-guide", startedAt: now - 3000 },
    { now }
  );
  assert.equal(valid.ok, true);
  assert.equal(valid.data.email, "buyer@example.com");
  assert.equal(valid.data.firstName, "bAlex/b");
});

test("real public/Buying a Home Guide.pdf exists and passes PDF validation", () => {
  const config = loadClientConfig();
  const asset = inspectPdfAsset(config.leadMagnets["buyer-guide"], { projectRoot: PROJECT_ROOT });
  assert.equal(asset.valid, true);
  assert.equal(asset.publicPath, "/Buying%20a%20Home%20Guide.pdf");
  assert.equal(asset.downloadFilename, "Buying a Home Guide.pdf");
  assert.ok(asset.sizeBytes > 100000, "Real PDF should be non-trivial in size");

  const tmp = makeTempDir();
  const missing = inspectPdfAsset({ pdfFile: "public/Buying a Home Guide.pdf" }, { projectRoot: tmp });
  assert.equal(missing.valid, false);
  assert.equal(missing.code, "PDF_MISSING");
});

test("email builder creates link-only email with realtor branding and deployed PDF URL", () => {
  const config = loadClientConfig({ env: { SITE_URL: "https://claire.estately.homes" } });
  const leadMagnet = config.leadMagnets["buyer-guide"];
  const content = buildGuideEmailContent({
    config,
    leadMagnet,
    firstName: "Jordan",
    downloadUrl: "https://claire.estately.homes/Buying%20a%20Home%20Guide.pdf"
  });

  assert.equal(content.subject, "Your Free Home Buying Guide Is Here!");
  assert.match(content.text, /Hi Jordan,/);
  assert.match(content.text, /https:\/\/claire\.estately\.homes\/Buying%20a%20Home%20Guide\.pdf/);
  assert.match(content.text, /Claire Vance/);
  assert.match(content.text, /Hearthstone Realty Group/);
  assert.doesNotMatch(content.text, /localhost/i);
  assert.match(content.html, /href="https:\/\/claire\.estately\.homes\/Buying%20a%20Home%20Guide\.pdf"/);
});

test("API handler saves lead, preserves lead on Resend failure, retries cleanly, and sends link-only email", async () => {
  const tmp = makeTempDir();
  const leadStore = createLocalJsonLeadStore({ filePath: path.join(tmp, "leads.json") });
  const rateLimiter = createRateLimiter({ emailCooldownMs: 60000 });
  const sentPayloads = [];
  let shouldFailResend = true;

  const mockFetch = async (_url, init) => {
    sentPayloads.push(JSON.parse(init.body));
    if (shouldFailResend) {
      return { ok: false, status: 500, json: async () => ({ message: "Resend upstream error" }) };
    }
    return { ok: true, status: 200, json: async () => ({ id: "re_msg_12345" }) };
  };

  const handler = createLeadMagnetHandler({
    projectRoot: PROJECT_ROOT,
    leadStore,
    rateLimiter,
    fetchImpl: mockFetch,
    env: {
      RESEND_API_KEY: "re_test_key",
      RESEND_FROM_EMAIL: "Claire Vance <guides@estately.homes>",
      SITE_URL: "https://claire.estately.homes"
    }
  });

  // 1. Resend fails -> lead preserved with status = 'failed' and retryable = true
  const resFail = makeMockRes();
  await handler(
    makeMockReq({ email: "alex@example.com", firstName: "Alex", leadMagnetId: "buyer-guide" }),
    resFail
  );
  assert.equal(resFail.statusCode, 502);
  const failBody = resFail.json();
  assert.equal(failBody.ok, false);
  assert.equal(failBody.leadSaved, true);
  assert.equal(failBody.retryable, true);

  let leads = leadStore.readAll();
  assert.equal(leads.length, 1);
  assert.equal(leads[0].email_delivery_status, "failed");

  // 2. Retry succeeds -> same row updated, link-only email sent (no attachments), public PDF URL returned
  shouldFailResend = false;
  const resOk = makeMockRes();
  await handler(
    makeMockReq({ email: "alex@example.com", firstName: "Alex", leadMagnetId: "buyer-guide" }),
    resOk
  );
  assert.equal(resOk.statusCode, 200);
  const okBody = resOk.json();
  assert.equal(okBody.ok, true);
  assert.equal(okBody.downloadUrl, "/Buying%20a%20Home%20Guide.pdf");
  assert.equal(okBody.absoluteDownloadUrl, "https://claire.estately.homes/Buying%20a%20Home%20Guide.pdf");
  assert.equal(okBody.downloadFilename, "Buying a Home Guide.pdf");
  assert.equal(sentPayloads[1].attachments, undefined);
  assert.match(sentPayloads[1].html, /https:\/\/claire\.estately\.homes\/Buying%20a%20Home%20Guide\.pdf/);

  leads = leadStore.readAll();
  assert.equal(leads.length, 1);
  assert.equal(leads[0].attempt_count, 2);
  assert.equal(leads[0].email_delivery_status, "sent");
  assert.equal(leads[0].resend_message_id, "re_msg_12345");

  // 3. Immediate duplicate submit after success -> rate-limited (429)
  const resDup = makeMockRes();
  await handler(
    makeMockReq({ email: "alex@example.com", firstName: "Alex", leadMagnetId: "buyer-guide" }),
    resDup
  );
  assert.equal(resDup.statusCode, 429);
});

test("Supabase lead store sends secure server-side upsert and status patch requests", async () => {
  const calls = [];
  const mockFetch = async (url, init) => {
    calls.push({ url, method: init.method, headers: init.headers });
    if (init.method === "GET") return { ok: true, json: async () => [] };
    if (init.method === "POST") return { ok: true, json: async () => [{ id: "supa-uuid-1", email_delivery_status: "pending" }] };
    return { ok: true, json: async () => [{ id: "supa-uuid-1", email_delivery_status: "sent" }] };
  };

  const store = createSupabaseLeadStore({
    supabaseUrl: "https://example.supabase.co",
    serviceRoleKey: "srv_secret_key",
    fetchImpl: mockFetch
  });

  const upserted = await store.upsertLead({
    email: "buyer@example.com",
    firstName: "Sam",
    marketingOptIn: true,
    clientId: "claire-vance",
    leadMagnet: "buyer-guide",
    leadMagnetTitle: "The Triangle Home Buyer's Guide"
  });
  assert.equal(upserted.lead.id, "supa-uuid-1");
  assert.equal(calls[1].headers.Authorization, "Bearer srv_secret_key");
  assert.match(calls[1].url, /on_conflict=client_id,lead_magnet,email/);

  const patched = await store.updateDeliveryStatus("supa-uuid-1", {
    status: "sent",
    resendMessageId: "re_999"
  });
  assert.equal(patched.email_delivery_status, "sent");
});

test("End-to-end browser workflow verifies public PDF URL, name+email validation, error retry, and thank-you download button", async () => {
  const executablePath = findChromiumExecutable();
  assert.ok(executablePath, "Chromium executable must be available for browser E2E test");

  const tmp = makeTempDir();
  const leadStore = createLocalJsonLeadStore({ filePath: path.join(tmp, "leads.json") });
  let failEmail = true;

  const handler = createLeadMagnetHandler({
    projectRoot: PROJECT_ROOT,
    leadStore,
    rateLimiter: createRateLimiter(),
    fetchImpl: async () => {
      if (failEmail) {
        return { ok: false, status: 500, json: async () => ({ message: "Temporary failure" }) };
      }
      return { ok: true, status: 200, json: async () => ({ id: "re_e2e_ok" }) };
    },
    env: {
      RESEND_API_KEY: "re_test_key",
      RESEND_FROM_EMAIL: "Claire Vance <guides@estately.homes>",
      SITE_URL: "https://claire.estately.homes"
    }
  });

  const server = createServer({ rootDir: PROJECT_ROOT, apiHandler: handler });
  await new Promise((resolve) => server.listen(0, "127.0.0.1", resolve));
  const port = server.address().port;
  const baseUrl = `http://127.0.0.1:${port}/`;

  // Verify direct public PDF URL responds with real PDF bytes
  const pdfRes = await fetch(`${baseUrl}Buying%20a%20Home%20Guide.pdf`);
  assert.equal(pdfRes.status, 200);
  assert.equal(pdfRes.headers.get("content-type"), "application/pdf");
  const pdfBytes = Buffer.from(await pdfRes.arrayBuffer());
  assert.equal(pdfBytes.subarray(0, 5).toString("ascii"), "%PDF-");
  assert.ok(pdfBytes.length > 100000);

  const browser = await chromium.launch({ executablePath, headless: true });
  try {
    const context = await browser.newContext({ acceptDownloads: true, viewport: { width: 1280, height: 900 } });
    const page = await context.newPage();
    await page.goto(baseUrl, { waitUntil: "networkidle" });
    await page.waitForTimeout(1400);

    const form = page.locator('[data-lead-magnet-form="buyer-guide"]');

    // 1. Missing name
    await form.locator("#bg-email").fill("jordan@example.com");
    await form.locator('button[type="submit"]').click();
    assert.match(await form.locator(".form-feedback").textContent(), /Please enter your name/);

    // 2. Invalid email
    await form.locator("#bg-name").fill("Jordan");
    await form.locator("#bg-email").fill("bad-email");
    await form.locator('button[type="submit"]').click();
    assert.match(await form.locator(".form-feedback").textContent(), /Please enter a valid email address/);

    // 3. Valid inputs when Resend fails -> retryable error, NO download button shown
    await form.locator("#bg-email").fill("jordan@example.com");
    await form.locator('button[type="submit"]').click();
    await page.waitForTimeout(300);
    assert.match(await form.locator(".form-feedback").textContent(), /Your email was saved, but delivery failed/);
    assert.equal(await form.locator(".form-feedback__download-btn").count(), 0);

    // 4. Retry when Resend succeeds -> inline thank-you state with working Download button
    failEmail = false;
    await form.locator('button[type="submit"]').click();
    const downloadBtn = form.locator(".form-feedback__download-btn");
    await downloadBtn.waitFor({ state: "visible" });
    assert.equal(await downloadBtn.getAttribute("href"), "/Buying%20a%20Home%20Guide.pdf");
    assert.equal(await downloadBtn.getAttribute("download"), "Buying a Home Guide.pdf");

    const downloadPromise = page.waitForEvent("download");
    await downloadBtn.click();
    const download = await downloadPromise;
    assert.equal(download.suggestedFilename(), "Buying a Home Guide.pdf");

    const savedLeads = leadStore.readAll();
    assert.equal(savedLeads.length, 1);
    assert.equal(savedLeads[0].email_delivery_status, "sent");
    assert.equal(savedLeads[0].attempt_count, 2);
  } finally {
    await browser.close();
    server.close();
  }
});

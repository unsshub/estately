"use strict";

const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("fs");
const path = require("path");
const { chromium } = require("playwright-core");

const { createServer } = require("../scripts/dev-server");

const PROJECT_ROOT = path.resolve(__dirname, "..");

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

test("public/Buying a Home Guide.pdf exists and is a valid PDF", () => {
  const pdfPath = path.join(PROJECT_ROOT, "public", "Buying a Home Guide.pdf");
  assert.equal(fs.existsSync(pdfPath), true, "PDF file must remain in public/");
  const bytes = fs.readFileSync(pdfPath);
  assert.equal(bytes.subarray(0, 5).toString("ascii"), "%PDF-");
  assert.ok(bytes.length > 100000, "PDF should be non-trivial in size");
});

test("vercel.json serves root outputDirectory and rewrites top-level PDFs to public/", () => {
  const vercelCfg = JSON.parse(fs.readFileSync(path.join(PROJECT_ROOT, "vercel.json"), "utf8"));
  assert.equal(vercelCfg.framework, null);
  assert.equal(vercelCfg.outputDirectory, ".");
  assert.ok(Array.isArray(vercelCfg.rewrites) && vercelCfg.rewrites.length > 0);
  assert.equal(vercelCfg.rewrites[0].source, "/:file([^/]+\\.pdf)");
  assert.equal(vercelCfg.rewrites[0].destination, "/public/:file");
});

test("no Resend, Supabase, API key, or serverless persistence files remain", () => {
  const removedPaths = [
    "api",
    "lib",
    "supabase",
    ".env.example"
  ];
  for (const rel of removedPaths) {
    assert.equal(fs.existsSync(path.join(PROJECT_ROOT, rel)), false, `${rel} should be removed`);
  }

  const activeFiles = [
    "index.html",
    "thank-you.html",
    "app.js",
    "config/client-config.json",
    "vercel.json",
    "scripts/dev-server.js",
    "package.json"
  ];
  const forbiddenPattern = /resend|supabase|RESEND_API_KEY|SUPABASE_URL|SUPABASE_SERVICE_ROLE_KEY|\/api\/lead-magnet/i;

  for (const rel of activeFiles) {
    const content = fs.readFileSync(path.join(PROJECT_ROOT, rel), "utf8");
    assert.doesNotMatch(content, forbiddenPattern, `${rel} must not reference Resend, Supabase, API keys, or /api/lead-magnet`);
  }
});

test("End-to-end browser workflow verifies validation, redirect to thank-you page, no external API calls, and PDF download", async () => {
  const executablePath = findChromiumExecutable();
  assert.ok(executablePath, "Chromium executable must be available for browser E2E test");

  const server = createServer({ rootDir: PROJECT_ROOT });
  await new Promise((resolve) => server.listen(0, "127.0.0.1", resolve));
  const port = server.address().port;
  const baseUrl = `http://127.0.0.1:${port}/`;

  // Homepage (/) serves index.html with HTTP 200
  const homeRes = await fetch(baseUrl);
  assert.equal(homeRes.status, 200);
  assert.match(homeRes.headers.get("content-type") || "", /text\/html/);
  const homeHtml = await homeRes.text();
  assert.match(homeHtml, /Room to grow, right here at home\./);

  // Direct public PDF URL serves real PDF bytes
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

    const apiRequests = [];
    page.on("request", (req) => {
      const url = req.url();
      if (url.includes("/api/") || url.includes("resend") || url.includes("supabase")) {
        apiRequests.push(url);
      }
    });

    await page.goto(baseUrl, { waitUntil: "networkidle" });

    const form = page.locator('[data-lead-magnet-form="buyer-guide"]');

    // 1. Empty submission blocked (missing name)
    await form.locator('button[type="submit"]').click();
    assert.match(await form.locator(".form-feedback").textContent(), /Please enter your name/);
    assert.equal(new URL(page.url()).pathname, "/");

    // 2. Missing email blocked
    await form.locator("#bg-name").fill("Jordan");
    await form.locator('button[type="submit"]').click();
    assert.match(await form.locator(".form-feedback").textContent(), /Please enter a valid email address/);
    assert.equal(new URL(page.url()).pathname, "/");

    // 3. Invalid email blocked
    await form.locator("#bg-email").fill("not-an-email");
    await form.locator('button[type="submit"]').click();
    assert.match(await form.locator(".form-feedback").textContent(), /Please enter a valid email address/);
    assert.equal(new URL(page.url()).pathname, "/");

    // 4. Valid submission redirects to thank-you.html without external API calls
    await form.locator("#bg-email").fill("jordan@example.com");
    await Promise.all([
      page.waitForURL(/\/thank-you\.html$/),
      form.locator('button[type="submit"]').click()
    ]);

    assert.equal(apiRequests.length, 0, "No external or backend API calls should be made");

    // 5. Thank-you page displays exact success message & prominent download button, with no email/save claims
    const headingText = (await page.locator("#thankYouHeading").textContent()).trim();
    assert.equal(headingText, "Your free homebuying guide is ready!");

    const bodyText = (await page.locator("main").textContent()).toLowerCase();
    assert.doesNotMatch(bodyText, /email\s+(was|has been)\s+sent|sent\s+to\s+your\s+email|check\s+your\s+inbox|saved/);

    const downloadBtn = page.locator("#downloadGuideBtn");
    await downloadBtn.waitFor({ state: "visible" });
    assert.equal((await downloadBtn.textContent()).trim(), "Download Your Free Guide");
    assert.equal(await downloadBtn.getAttribute("href"), "/Buying%20a%20Home%20Guide.pdf");
    assert.equal(await downloadBtn.getAttribute("download"), "Buying a Home Guide.pdf");

    // 6. Clicking the button downloads the existing PDF
    const downloadPromise = page.waitForEvent("download");
    await downloadBtn.click();
    const download = await downloadPromise;
    assert.equal(download.suggestedFilename(), "Buying a Home Guide.pdf");
  } finally {
    await browser.close();
    server.close();
  }
});

test("Social media links point to real client profiles (new tab), hide unprovided profiles, and map renders on desktop & mobile", async () => {
  const executablePath = findChromiumExecutable();
  assert.ok(executablePath, "Chromium executable must be available for browser E2E test");

  const server = createServer({ rootDir: PROJECT_ROOT });
  await new Promise((resolve) => server.listen(0, "127.0.0.1", resolve));
  const baseUrl = `http://127.0.0.1:${server.address().port}/`;

  const browser = await chromium.launch({ executablePath, headless: true });
  try {
    // Desktop check
    const desktopCtx = await browser.newContext({ viewport: { width: 1280, height: 900 } });
    const page = await desktopCtx.newPage();
    await page.goto(baseUrl, { waitUntil: "networkidle" });

    // Check all visible social links
    const socialLinks = await page.evaluate(() => {
      return Array.from(document.querySelectorAll("a[data-social-link]")).map((a) => ({
        key: a.getAttribute("data-social-link"),
        href: a.getAttribute("href"),
        target: a.getAttribute("target"),
        rel: a.getAttribute("rel"),
        hidden: a.hasAttribute("hidden") || getComputedStyle(a).display === "none"
      }));
    });

    const visibleSocial = socialLinks.filter((l) => !l.hidden);
    assert.ok(visibleSocial.length >= 6, "Expected visible Instagram and Threads links across utility bar, bio, social callout, contact, and footer");

    for (const link of visibleSocial) {
      assert.equal(link.target, "_blank", `Social link ${link.key} must open in a new tab`);
      assert.match(link.rel || "", /noopener/, `Social link ${link.key} must include rel=noopener`);
      if (link.key === "realtor.instagramUrl") {
        assert.equal(link.href, "https://www.instagram.com/juanguzmanrealestatenj_pa/");
      } else if (link.key === "realtor.threadsUrl") {
        assert.equal(link.href, "https://www.threads.com/@juanguzmanrealestatenj_pa");
      } else {
        assert.fail(`Unexpected visible social link: ${link.key}`);
      }
    }

    // Unprovided Facebook and TikTok links must be hidden
    const unprovidedSocial = socialLinks.filter((l) =>
      ["realtor.facebookGroupUrl", "realtor.tiktokUrl"].includes(l.key)
    );
    assert.ok(unprovidedSocial.length > 0 && unprovidedSocial.every((l) => l.hidden), "Unprovided social links must be hidden");

    // Supplied phone and email links must be visible & clickable
    const contactStates = await page.evaluate(() => {
      return Array.from(document.querySelectorAll("[data-contact-link]")).map((el) => {
        const anchor = el.tagName === "A" ? el : el.querySelector("a");
        return {
          key: el.getAttribute("data-contact-link"),
          href: anchor ? anchor.getAttribute("href") : null,
          hidden: el.hasAttribute("hidden") || getComputedStyle(el).display === "none"
        };
      });
    });

    const phoneContacts = contactStates.filter((c) => c.key === "realtor.phoneHref");
    assert.ok(phoneContacts.length >= 3, "Expected phone links in utility bar, contact section, and footer");
    assert.ok(phoneContacts.every((c) => !c.hidden && c.href === "tel:+16092518351"), "Phone links must be visible and clickable");

    const emailContacts = contactStates.filter((c) => c.key === "realtor.emailHref");
    assert.ok(emailContacts.length >= 3, "Expected email links in utility bar, contact section, and footer");
    assert.ok(emailContacts.every((c) => !c.hidden && c.href === "mailto:juan.guzman.312385@exprealty.com"), "Email links must be visible and clickable");

    const allHrefs = await page.evaluate(() =>
      Array.from(document.querySelectorAll("a[href]")).map((a) => a.getAttribute("href"))
    );
    for (const href of allHrefs) {
      assert.doesNotMatch(href, /^https?:\/\/(www\.)?(fb\.com|facebook\.com|ig\.com|instagram\.com|tiktok\.com)\/?$/i);
    }

    // Desktop map check
    const mapFrame = page.locator("#clientMapFrame");
    await mapFrame.scrollIntoViewIfNeeded();
    await mapFrame.waitFor({ state: "visible" });
    const desktopBox = await mapFrame.boundingBox();
    assert.ok(desktopBox && desktopBox.width > 300 && desktopBox.height >= 260, "Desktop map must render with visible dimensions");
    assert.equal(
      await mapFrame.getAttribute("src"),
      "https://maps.google.com/maps?q=New%20Jersey%20%26%20Pennsylvania&t=&z=11&ie=UTF8&iwloc=&output=embed"
    );

    const fallbackLink = page.locator("#mapFallbackLink");
    await fallbackLink.waitFor({ state: "visible" });
    assert.equal(
      await fallbackLink.getAttribute("href"),
      "https://www.google.com/maps/dir/?api=1&destination=New%20Jersey%20%26%20Pennsylvania"
    );
    assert.equal(await fallbackLink.getAttribute("target"), "_blank");
    await desktopCtx.close();

    // Mobile check
    const mobileCtx = await browser.newContext({ viewport: { width: 390, height: 844 } });
    const mobilePage = await mobileCtx.newPage();
    await mobilePage.goto(baseUrl, { waitUntil: "networkidle" });
    const mobileMap = mobilePage.locator("#clientMapFrame");
    await mobileMap.scrollIntoViewIfNeeded();
    await mobileMap.waitFor({ state: "visible" });
    const mobileBox = await mobileMap.boundingBox();
    assert.ok(mobileBox && mobileBox.width > 250 && mobileBox.width <= 390 && mobileBox.height >= 250, "Mobile map must be visible and fit viewport");
    await mobileCtx.close();
  } finally {
    await browser.close();
    server.close();
  }
});

#!/usr/bin/env node
"use strict";

const http = require("http");
const fs = require("fs");
const path = require("path");
const leadMagnetHandler = require("../api/lead-magnet");

const ROOT = path.resolve(__dirname, "..");

function loadDotEnv(filename) {
  const filePath = path.join(ROOT, filename);
  if (!fs.existsSync(filePath)) return;
  const lines = fs.readFileSync(filePath, "utf8").split(/\r?\n/);
  for (const line of lines) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith("#")) continue;
    const eqIdx = trimmed.indexOf("=");
    if (eqIdx <= 0) continue;
    const key = trimmed.slice(0, eqIdx).trim();
    let val = trimmed.slice(eqIdx + 1).trim();
    if ((val.startsWith('"') && val.endsWith('"')) || (val.startsWith("'") && val.endsWith("'"))) {
      val = val.slice(1, -1);
    }
    if (process.env[key] === undefined) {
      process.env[key] = val;
    }
  }
}

const MIME_TYPES = {
  ".html": "text/html; charset=utf-8",
  ".js": "application/javascript; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".png": "image/png",
  ".svg": "image/svg+xml",
  ".pdf": "application/pdf"
};

function createServer(options = {}) {
  const rootDir = options.rootDir || ROOT;
  const apiHandler = options.apiHandler || leadMagnetHandler;

  return http.createServer(async (req, res) => {
    const urlPath = (req.url || "/").split("?")[0];

    if (urlPath === "/api/lead-magnet") {
      return apiHandler(req, res);
    }

    let decodedPath;
    try {
      decodedPath = decodeURIComponent(urlPath);
    } catch {
      res.writeHead(400);
      res.end("Bad request");
      return;
    }

    let relativePath = decodedPath === "/" ? "index.html" : decodedPath.replace(/^\/+/, "");
    if (relativePath.toLowerCase().endsWith(".pdf") && !relativePath.startsWith("public/")) {
      relativePath = path.join("public", relativePath);
    }

    const filePath = path.resolve(rootDir, relativePath);
    if (!filePath.startsWith(path.resolve(rootDir) + path.sep) && filePath !== path.resolve(rootDir)) {
      res.writeHead(403);
      res.end("Forbidden");
      return;
    }

    // Never serve server-only files or env files statically
    const blockedPrefixes = ["api/", "lib/", "data/", "supabase/", ".env"];
    if (blockedPrefixes.some((prefix) => relativePath.startsWith(prefix))) {
      res.writeHead(404);
      res.end("Not found");
      return;
    }

    if (fs.existsSync(filePath) && fs.statSync(filePath).isFile()) {
      const ext = path.extname(filePath).toLowerCase();
      res.writeHead(200, {
        "Content-Type": MIME_TYPES[ext] || "application/octet-stream",
        "X-Content-Type-Options": "nosniff"
      });
      fs.createReadStream(filePath).pipe(res);
      return;
    }

    res.writeHead(404);
    res.end("Not found");
  });
}

if (require.main === module) {
  loadDotEnv(".env");
  loadDotEnv(".env.local");
  const port = Number(process.env.PORT) || 3000;
  const server = createServer();
  server.listen(port, "127.0.0.1", () => {
    console.log(`Estately dev server running at http://127.0.0.1:${port}`);
  });
}

module.exports = { createServer };

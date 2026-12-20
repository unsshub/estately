"use strict";

const fs = require("fs");
const path = require("path");
const crypto = require("crypto");

function getDefaultLocalStorePath(env = process.env) {
  if (env.VERCEL === "1") {
    return "/tmp/estately-leads.json";
  }
  return path.resolve(__dirname, "..", "data", "leads.local.json");
}

function createLocalJsonLeadStore(options = {}) {
  const filePath = options.filePath || getDefaultLocalStorePath(options.env);

  function readAll() {
    if (!fs.existsSync(filePath)) return [];
    const raw = fs.readFileSync(filePath, "utf8").trim();
    if (!raw) return [];
    try {
      const parsed = JSON.parse(raw);
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  }

  function writeAll(records) {
    fs.mkdirSync(path.dirname(filePath), { recursive: true });
    const tmpPath = `${filePath}.${process.pid}.${Date.now()}.tmp`;
    fs.writeFileSync(tmpPath, JSON.stringify(records, null, 2), "utf8");
    fs.renameSync(tmpPath, filePath);
  }

  async function upsertLead(input) {
    const records = readAll();
    const nowIso = new Date().toISOString();
    const idx = records.findIndex(
      (r) =>
        r.client_id === input.clientId &&
        r.lead_magnet === input.leadMagnet &&
        r.email === input.email
    );

    if (idx >= 0) {
      const existing = records[idx];
      const updated = {
        ...existing,
        first_name: input.firstName || existing.first_name || "",
        marketing_opt_in: Boolean(input.marketingOptIn || existing.marketing_opt_in),
        lead_magnet_title: input.leadMagnetTitle || existing.lead_magnet_title,
        updated_at: nowIso,
        attempt_count: (existing.attempt_count || 1) + 1,
        email_delivery_status: "pending",
        last_error: null
      };
      records[idx] = updated;
      writeAll(records);
      return { lead: updated, isDuplicate: true, previousStatus: existing.email_delivery_status };
    }

    const created = {
      id: crypto.randomUUID(),
      email: input.email,
      first_name: input.firstName || "",
      marketing_opt_in: Boolean(input.marketingOptIn),
      client_id: input.clientId,
      lead_magnet: input.leadMagnet,
      lead_magnet_title: input.leadMagnetTitle || input.leadMagnet,
      submitted_at: nowIso,
      updated_at: nowIso,
      attempt_count: 1,
      email_delivery_status: "pending",
      resend_message_id: null,
      last_error: null
    };

    records.push(created);
    writeAll(records);
    return { lead: created, isDuplicate: false, previousStatus: null };
  }

  async function updateDeliveryStatus(id, update) {
    const records = readAll();
    const idx = records.findIndex((r) => r.id === id);
    if (idx < 0) return null;

    records[idx] = {
      ...records[idx],
      email_delivery_status: update.status,
      resend_message_id: update.resendMessageId || records[idx].resend_message_id || null,
      last_error: update.error || null,
      updated_at: new Date().toISOString()
    };
    writeAll(records);
    return records[idx];
  }

  return {
    driver: "local-json",
    filePath,
    upsertLead,
    updateDeliveryStatus,
    readAll
  };
}

function createSupabaseLeadStore(options = {}) {
  const supabaseUrl = String(options.supabaseUrl || "").replace(/\/+$/, "");
  const serviceRoleKey = String(options.serviceRoleKey || "");
  const fetchImpl = options.fetchImpl || global.fetch;

  if (!supabaseUrl || !serviceRoleKey) {
    throw new Error("Supabase URL and service-role key are required.");
  }

  const baseHeaders = {
    apikey: serviceRoleKey,
    Authorization: `Bearer ${serviceRoleKey}`,
    "Content-Type": "application/json"
  };

  async function findExisting(clientId, leadMagnet, email) {
    const params = new URLSearchParams({
      client_id: `eq.${clientId}`,
      lead_magnet: `eq.${leadMagnet}`,
      email: `eq.${email}`,
      select: "*"
    });
    const res = await fetchImpl(`${supabaseUrl}/rest/v1/leads?${params.toString()}`, {
      method: "GET",
      headers: baseHeaders
    });
    if (!res.ok) {
      throw new Error(`Supabase lookup failed (${res.status}).`);
    }
    const rows = await res.json();
    return Array.isArray(rows) && rows.length > 0 ? rows[0] : null;
  }

  async function upsertLead(input) {
    const existing = await findExisting(input.clientId, input.leadMagnet, input.email);
    const nowIso = new Date().toISOString();

    const payload = existing
      ? {
          id: existing.id,
          email: input.email,
          first_name: input.firstName || existing.first_name || "",
          marketing_opt_in: Boolean(input.marketingOptIn || existing.marketing_opt_in),
          client_id: input.clientId,
          lead_magnet: input.leadMagnet,
          lead_magnet_title: input.leadMagnetTitle || existing.lead_magnet_title,
          submitted_at: existing.submitted_at,
          updated_at: nowIso,
          attempt_count: (existing.attempt_count || 1) + 1,
          email_delivery_status: "pending",
          last_error: null
        }
      : {
          email: input.email,
          first_name: input.firstName || "",
          marketing_opt_in: Boolean(input.marketingOptIn),
          client_id: input.clientId,
          lead_magnet: input.leadMagnet,
          lead_magnet_title: input.leadMagnetTitle || input.leadMagnet,
          submitted_at: nowIso,
          updated_at: nowIso,
          attempt_count: 1,
          email_delivery_status: "pending",
          last_error: null
        };

    const res = await fetchImpl(
      `${supabaseUrl}/rest/v1/leads?on_conflict=client_id,lead_magnet,email`,
      {
        method: "POST",
        headers: {
          ...baseHeaders,
          Prefer: "resolution=merge-duplicates,return=representation"
        },
        body: JSON.stringify(payload)
      }
    );

    if (!res.ok) {
      throw new Error(`Supabase upsert failed (${res.status}).`);
    }

    const rows = await res.json();
    const lead = Array.isArray(rows) ? rows[0] : rows;
    return {
      lead,
      isDuplicate: Boolean(existing),
      previousStatus: existing ? existing.email_delivery_status : null
    };
  }

  async function updateDeliveryStatus(id, update) {
    const params = new URLSearchParams({ id: `eq.${id}` });
    const res = await fetchImpl(`${supabaseUrl}/rest/v1/leads?${params.toString()}`, {
      method: "PATCH",
      headers: {
        ...baseHeaders,
        Prefer: "return=representation"
      },
      body: JSON.stringify({
        email_delivery_status: update.status,
        resend_message_id: update.resendMessageId || null,
        last_error: update.error || null,
        updated_at: new Date().toISOString()
      })
    });

    if (!res.ok) {
      throw new Error(`Supabase status update failed (${res.status}).`);
    }

    const rows = await res.json();
    return Array.isArray(rows) ? rows[0] : rows;
  }

  return {
    driver: "supabase",
    upsertLead,
    updateDeliveryStatus
  };
}

function createLeadStore(options = {}) {
  const env = options.env || process.env;
  const supabaseUrl = options.supabaseUrl || env.SUPABASE_URL;
  const serviceRoleKey = options.serviceRoleKey || env.SUPABASE_SERVICE_ROLE_KEY;

  if (supabaseUrl && serviceRoleKey) {
    return createSupabaseLeadStore({
      supabaseUrl,
      serviceRoleKey,
      fetchImpl: options.fetchImpl
    });
  }

  return createLocalJsonLeadStore({
    filePath: options.filePath,
    env
  });
}

module.exports = {
  createLeadStore,
  createLocalJsonLeadStore,
  createSupabaseLeadStore
};

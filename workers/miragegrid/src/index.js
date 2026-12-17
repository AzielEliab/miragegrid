/**
 * MirageGrid app Worker (name: miragegrid).
 * Cap-7 LIVE shuffle + FragGate doors. Not the download-tracker.
 * Author: Aziel Eliab only.
 */

import { handleMeshApi, outlastHonesty, refuseCallGenerator, refuseGetEnableOrPlant } from "../../download-tracker/src/mesh.js";
import {
  BANNER,
  MOTTO,
  PRODUCT,
  VERSION,
  handleEgressRequest,
  hostedAssign,
  listNodes,
  receiptFromDict,
  hashOk,
  makePool,
  verifyReceipt,
} from "../../download-tracker/src/runtime.js";
import {
  APP_HOST,
  DOWNLOAD_HOST,
  FACTORY_LABELS,
  IDENTITY,
  aznetCite,
  cap7Roster,
  cap7ShuffleDict,
  factorySeparation,
  hostedBridgeDoors,
  plannedEgressSlot,
  publicGateway,
} from "./cap7.js";
import { plannedAdaptation } from "../../download-tracker/src/mesh.js";
import { applyUpdate, ping, shuffleCite } from "./shuffle.js";
import { handleSidenet } from "./sidenet.js";
import { citeDocument, renderIndexHtml } from "./homepage.js";
import {
  INDEXNOW_KEY,
  aiTxt,
  contentSignalHeaders,
  llmsTxt,
  renderDoorsHtml,
  robotsTxt,
  sitemapXml,
} from "./discovery.js";
import { EGRESS_SPEC } from "./egress.js";
import { attestCite, attestSyntactic, cap7OperatorHold, mcpCite, mcpPostRefuse, overlayPublicLandHonesty } from "./public_paths.js";
import { deployStamp } from "./build-stamp.js";

const SKILL = `---
name: MirageGrid
description: Use when assigning a session node or citing the Cap-7 mesh-only names plane (public_icann false; not an ICANN registrar and not a public DNS publish). Dual surface: named app Worker /v1 + catalog MCP. Author Aziel Eliab.
---

# MirageGrid

Named app Worker: \`https://miragegrid.vibelock.workers.dev\`

Cap-7 mesh-only shuffle on the names plane (control-plane coordination; public_icann false; not an ICANN DNS publish and not a public DNS publish). Nodes ping this Worker until they land on one factory name. That land is the update label for the round. It is not an ICANN host. No single hard-coded Cap-7 host.

Download plane (separate): \`https://miragegrid-download-tracker.vibelock.workers.dev\`

Always send \`User-Agent: Mozilla/5.0\`.

| Method | Path | What |
|--------|------|------|
| GET | \`/mcp\` | Public cite map (not JSON-RPC exec). Catalog MCP stays on AZ runtime. |
| GET | \`/land\` | Cap-7 shuffle land cite (alias of \`/v1/shuffle/land\`). GET never plants. |
| GET | \`/attest\` | Attest cite: syntactic prev+lockset only; ChainLock/zkattest SLOT. |
| POST | \`/attest\` | Syntactic prev+lockset check → land coordination (not zkattest). |
| GET | \`/bridge\` | Cite door for aziel-runtime. Cap-7 shuffle + honesty. Not a LIVE factory stamp. |
| GET | \`/v1/shuffle\` | CAP7-SHUFFLE-1.0 cite. |
| POST | \`/v1/shuffle/ping\` | Ping until land. |
| POST | \`/v1/shuffle/update\` | Update via the landed Cap-7 site. |
| GET | \`/v1/cap7\` | Seven factory sites. Four design pairs, three decoys. resolves_to_hub false. Not a LIVE stamp. |
| GET | \`/v1/aznet\` | AZnet pairing cite. sidenet = AZnet. Not ICANN. |
| POST | \`/v1/aznet/access\` | AZnet token + AZ Browser flag, or one of 2 browser gateways. |
| GET | \`/v1/health\` | Liveness plus deploy tip (\`tip\` / \`git_sha\`) and Cloudflare \`version_id\`. Names-plane \`cap7_live\` and \`cap7_factory_live\` are true. Registrar, ICANN, and public egress stay false. |
| GET | \`/stats\` / \`/v1/stats\` | Honest app/download-plane stats. |
| GET | \`/v1/skill\` | This markdown. |
| GET | \`/v1/nodes\` | 25 mesh nodes. |
| GET | \`/v1/doctor\` | Law stamp + Worker role. |
| POST | \`/v1/assign\` | Session circuit. Region label, sticky_key, and Cap-7 land rotate stamp the control plane. Public egress IPs and painted endpoints refuse. |
| GET | \`/v1/egress\` | MG-EGRESS-1.0 cite. Cap-7 geo / sticky mesh / land rotate are LIVE. Public egress IP is not. |
| POST | \`/v1/egress/geo\` | LIVE geo-target. Region label on a mesh node and a Cap-7 land. Not an IP exit. Alias: \`POST /v1/geo-target\`. |
| POST | \`/v1/egress/sticky\` | LIVE session-stick. Not a sticky public IP. Alias of \`POST /v1/session/sticky\`. |
| POST | \`/v1/egress/rotate\` | LIVE egress-rotate. Next Cap-7 factory land. Not packet egress. Alias: \`POST /v1/egress-rotate\`. |
| POST | \`/v1/session/sticky\` | Bind sticky_key to one mesh node and one Cap-7 site. Optional TTL is a time-bucket hash. Not an IP. Alias: \`POST /v1/session-stick\`. |
| POST | \`/v1/verify-receipt\` | Verify receipt. |
| GET | \`/v1/mesh\` | PROXY. Node mesh ON (\`mesh_node_live\`, \`alt_internet\`, \`packet_path\`). GET never enables radios. Cap-7 names-only. |
| GET | \`/llms.txt\` \`/ai.txt\` \`/.well-known/ai.txt\` | First-party agent maps. Mesh-only. \`public_icann: false\`. Not a public DNS publish. |
| GET | \`/sitemap.xml\` \`/robots.txt\` | Growth-ON discovery. Sitemap lists first-party canonical URLs with \`lastmod\`. |
| GET | \`/doors\` | Ecosystem cross-reference of the ten live public sites. Not a download-tracker door. |

Naming lock: sidenet = AZnet. Cap-7 mesh DNS pairs with AZnet and AZ Browser. Softwares stay frozen. \`public_icann\` stays false. AZ Generator is not callable (\`AZG-NOT-CALLABLE\`). Exactly 2 Cap-7 names are public browser gateways (\`azgrid\`, \`azbooth\`). Other mesh names need an AZnet pairing token and an azbrowser flag. This Worker does not verify that token, does not run the AZnet engine, and does not run Node Gate claim/plant/flag/restore. \`radio_phy: false\`. Cap-7 is a mesh DNS factory (4 hub mirrors + 3 decoys), separate from per-node \`.aziel\` slots. It is not a public ICANN registrar and is not typed on ICANN DNS. Internet reaches the four hub websites. Public index names use .aziel (AZ.AzielEliab.aziel, AZ.AzielCorpusLibrary.aziel, AZ.Godlock.aziel, AZ.HeDidntJump.aziel). Factory cite honesty is names-plane (control-plane coordination). public_icann stays false. That cite is not an ICANN DNS publish. Live nodes anchor the factory and those doors. FragGate is THE exec door.

**THIS IS NOT:** a VPN, an anonymity network, AZVPN, or hosted packet forwarding (\`packet_forwarding: false\`).

## Cap-7 control plane (LIVE)

\`geo-target\`, \`session-stick\`, and \`egress-rotate\` are **LIVE**. \`live: true\`. They do not publish Cap-7 names on ICANN DNS and they do not hop packets.

- \`geo-target\` — region label metadata on assign or shuffle land. \`ip_exit: false\`. No Cloudflare geo-exit pool.
- \`session-stick\` — same \`sticky_key\` keeps the same node id and the same Cap-7 site. A TTL is \`floor(unix/ttl)\` inside the digest. \`sticky_public_ip: false\`.
- \`egress-rotate\` — rotate the factory land label. The update URL does not change. \`ip_rotated: false\`.

These three are live on this Worker. CLEARED: Softwares companion on aziel-runtime (tip ed3350c57a870c11c36efec11378581e04ec4777, version_id 8a416c9b-076b-4ed1-bf3a-2baa85b76733) lists \`geo-target\`, \`session-stick\`, and \`egress-rotate\` in \`public_door_ops\` (MirageGrid 0.3.0). The tip is the git lockstep pin. That version_id is the live Softwares deploy of this tip. Cap-7 control-plane LIVE only — not a public egress IP, not residential, not AZVPN. Softwares desk layout unchanged; Softwares count stays 42.

FragGate ops \`vpn-hop\`, \`hop\`, \`tunnel\`, and \`mesh\` stay non-executable (runtime \`FG-STUB\`). The FragGate \`mesh\` op is not QNM suite \`mesh_*\` and it is not \`GET /v1/mesh\` status. A Cap-7 land hop is \`egress-rotate\`, not \`vpn-hop\`. Cap-7 is not an ICANN registrar. AZVPN is not MirageGrid.
`;

function corsHeaders() {
  return {
    "Access-Control-Allow-Origin": "*",
    "Access-Control-Allow-Methods": "GET, POST, HEAD, OPTIONS",
    "Access-Control-Allow-Headers": "Content-Type, Accept, Authorization, X-Aziel-Runtime-Token, User-Agent",
  };
}

function json(body, status = 200) {
  return new Response(JSON.stringify(body, null, 2), {
    status,
    headers: { "Content-Type": "application/json; charset=utf-8", "Cache-Control": "private, no-store", ...corsHeaders() },
  });
}

function textResponse(body, contentType, { status = 200, head = false, cache = "public, max-age=300" } = {}) {
  return new Response(head ? null : body, {
    status,
    headers: {
      "Content-Type": contentType,
      "Cache-Control": cache,
      ...corsHeaders(),
      ...contentSignalHeaders(contentType),
    },
  });
}

function normPath(pathname) {
  const path = String(pathname || "/").replace(/\/+$/, "") || "/";
  return path.startsWith("/") ? path : "/" + path;
}

const JSON_BODY_LIMIT = 65536;

async function readJsonBody(request, { required = false } = {}) {
  const len = Number(request.headers.get("Content-Length") || "0");
  if (Number.isFinite(len) && len > JSON_BODY_LIMIT) {
    return { error: { ok: false, code: "CAP7-BODY-TOO-LARGE", message: "JSON body exceeds 64 KiB", spec: "CAP7-SHUFFLE-1.0" }, status: 413 };
  }
  let text = "";
  try {
    text = await request.text();
  } catch {
    text = "";
  }
  if (text.length > JSON_BODY_LIMIT) {
    return { error: { ok: false, code: "CAP7-BODY-TOO-LARGE", message: "JSON body exceeds 64 KiB", spec: "CAP7-SHUFFLE-1.0" }, status: 413 };
  }
  if (!String(text || "").trim()) {
    if (required) return { error: { error: "JSON body required" }, status: 400 };
    return { body: {} };
  }
  try {
    const body = JSON.parse(text);
    if (!body || typeof body !== "object" || Array.isArray(body)) {
      return { error: { ok: false, code: "MG-BAD-JSON", error: "JSON object required" }, status: 400 };
    }
    return { body };
  } catch {
    return { error: { ok: false, code: "MG-BAD-JSON", error: "JSON body required" }, status: 400 };
  }
}

function openapiSpec() {
  return {
    openapi: "3.1.0",
    info: {
      title: "MirageGrid app Worker",
      version: VERSION,
      description:
        BANNER +
        " Cap-7 is a mesh DNS factory (4 hub mirrors + 3 decoys), not a public ICANN registrar. Not a VPN. Not AZVPN. packet_forwarding false. geo-target, session-stick, and egress-rotate are LIVE on the Cap-7 control plane and are not a public egress IP. Author Aziel Eliab.",
    },
    servers: [{ url: APP_HOST }],
    paths: {
      "/mcp": {
        get: { operationId: "miragegrid_public_mcp_cite", summary: "Public cite map. Not FragGate JSON-RPC exec." },
        post: { operationId: "miragegrid_public_mcp_refuse", summary: "Refuse — cite-only; use AZ runtime /mcp for exec." },
      },
      "/land": {
        get: { operationId: "miragegrid_public_land", summary: "Cap-7 land cite (round_id query). GET never plants." },
        post: { operationId: "miragegrid_public_land_post", summary: "Land cite via JSON body (same as shuffle ping land phase)." },
      },
      "/attest": {
        get: { operationId: "miragegrid_attest_cite", summary: "Attest honesty cite. ChainLock/zkattest SLOT." },
        post: { operationId: "miragegrid_attest_syntactic", summary: "Syntactic prev+lockset coordination check." },
      },
      "/bridge": { get: { operationId: "miragegrid_bridge", summary: "Cap-7 shuffle + SEMANTIC-BRIDGE doors." } },
      "/llms.txt": { get: { operationId: "llmsTxt", summary: "First-party agent map. Mesh-only. public_icann false. Not a public DNS publish." } },
      "/ai.txt": { get: { operationId: "aiTxt", summary: "Compact machine twin of /llms.txt. Also at /.well-known/ai.txt." } },
      "/sitemap.xml": { get: { operationId: "sitemap", summary: "First-party canonical URLs with lastmod." } },
      "/robots.txt": { get: { operationId: "robots", summary: "Growth-ON allow plus Content-Signal and Sitemap." } },
      "/doors": { get: { operationId: "doors", summary: "Ten live public ecosystem doors. MirageGrid stays mesh-only and is not an ICANN registrar." } },
      "/v1/shuffle": { get: { operationId: "miragegrid_shuffle_cite", summary: "CAP7-SHUFFLE-1.0 cite." } },
      "/v1/shuffle/ping": { post: { operationId: "miragegrid_shuffle_ping", summary: "Ping until land." } },
      "/v1/shuffle/update": { post: { operationId: "miragegrid_shuffle_update", summary: "Update via the landed Cap-7 site. No hard-coded host." } },
      "/v1/cap7": { get: { operationId: "miragegrid_cap7", summary: "Factory roster. Four design pairs, three decoys. factory_honesty is names-plane. resolves_to_hub false. Not a public ICANN registrar. Public index suffix is .aziel." } },
      "/v1/planned": { get: { operationId: "miragegrid_planned", summary: "Cap-7 control plane. geo-target, session-stick, egress-rotate are live. Not ICANN publish. Not a packet hop. Not a public egress IP. Not AZVPN." } },
      "/v1/geo-target": { post: { operationId: "geoTarget", summary: "LIVE region label on a mesh node and a Cap-7 land. Not an IP exit." } },
      "/v1/session-stick": { post: { operationId: "sessionStick", summary: "LIVE sticky mesh node and Cap-7 land. Not a sticky public IP." } },
      "/v1/egress-rotate": { post: { operationId: "egressRotateAlias", summary: "LIVE Cap-7 land rotation. Not packet egress." } },
      "/v1/aznet": { get: { operationId: "miragegrid_aznet_pair", summary: "AZnet pairing cite. sidenet = AZnet. Not ICANN. Softwares frozen." } },
      "/v1/aznet/access": { post: { operationId: "miragegrid_aznet_access", summary: "AZnet + AZ Browser pair, or one of two public browser gateways." } },
      "/v1/health": { get: { operationId: "health", summary: "Liveness. tip and git_sha are the deploy stamp. version_id is CF_VERSION_METADATA.id at serve time. cap7_live and cap7_factory_live are true on the names plane. cap7_registrar_live, public_icann, and public egress stay false." } },
      "/stats": { get: { operationId: "stats", summary: "Honest app/download-plane stats." } },
      "/v1/stats": { get: { operationId: "v1Stats", summary: "Honest app/download-plane stats alias." } },
      "/v1/skill": { get: { operationId: "skill", summary: "Skill markdown." } },
      "/v1/nodes": { get: { operationId: "nodes", summary: "25 mesh nodes." } },
      "/v1/doctor": { get: { operationId: "doctor", summary: "Law stamp." } },
      "/v1/assign": { post: { operationId: "assign", summary: "Assign a mesh-node session. Optional region label, sticky_key, or Cap-7 land rotate. Public egress IP refuses." } },
      "/v1/egress": { get: { operationId: "egressCite", summary: "Cite Cap-7 geo, sticky mesh, and land rotate as LIVE. Public egress IP is not hosted." } },
      "/v1/egress/geo": { post: { operationId: "egressGeo", summary: "LIVE geo-target. Region label only. No IP exit." } },
      "/v1/egress/sticky": { post: { operationId: "egressSticky", summary: "LIVE session-stick. Not a sticky public IP." } },
      "/v1/egress/rotate": { post: { operationId: "egressRotate", summary: "LIVE Cap-7 land rotation. Not packet egress." } },
      "/v1/session/sticky": { post: { operationId: "sessionSticky", summary: "Bind sticky_key to a mesh node and a Cap-7 land. Not an IP." } },
      "/v1/verify-receipt": { post: { operationId: "verifyReceipt", summary: "Verify a receipt." } },
    },
  };
}

function doctor() {
  return {
    ok: true,
    code: "MG-DOCTOR",
    product: PRODUCT,
    version: VERSION,
    worker_name: "miragegrid",
    role: "cap-7-shuffle-app",
    banner: BANNER,
    motto: MOTTO,
    app_worker: APP_HOST,
    download_worker: DOWNLOAD_HOST,
    radio_phy: false,
    public_icann: false,
    resolves_to_hub: false,
    hardcoded_host: false,
    az_generator: { callable: false, exit: "node-gate-front" },
    cap7: cap7ShuffleDict(),
    egress: {
      spec: EGRESS_SPEC,
      geo: "cap7-region-label",
      geo_target: "live",
      sticky_ip: "not-hosted",
      sticky_public_ip: false,
      sticky_mesh_node: "live",
      session_stick: "live",
      ip_rotation: "not-hosted",
      land_rotate: "live",
      egress_rotate: "live",
      ip_exit: false,
      cf_geo_exit_pool: false,
      public_egress_ip: false,
      residential: false,
      vpn_hosted_live: false,
      packet_forwarding: false,
      hosted_vpn: false,
      wireguard: false,
      openvpn: false,
      azvpn: "separate",
    },
    ...outlastHonesty(),
    author: IDENTITY,
    identity: IDENTITY,
  };
}

function minimalStats() {
  return {
    ok: true,
    product: PRODUCT,
    note: `The named app Worker does not own counters. Honest views/downloads, when available, are maintained by ${DOWNLOAD_HOST}/stats.`,
  };
}

async function appStats() {
  try {
    const upstream = await fetch(`${DOWNLOAD_HOST}/stats`, {
      headers: { Accept: "application/json", "User-Agent": "Mozilla/5.0 MirageGrid-app" },
    });
    if (upstream.ok) {
      const body = await upstream.json();
      if (body && typeof body === "object" && !Array.isArray(body)) {
        return {
          ...body,
          ok: true,
          product: PRODUCT,
          source: `${DOWNLOAD_HOST}/stats`,
          note: "Views/downloads are reported by the separate counted download-tracker; the named app Worker owns no counters.",
        };
      }
    }
  } catch {
    // Keep the app stats route honest if the separate counter plane is unavailable.
  }
  return minimalStats();
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    const path = normPath(url.pathname);
    const method = String(request.method || "GET").toUpperCase();

    if (method === "OPTIONS") {
      return new Response(null, { status: 204, headers: corsHeaders() });
    }

    const getRefuse = refuseGetEnableOrPlant(method, path, url.search || "");
    if (getRefuse) return json(getRefuse, 403);

    if (
      path === "/call-generator" ||
      path === "/run-generator" ||
      path === "/v1/call-generator" ||
      path === "/v1/run-generator" ||
      path === "/v1/az-generator"
    ) {
      return json(refuseCallGenerator(path), 403);
    }

    const mesh = await handleMeshApi(request, url, env);
    if (mesh) return mesh;

    if ((path === "/" || path === "/index.html") && (method === "GET" || method === "HEAD")) {
      return textResponse(renderIndexHtml(), "text/html; charset=utf-8", {
        head: method === "HEAD",
        cache: "private, no-store",
      });
    }

    if (path === "/doors" && (method === "GET" || method === "HEAD")) {
      return textResponse(renderDoorsHtml(), "text/html; charset=utf-8", { head: method === "HEAD" });
    }

    if ((path === "/llms.txt" || path === "/ai.txt" || path === "/.well-known/ai.txt") && (method === "GET" || method === "HEAD")) {
      const body = path === "/llms.txt" ? llmsTxt() : aiTxt();
      return textResponse(body, "text/plain; charset=utf-8", { head: method === "HEAD" });
    }

    if (path === "/sitemap.xml" && (method === "GET" || method === "HEAD")) {
      return textResponse(sitemapXml(), "application/xml; charset=utf-8", { head: method === "HEAD" });
    }

    if (path === "/robots.txt" && (method === "GET" || method === "HEAD")) {
      return textResponse(robotsTxt(), "text/plain; charset=utf-8", { head: method === "HEAD" });
    }

    if ((path === "/" + INDEXNOW_KEY + ".txt" || path === "/.well-known/indexnow-key.txt") && (method === "GET" || method === "HEAD")) {
      return textResponse(INDEXNOW_KEY, "text/plain; charset=utf-8", { head: method === "HEAD" });
    }

    if (path === "/mcp" && (method === "GET" || method === "HEAD")) {
      const doc = mcpCite();
      return method === "HEAD"
        ? new Response(null, { status: 200, headers: { "Content-Type": "application/json; charset=utf-8", ...corsHeaders() } })
        : json(doc);
    }
    if (path === "/mcp" && method === "POST") {
      return json(mcpPostRefuse(), 403);
    }

    if (path === "/attest" && (method === "GET" || method === "HEAD")) {
      const doc = attestCite();
      return method === "HEAD"
        ? new Response(null, { status: 200, headers: { "Content-Type": "application/json; charset=utf-8", ...corsHeaders() } })
        : json(doc);
    }
    if (path === "/attest" && method === "POST") {
      const parsed = await readJsonBody(request);
      if (parsed.error) return json(parsed.error, parsed.status);
      const out = await attestSyntactic(parsed.body, ping);
      return json(out, out.ok ? 200 : out.code === "MG-ATTEST-NEED-PROOF" ? 400 : 403);
    }

    if (path === "/land") {
      if (method === "GET" || method === "HEAD") {
        const landed = await ping(
          {
            node_id: url.searchParams.get("node_id"),
            round_id: url.searchParams.get("round_id") || url.searchParams.get("round"),
            prev: url.searchParams.get("prev"),
            lockset: url.searchParams.get("lockset"),
          },
          { method },
        );
        const body = overlayPublicLandHonesty(landed);
        return method === "HEAD" ? new Response(null, { status: landed.ok === false ? 403 : 200, headers: corsHeaders() }) : json(body, landed.ok === false ? 403 : 200);
      }
      if (method === "POST") {
        const parsed = await readJsonBody(request);
        if (parsed.error) return json(parsed.error, parsed.status);
        const landed = await ping(parsed.body, { method });
        return json(overlayPublicLandHonesty(landed), landed.ok === false ? 403 : 200);
      }
      return json({ error: "method not allowed", path, hint: "GET /land?round_id= or POST JSON" }, 405);
    }

    if ((path === "/bridge" || path === "/bridge.json" || path === "/v1/bridge") && (method === "GET" || method === "HEAD")) {
      const doc = hostedBridgeDoors();
      return method === "HEAD" ? new Response(null, { status: 200, headers: corsHeaders() }) : json(doc);
    }

    if ((path === "/cite.json" || path === "/cite.json/") && method === "GET") {
      return json(citeDocument());
    }

    if (path === "/v1/shuffle" && (method === "GET" || method === "HEAD")) {
      const body = shuffleCite();
      const landRound = url.searchParams.get("round_id") || url.searchParams.get("round");
      if (landRound) {
        const landed = await ping({ round_id: landRound, node_id: url.searchParams.get("node_id") }, { method });
        return json({ ...body, land: landed.land || null, ping: landed });
      }
      return json(body);
    }

    if (path === "/v1/shuffle/ping") {
      if (method === "GET" || method === "HEAD") {
        const landed = await ping(
          {
            node_id: url.searchParams.get("node_id"),
            round_id: url.searchParams.get("round_id") || url.searchParams.get("round"),
            prev: url.searchParams.get("prev"),
            lockset: url.searchParams.get("lockset"),
          },
          { method },
        );
        return json(landed);
      }
      if (method !== "POST") return json({ error: "method not allowed", path }, 405);
      const parsed = await readJsonBody(request);
      if (parsed.error) return json(parsed.error, parsed.status);
      return json(await ping(parsed.body, { method }));
    }

    if (path === "/v1/shuffle/land" && (method === "GET" || method === "HEAD")) {
      const landed = await ping(
        {
          node_id: url.searchParams.get("node_id"),
          round_id: url.searchParams.get("round_id") || url.searchParams.get("round"),
          prev: url.searchParams.get("prev"),
          lockset: url.searchParams.get("lockset"),
        },
        { method },
      );
      return json(landed);
    }

    if (path === "/v1/shuffle/update") {
      if (method !== "POST") {
        return json(await applyUpdate({}, { method }), method === "GET" || method === "HEAD" ? 403 : 405);
      }
      const parsed = await readJsonBody(request);
      if (parsed.error) return json(parsed.error, parsed.status);
      const out = await applyUpdate(parsed.body, { method });
      return json(out, out.ok ? 200 : 403);
    }

    if (path === "/v1/cap7" && (method === "GET" || method === "HEAD")) {
      return json({
        ok: true,
        code: "CAP7-ROSTER",
        spec: "CAP7-SHUFFLE-1.0",
        cap: 7,
        public_host_pair: 2,
        sites: cap7Roster(),
        labels: FACTORY_LABELS.slice(),
        real_hub_duplications: ["azgrid", "azcloak", "azvault", "azshift"],
        false_sites: ["azbooth", "azflag", "azstandby"],
        false_site_count: 3,
        real_duplication_count: 4,
        internet_reaches: "hub-websites",
        typed_on_icann_dns: false,
        factory_honesty: "names-plane",
        anchored_by_live_nodes: true,
        public_icann: false,
        public_icann_registrar: false,
        name_may_change: true,
        radio_phy: false,
        hardcoded_host: false,
        packet_forwarding: false,
        hosted_vpn: false,
        azvpn: false,
        shift_stack: ["staticlock", "miragegrid-cloak", "cap7-egress"],
        planned_egress: plannedEgressSlot(),
        ...factorySeparation(),
        planned: plannedAdaptation(),
        app_worker: APP_HOST,
        author: IDENTITY,
      });
    }

    const cap7Match = path.match(/^\/cap7\/([a-z0-9-]+)(\/update)?$/);
    if (cap7Match) {
      if (cap7Match[2] === "/update") {
        if (method === "GET" || method === "HEAD") {
          return json(await applyUpdate({}, { method }), 403);
        }
        if (method === "POST") {
          return json({
            ok: false,
            code: "CAP7-NO-HARDCODED-HOST",
            message: "update via POST /v1/shuffle/update after ping→land; no hard-coded Cap-7 host",
            hardcoded_host: false,
          }, 403);
        }
      }
      if (method === "GET" || method === "HEAD") {
        const gate = publicGateway(cap7Match[1]);
        return json(gate, gate.ok ? 200 : 403);
      }
    }

    const aznetMatch = path.match(/^\/aznet\/cap7\/([a-z0-9-]+)(\/update)?$/);
    if (aznetMatch) {
      if (aznetMatch[2] === "/update" && (method === "GET" || method === "HEAD")) {
        return json(await applyUpdate({}, { method }), 403);
      }
      if (method === "GET" || method === "HEAD") {
        return json(aznetCite(aznetMatch[1]));
      }
    }

    const sidenet = path === "/v1/aznet" || path.startsWith("/v1/aznet/") || path === "/v1/sidenet" || path.startsWith("/v1/sidenet/");
    if (sidenet) {
      let sidenetBody = {};
      if (method === "POST") {
        const parsed = await readJsonBody(request);
        if (parsed.error) return json(parsed.error, parsed.status);
        sidenetBody = parsed.body;
      }
      const handled = handleSidenet(method, path, sidenetBody);
      if (handled) {
        if (method === "HEAD" && handled.status === 200) {
          return new Response(null, { status: 200, headers: corsHeaders() });
        }
        return json(handled.body, handled.status);
      }
    }

    if (path === "/v1/health" && (method === "GET" || method === "HEAD")) {
      return json({
        ok: true,
        product: PRODUCT,
        version: VERSION,
        worker_name: "miragegrid",
        role: "cap-7-shuffle-app",
        banner: BANNER,
        kind: "cap-7-shuffle-app",
        radio_phy: false,
        public_icann: false,
        public_icann_registrar: false,
        resolves_to_hub: false,
        anonymity_network: false,
        azvpn: false,
        wireguard: false,
        openvpn: false,
        l3_exit: false,
        public_egress_ip: false,
        sticky_public_ip: false,
        cf_geo_exit_pool: false,
        ip_exit: false,
        cap7_control_plane: {
          geo_target: true,
          session_stick: true,
          egress_rotate: true,
          live: true,
          ip_exit: false,
          sticky_public_ip: false,
          cf_geo_exit_pool: false,
          public_egress_ip: false,
          packet_forwarding: false,
          hosted_vpn: false,
          azvpn: false,
          public_icann: false,
        },
        app_worker: APP_HOST,
        download_worker: DOWNLOAD_HOST,
        ...outlastHonesty(),
        ...cap7OperatorHold(),
        ...deployStamp(env),
      });
    }

    if ((path === "/stats" || path === "/v1/stats") && (method === "GET" || method === "HEAD")) {
      const body = await appStats();
      if (method === "HEAD") {
        return new Response(null, {
          status: 200,
          headers: { "Content-Type": "application/json; charset=utf-8", "Cache-Control": "private, no-store", ...corsHeaders() },
        });
      }
      return json(body);
    }

    if (path === "/v1/planned" && (method === "GET" || method === "HEAD")) {
      return json({
        ok: true,
        code: "MG-PLANNED",
        product: PRODUCT,
        version: VERSION,
        banner: BANNER,
        worker_name: "miragegrid",
        public_icann: false,
        public_icann_registrar: false,
        packet_forwarding: false,
        hosted_vpn: false,
        anonymity_network: false,
        azvpn: false,
        ...factorySeparation(),
        planned_egress: plannedEgressSlot(),
        ...plannedAdaptation(),
        author: IDENTITY,
      });
    }

    if (path === "/v1/skill" && (method === "GET" || method === "HEAD")) {
      return textResponse(SKILL, "text/markdown; charset=utf-8", { head: method === "HEAD", cache: "private, no-store" });
    }

    if (path === "/v1/doctor" && (method === "GET" || method === "HEAD")) {
      return json(doctor());
    }

    if (path === "/v1/egress" || path.startsWith("/v1/egress/") || path === "/v1/session" || path.startsWith("/v1/session/") || path === "/v1/geo-target" || path === "/v1/session-stick" || path === "/v1/egress-rotate") {
      let egressBody = {};
      if (method === "POST") {
        const parsed = await readJsonBody(request);
        if (parsed.error) return json(parsed.error, parsed.status);
        egressBody = parsed.body;
      }
      const egress = await handleEgressRequest(method, path, egressBody);
      if (egress) {
        if (method === "HEAD" && egress.status === 200) {
          return new Response(null, { status: 200, headers: corsHeaders() });
        }
        const payload = egress.status === 200 ? { ...egress.body, ...outlastHonesty() } : egress.body;
        return json(payload, egress.status);
      }
    }

    if (path === "/v1/nodes" && method === "GET") return json(listNodes());

    if (path === "/openapi.json" && method === "GET") return json(openapiSpec());

    if (path === "/v1/assign" && method === "POST") {
      const parsed = await readJsonBody(request);
      if (parsed.error) return json(parsed.error, parsed.status);
      const assigned = await hostedAssign(parsed.body);
      if (assigned.status !== 200) return json(assigned.body, assigned.status);
      return json({
        ...assigned.body,
        hosted_kind: "session-assignment",
        ...outlastHonesty(),
      });
    }

    if (path === "/v1/verify-receipt" && method === "POST") {
      const parsed = await readJsonBody(request, { required: true });
      if (parsed.error) return json(parsed.error, parsed.status);
      const body = parsed.body;
      const recBody = body.receipt && typeof body.receipt === "object" ? body.receipt : body;
      const rec = await receiptFromDict(recBody);
      const pool = makePool();
      const status = await verifyReceipt(rec, pool);
      return json({
        product: PRODUCT,
        version: VERSION,
        banner: BANNER,
        integrity: status,
        session_id: rec.session_id,
        mirage_node: rec.mirage_node,
        timestamp: rec.timestamp,
        hash_ok: await hashOk(rec),
        ...outlastHonesty(),
      });
    }

    if (path === "/v1" || path.startsWith("/v1/")) {
      return json({ error: "not found", hint: "GET /v1/health /v1/shuffle /bridge POST /v1/shuffle/ping POST /v1/assign" }, 404);
    }

    return json({ error: "not found", worker: "miragegrid", hint: "GET / GET /bridge GET /v1/shuffle" }, 404);
  },
};

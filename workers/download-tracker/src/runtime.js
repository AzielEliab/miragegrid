/**
 * MirageGrid hosted runtime (control plane).
 * Session assignment engine. Not a VPN. Author Aziel Eliab.
 * /v1 never touches DOWNLOADS KV.
 * /v1/mesh/* PROXY to aziel-runtime via AZIEL_RUNTIME (handled in index.js before this catch-all).
 */
import { meshOpenApiPaths, meshPointer, plannedAdaptation, refuseCallGenerator } from "./mesh.js";
import {
  assignLiveStamps,
  geoBinding,
  honestyStamps,
  noIpFlags,
  prepareRotate,
  refusalForAssign,
  regionLabel,
  rotateNodeIndex,
  routeEgress,
  stickBinding,
} from "../../miragegrid/src/egress.js";
const PRODUCT = "miragegrid";
const VERSION = "0.3.0";
const MOTTO = "You enter the booth. The mesh selects a booth and builds a circuit. You leave with no persistent booth identity.";
const BANNER = "MirageGrid is not a VPN, not an anonymity network, and not AZVPN. Ephemeral session node assignment with receipts. Packet forwarding is not hosted. Cap-7 is a mesh DNS factory, not a public ICANN registrar. geo-target, session-stick, and egress-rotate are LIVE on the Cap-7 control plane (region label, sticky mesh, land rotate). They are not a public egress IP, not a Cloudflare geo-exit pool, and not packet forwarding. Author Aziel Eliab.";
const HOST = "https://miragegrid-download-tracker.vibelock.workers.dev";
const SKILL = `---
name: MirageGrid
description: Use when assigning a session node, routing peers, or installing MirageGrid. Dual surface: Worker /v1 + catalog MCP. This Worker /v1/mesh/* PROXY to aziel-runtime via AZIEL_RUNTIME. Node mesh ON (mesh_node_live, alt_internet, packet_path). Cap-7 names-only; public_icann false. QNM-BUILD-1.0 live|locked|isolated. QNS-CD-1.0 photon QNS1 packet transfer is a hub cite / Worker mesh cross-map only (qnm-node qnsd + aziel-runtime catalog). SPLIT THE WIRES. COLD-COPY SURVIVAL. REHEAL. AZ-GENERATOR-1.0. MIRAGE-GRID-SHIFT-1.0. AIRGAP-1.0. PAPER-VAULT-ON-NODE. No Node Gate. No public qnsd proxy. No auto-heal. Not anonymity. Hosted MirageGrid is not a VPN. Author Aziel Eliab.
---

# MirageGrid

You enter the booth. The mesh selects a booth and builds a circuit. You leave with no persistent booth identity.

Author: **Aziel Eliab**.

**THIS IS:** ephemeral control-plane node/circuit assignment (25 named peers, receipts, shortest-path maps).

**THIS IS NOT:** a VPN, an anonymity network, a hosted hop, a crime tool, a log-wipe, or a guarantee against a global adversary. Hosted \`/v1\` does not increment downloads.

Always send \`User-Agent: Mozilla/5.0\`. Cloudflare Workers may 403 an empty agent.

## Endpoints (this Worker)

Host: \`https://miragegrid-download-tracker.vibelock.workers.dev\`

| Method | Path | What |
|--------|------|------|
| GET | \`/v1/health\` | Liveness. Does not increment downloads. |
| GET | \`/v1/skill\` | This markdown. Does not increment downloads. |
| GET | \`/v1/nodes\` | List the 25 mesh nodes. |
| GET | \`/v1/topology\` | Persistent 25-node circulant topology (local op). |
| GET | \`/v1/mesh\` | PROXY suite mesh status. Node mesh ON (\`mesh_node_live\`, \`alt_internet\`, \`packet_path\`). QNM live|locked|isolated. QNS-CD-1.0 cross-map (photon QNS1). SPLIT THE WIRES + COLD-COPY SURVIVAL + REHEAL + AZ-GENERATOR-1.0 + MIRAGE-GRID-SHIFT-1.0 + AIRGAP-1.0 + PAPER-VAULT-ON-NODE. Never enables. No public qnsd. |
| GET | \`/v1/mesh/nodes\` | PROXY Live Nodes roster (5-minute presence). Same QNS-CD-1.0 cross-map. |
| POST | \`/v1/mesh/{enable,disable,join,heartbeat,leave,broadcast}\` | PROXY. Bearer required to enable. No auto-heal. |
| POST | \`/v1/route\` | Shortest peer path between two nodes. |
| POST | \`/v1/assign\` | Assign a session circuit (entry + hops + path). A region label, sticky_key, or Cap-7 land rotate may stamp the control plane. Public egress IPs, painted endpoints, and VPN hops refuse. |
| GET | \`/v1/egress\` | Cite the Cap-7 control plane. Region label, sticky mesh, and land rotate are LIVE. Public egress IP is not. |
| POST | \`/v1/egress/geo\` | LIVE geo-target. Region label on a mesh node and a Cap-7 land. Not an IP exit. |
| POST | \`/v1/egress/sticky\` | LIVE session-stick. Same door as \`/v1/session/sticky\`. Not a sticky public IP. |
| POST | \`/v1/egress/rotate\` | LIVE egress-rotate. Next Cap-7 factory land. Not packet egress. |
| POST | \`/v1/session/sticky\` | Bind sticky_key to one mesh node and one Cap-7 site. Optional TTL is a time-bucket hash. Not an IP. |
| POST | \`/v1/circuit\` | Build circuit hops from entropy/timestamp (or fresh). |
| POST | \`/v1/verify-receipt\` | Verify an internal receipt. |

OpenAPI: \`https://miragegrid-download-tracker.vibelock.workers.dev/openapi.json\`

Catalog OpenAPI: \`https://aziel-runtime.vibelock.workers.dev/openapi.json\`

MCP: \`POST https://aziel-runtime.vibelock.workers.dev/mcp\`

## How to call (Mozilla/5.0)

\`\`\`bash
curl -s -A 'Mozilla/5.0' https://miragegrid-download-tracker.vibelock.workers.dev/v1/health
curl -s -A 'Mozilla/5.0' -X POST https://miragegrid-download-tracker.vibelock.workers.dev/v1/assign \\
  -H 'content-type: application/json' -d '{}'
curl -s -A 'Mozilla/5.0' https://miragegrid-download-tracker.vibelock.workers.dev/v1/topology
curl -s -A 'Mozilla/5.0' https://miragegrid-download-tracker.vibelock.workers.dev/v1/mesh
\`\`\`

Works with any OpenAPI- or MCP-capable assistant: ChatGPT (GPT Actions / OpenAI), Grok (xAI), Venice, Claude (Anthropic), Cursor (MCP), Glama (MCP), Perplexity, Microsoft Copilot / Bing, Google Gemini / Vertex, Mistral, Meta AI, Apple Intelligence surfaces, Amazon Q tooling, DuckAssist, You.com, Cohere, and other MCP/OpenAPI-capable assistants.

Import notes: ChatGPT — GPT Actions (OpenAPI URL). Grok — custom tool from OpenAPI. Venice — HTTP tools. Cursor / Glama — MCP catalog. Claude and other OpenAPI/MCP clients — same OpenAPI document or MCP catalog.

## Local (after one-click install)

\`\`\`bash
curl -fsSL https://miragegrid-download-tracker.vibelock.workers.dev/install.sh | bash
miragegrid ui
miragegrid doctor
\`\`\`

Then open http://127.0.0.1:8080 (loopback console). Hosted MirageGrid is not a VPN, not an anonymity network, and not AZVPN. \`packet_forwarding\` is false.

Counted download (gzip HTTP 200, no 302): https://miragegrid-download-tracker.vibelock.workers.dev/download?asset=miragegrid-0.3.0.tar.gz

## Cap-7 control plane (LIVE)

\`geo-target\`, \`session-stick\`, and \`egress-rotate\` are **LIVE** on the Cap-7 plane.

- \`geo-target\` records a region label on the assign or shuffle land. \`ip_exit\` is false. There is no Cloudflare geo-exit pool.
- \`session-stick\` binds \`sticky_key\` to the same mesh node id and the same Cap-7 site. A TTL is a time-bucket hash (\`floor(now/ttl)\` in the digest), not a KV store and not a public address. \`sticky_public_ip\` is false.
- \`egress-rotate\` moves the hosted update **land label** among the seven factory sites. The update URL stays this Worker. \`ip_rotated\` is false.

They do not publish Cap-7 names on ICANN DNS and they do not hop packets. Worker health may show them \`live: true\`. CLEARED: Softwares companion on aziel-runtime (tip ed3350c57a870c11c36efec11378581e04ec4777, version_id 8a416c9b-076b-4ed1-bf3a-2baa85b76733) lists \`geo-target\`, \`session-stick\`, and \`egress-rotate\` in \`public_door_ops\` (MirageGrid 0.3.0). The tip is the git lockstep pin. That version_id is the live Softwares deploy of this tip. Cap-7 control-plane LIVE only — not a public egress IP, not residential, not AZVPN. Softwares desk layout unchanged; Softwares count stays 42.

FragGate ops \`vpn-hop\`, \`hop\`, \`tunnel\`, and \`mesh\` stay non-executable (runtime \`FG-STUB\`). The FragGate \`mesh\` op is not QNM suite \`mesh_*\` and it is not \`GET /v1/mesh\` status. Cap-7 is four hub mirrors plus three decoys, separate from per-node \`.aziel\` slots, and not a public ICANN registrar. Not AZVPN. Not WireGuard.

Apache-2.0 (or the repo LICENSE). Forks are welcome and always allowed.
`;

const POOL_SIZE = 25;
const PEER_OFFSETS = [1, 2, 5, 20, 23, 24];

function corsHeaders() {
  return {
    "Access-Control-Allow-Origin": "*",
    "Access-Control-Allow-Methods": "GET, POST, OPTIONS",
    "Access-Control-Allow-Headers": "Content-Type",
  };
}

function json(body, status = 200) {
  return new Response(JSON.stringify(body, null, 2), {
    status,
    headers: { "Content-Type": "application/json; charset=utf-8", ...corsHeaders() },
  });
}

function nodeIdFor(index) {
  return `node-${String(index + 1).padStart(2, "0")}`;
}
function nodeLabelFor(index) {
  return `Node${String(index + 1).padStart(2, "0")}`;
}

function makePool(endpoints) {
  const eps = endpoints && typeof endpoints === "object" ? endpoints : {};
  const nodes = [];
  for (let index = 0; index < POOL_SIZE; index++) {
    const id = nodeIdFor(index);
    const label = nodeLabelFor(index);
    let endpoint = eps[id] || eps[label] || `127.0.0.1:${19000 + index + 1}`;
    if (endpoint != null) endpoint = String(endpoint);
    nodes.push({ id, label, index, number: index + 1, endpoint });
  }
  const byId = Object.fromEntries(nodes.map((n) => [n.id, n]));
  return {
    nodes,
    byId,
    contains(id) { return Boolean(byId[id]); },
    containsNumber(n) { return Number.isInteger(n) && n >= 1 && n <= POOL_SIZE; },
    byIndex(i) {
      if (i < 0 || i >= POOL_SIZE) throw new Error(`node index ${i} out of range 0..24`);
      return nodes[i];
    },
    byNumber(n) {
      if (n < 1 || n > POOL_SIZE) throw new Error(`mirage_node ${n} out of range 1..25`);
      return nodes[n - 1];
    },
    byId(id) {
      if (!byId[id]) throw new Error(`unknown node ${id}`);
      return byId[id];
    },
  };
}

function neighbors(index) {
  const seen = [];
  for (const off of PEER_OFFSETS) {
    const n = (index + off) % POOL_SIZE;
    if (n !== index && !seen.includes(n)) seen.push(n);
  }
  seen.sort((a, b) => a - b);
  return seen;
}

function shortestNextHop(src) {
  const parent = Array(POOL_SIZE).fill(-1);
  parent[src] = src;
  const q = [src];
  while (q.length) {
    const cur = q.shift();
    for (const n of neighbors(cur)) {
      if (parent[n] === -1 && n !== src) {
        parent[n] = cur;
        q.push(n);
      }
    }
  }
  const nxt = Array(POOL_SIZE).fill(-1);
  for (let dst = 0; dst < POOL_SIZE; dst++) {
    if (dst === src) {
      nxt[dst] = src;
      continue;
    }
    if (parent[dst] === -1) {
      nxt[dst] = -1;
      continue;
    }
    let walk = dst;
    while (parent[walk] !== src) walk = parent[walk];
    nxt[dst] = walk;
  }
  return nxt;
}

function pathIndices(src, dst) {
  if (src === dst) return [src];
    const hops = [src];
    let cur = src;
    let guard = 0;
    while (cur !== dst) {
      const hop = shortestNextHop(cur)[dst];
    if (hop < 0 || hop === cur) throw new Error("no mesh path");
    hops.push(hop);
    cur = hop;
    guard += 1;
    if (guard > POOL_SIZE + 2) throw new Error("path too long");
  }
  return hops;
}

function expandCircuitPath(hopIndices) {
  if (!hopIndices.length) return [];
  const walk = [hopIndices[0]];
  for (let i = 0; i < hopIndices.length - 1; i++) {
    const seg = pathIndices(hopIndices[i], hopIndices[i + 1]);
    walk.push(...seg.slice(1));
  }
  return walk;
}

function utcNow() {
  return new Date().toISOString().replace(/\.\d{3}Z$/, "Z");
}

function sortedJson(obj) {
  const keys = Object.keys(obj).sort();
  return "{" + keys.map((k) => JSON.stringify(k) + ":" + JSON.stringify(obj[k])).join(",") + "}";
}

async function sha256Hex(text) {
  const buf = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(text));
  return [...new Uint8Array(buf)].map((b) => b.toString(16).padStart(2, "0")).join("");
}

async function digestReceipt(session_id, mirage_node, timestamp, integrity) {
  const payload = {
    integrity,
    mirage_node: Number(mirage_node),
    session_id,
    timestamp,
  };
  return sha256Hex(sortedJson(payload));
}

function evaluateIntegrity(nodeId, pool, closed) {
  if (closed || nodeId == null) return "FAIL";
  if (!pool.contains(nodeId)) return "FAIL";
  return "PASS";
}

function integrityForNumber(mirageNode, pool) {
  if (!Number.isInteger(mirageNode) || !pool.containsNumber(mirageNode)) return "FAIL";
  try {
    const node = pool.byNumber(mirageNode);
    if (!pool.contains(node.id)) return "FAIL";
  } catch {
    return "FAIL";
  }
  return "PASS";
}

async function mintReceipt(sessionId, node, timestamp, pool, closed = false) {
  const integrity = evaluateIntegrity(node.id, pool, closed);
  const hash = await digestReceipt(sessionId, node.number, timestamp, integrity);
  return { session_id: sessionId, mirage_node: node.number, timestamp, integrity, hash };
}

async function receiptFromDict(data) {
  const required = ["session_id", "mirage_node", "timestamp", "integrity"];
  const missing = required.filter((k) => !(k in data));
  if (missing.length) throw new Error(`receipt missing fields: ${missing}`);
  const mirage_node = Number(data.mirage_node);
  if (!Number.isInteger(mirage_node)) throw new Error("mirage_node must be an integer 1–25");
  const session_id = String(data.session_id);
  const timestamp = String(data.timestamp);
  const integrity = String(data.integrity);
  let stored = data.hash;
  if (stored == null) stored = await digestReceipt(session_id, mirage_node, timestamp, integrity);
  return { session_id, mirage_node, timestamp, integrity, hash: String(stored) };
}

async function hashOk(rec) {
  return (await digestReceipt(rec.session_id, rec.mirage_node, rec.timestamp, rec.integrity)) === rec.hash;
}

async function verifyReceipt(rec, pool) {
  if (!(await hashOk(rec))) return "FAIL";
  const live = integrityForNumber(rec.mirage_node, pool);
  if (live === "FAIL") return "FAIL";
  if (rec.integrity !== "PASS") return "FAIL";
  return "PASS";
}

async function selectIndex(entropy, timestamp) {
  const tsBytes = new TextEncoder().encode(timestamp);
  const seed = new Uint8Array(entropy.length + tsBytes.length);
  seed.set(entropy, 0);
  seed.set(tsBytes, entropy.length);
  const digest = new Uint8Array(await crypto.subtle.digest("SHA-256", seed));
  let n = 0n;
  for (const b of digest) n = (n << 8n) + BigInt(b);
  return Number(n % BigInt(POOL_SIZE));
}

async function selectCircuitIndices(entropy, timestamp, hops = 3) {
  if (!Number.isInteger(hops) || hops < 1 || hops > POOL_SIZE) {
    throw new Error("hops must be 1..25");
  }
  const chosen = [await selectIndex(entropy, timestamp)];
  const used = new Set(chosen);
  let salt = 0;
  const enc = new TextEncoder();
  while (chosen.length < hops) {
    const extra = enc.encode("|hop|");
    const saltB = new Uint8Array(4);
    new DataView(saltB.buffer).setUint32(0, salt);
    const seed = new Uint8Array(entropy.length + enc.encode(timestamp).length + extra.length + 4);
    let o = 0;
    seed.set(entropy, o); o += entropy.length;
    seed.set(enc.encode(timestamp), o); o += enc.encode(timestamp).length;
    seed.set(extra, o); o += extra.length;
    seed.set(saltB, o);
    const digest = new Uint8Array(await crypto.subtle.digest("SHA-256", seed));
    let n = 0n;
    for (const b of digest) n = (n << 8n) + BigInt(b);
    const idx = Number(n % BigInt(POOL_SIZE));
    if (!used.has(idx)) {
      chosen.push(idx);
      used.add(idx);
    }
    salt += 1;
    if (salt > 10000) throw new Error("unable to select distinct circuit hops");
  }
  return chosen;
}

function hex32() {
  const b = crypto.getRandomValues(new Uint8Array(16));
  return [...b].map((x) => x.toString(16).padStart(2, "0")).join("");
}

async function buildCircuit(entropy, timestamp, hops = 3) {
  const indices = await selectCircuitIndices(entropy, timestamp, hops);
  const path = expandCircuitPath(indices);
  const roles = indices.length === 1
    ? ["entry-exit"]
    : ["entry", ...Array(Math.max(0, indices.length - 2)).fill("middle"), "exit"];
  return {
    hops: indices.map((idx, i) => ({
      index: idx,
      node_id: nodeIdFor(idx),
      role: roles[i],
    })),
    path: path.map(nodeIdFor),
    entry: nodeIdFor(indices[0]),
    exit: nodeIdFor(indices[indices.length - 1]),
  };
}

async function assign(body) {
  const pool = makePool();
  const session_id = (body && body.session_id) || hex32();
  const timestamp = utcNow();
  const entropy = crypto.getRandomValues(new Uint8Array(32));
  let hops = 3;
  if (body && body.hops != null) {
    if (!Number.isInteger(body.hops) || body.hops < 1 || body.hops > POOL_SIZE) {
      throw new Error("hops must be 1..25");
    }
    hops = body.hops;
  }
  const index = await selectIndex(entropy, timestamp);
  const node = pool.byIndex(index);
  const receipt = await mintReceipt(session_id, node, timestamp, pool, false);
  const circuit = await buildCircuit(entropy, timestamp, hops);
  return {
    product: PRODUCT,
    version: VERSION,
    motto: MOTTO,
    banner: BANNER,
    kind: "mesh-vpn-circuit",
    session_id,
    node_id: node.id,
    node_label: node.label,
    mirage_node: node.number,
    timestamp,
    caller_timestamp_ignored: !!(body && body.timestamp != null && body.timestamp !== ""),
    circuit,
    receipt,
    receipt_covers: "entry-node",
    listen_targets: "loopback-defaults",
    endpoints_applied: false,
    note: "Control-plane assignment. Hosted packet forwarding is false. Not a VPN, not an anonymity network, not AZVPN. The receipt covers the entry node. Listen targets stay loopback defaults. This is not an egress IP. A region label, when present, is Cap-7 metadata only.",
    packet_forwarding: false,
    hosted_vpn: false,
    anonymity_network: false,
    azvpn: false,
    planned: plannedAdaptation(),
  };
}

function receiptEnvelope(node, session_id, timestamp, receipt, extra) {
  return {
    product: PRODUCT,
    version: VERSION,
    motto: MOTTO,
    banner: BANNER,
    ok: true,
    verdict: "yes",
    yes: true,
    session_id,
    node_id: node.id,
    node_label: node.label,
    mirage_node: node.number,
    timestamp,
    receipt,
    receipt_covers: "entry-node",
    listen_targets: "loopback-defaults",
    endpoints_applied: false,
    circuit_built: false,
    session_id_sticky: false,
    spec: "MG-EGRESS-1.0",
    ...honestyStamps(),
    ...noIpFlags(),
    ...extra,
  };
}

async function assignStickyMesh(routed, nowMs) {
  const stickyKey = typeof routed === "string" ? routed : routed.sticky_key;
  const ttlSeconds = typeof routed === "object" && routed ? routed.ttl_seconds : null;
  const region = typeof routed === "object" && routed ? routed.region_label : null;
  const binding = await stickBinding(stickyKey, ttlSeconds, nowMs);
  const pool = makePool();
  const node = pool.byIndex(binding.node_index);
  const timestamp = utcNow();
  const session_id = hex32();
  const receipt = await mintReceipt(session_id, node, timestamp, pool, false);
  return receiptEnvelope(node, session_id, timestamp, receipt, {
    code: "MG-SESSION-STICK",
    kind: "cap7-session-stick",
    hosted_kind: "cap7-session-stick",
    message: "sticky_key is bound to one mesh node and one Cap-7 factory site. sticky_public_ip is false. No public egress address was allocated.",
    sticky_key_accepted: true,
    sticky_mesh_node: true,
    sticky_public_ip_requested: !!(routed && routed.sticky_public_ip_requested),
    public_ip_applied: false,
    ttl_enforced: binding.ttl_enforced,
    ttl_seconds: binding.ttl_seconds,
    ttl_window: binding.window,
    expires_at: binding.expires_at,
    ttl_mechanism: binding.ttl_mechanism,
    durable_store: false,
    durable: binding.ttl_mechanism,
    land_stick: true,
    land_label: binding.land_label,
    land: binding.site,
    stick_id: binding.stick_id,
    region_label: region,
    geo_applied: !!region,
    geo_means: region ? "region-label" : null,
    note: "Cap-7 session-stick. Same sticky_key (and same TTL window, when set) selects the same node id and the same factory land. This is not a sticky public IP. The TTL is a time-bucket hash, not a KV session.",
  });
}

async function assignGeoLabel(routed) {
  const binding = await geoBinding(routed.region_label);
  const pool = makePool();
  const node = pool.byIndex(binding.node_index);
  const timestamp = utcNow();
  const session_id = hex32();
  const receipt = await mintReceipt(session_id, node, timestamp, pool, false);
  return receiptEnvelope(node, session_id, timestamp, receipt, {
    code: "MG-GEO-TARGET",
    kind: "cap7-geo-target",
    hosted_kind: "cap7-geo-target",
    message: "Region label recorded on a mesh node and a Cap-7 land. The node is a stable hash of the label. It is not an IP exit and not a Cloudflare geo-exit pool.",
    region_label: routed.region_label,
    geo_applied: true,
    geo_means: "region-label",
    land_label: binding.land_label,
    land: binding.site,
    land_stick: false,
    note: "Cap-7 geo-target. Metadata only. ip_exit is false. public_egress_ip is false. cf_geo_exit_pool is false.",
  });
}

async function assignLandRotate(routed) {
  const pool = makePool();
  const node = pool.byIndex(await rotateNodeIndex(routed.land_label));
  const timestamp = utcNow();
  const session_id = hex32();
  const receipt = await mintReceipt(session_id, node, timestamp, pool, false);
  return receiptEnvelope(node, session_id, timestamp, receipt, {
    code: "MG-EGRESS-ROTATE",
    kind: "cap7-egress-rotate",
    hosted_kind: "cap7-egress-rotate",
    message: "Rotated the Cap-7 factory land label. The update URL stays this Worker. No packet egress and no public IP rotated.",
    land_rotated: true,
    land_label: routed.land_label,
    previous_land: routed.previous_land,
    rotate_mechanism: routed.mechanism,
    land: routed.site,
    update_endpoint: routed.site.update_path,
    update_endpoint_varies_by_land: false,
    region_label: routed.region_label,
    geo_applied: !!routed.region_label,
    geo_means: routed.region_label ? "region-label" : null,
    note: "Cap-7 egress-rotate. Land hop among factory sites (azgrid, azbooth, azcloak, azvault, azshift, azflag, azstandby). Not an AZVPN hop. Not WireGuard. Not ICANN publish.",
  });
}

async function hostedAssign(body) {
  const refused = refusalForAssign(body);
  if (refused) return refused;
  const fields = body && typeof body === "object" ? body : {};
  const region = regionLabel(fields);
  const key = String(fields.sticky_key || fields.session_key || "").trim();
  let assigned;
  if (key) {
    const ttl = fields.ttl_seconds ?? fields.ttl ?? fields.session_ttl ?? fields.duration;
    assigned = await assignStickyMesh({
      sticky_key: key,
      ttl_seconds: ttl == null || ttl === "" || ttl === false ? null : Number(ttl),
      region_label: region,
      sticky_public_ip_requested: fields.sticky_ip === true,
    });
  } else {
    assigned = await assign(fields);
    if (region) {
      assigned.region_label = region;
      assigned.geo_applied = true;
      assigned.geo_means = "region-label";
    }
  }
  const wantsRotate = presentControl(fields.rotate) || presentControl(fields.rotation) || presentControl(fields.from_label) || presentControl(fields.land_label);
  if (wantsRotate) {
    const rot = await prepareRotate(fields);
    if (rot.status) return rot;
    assigned.land_label = rot.land_label;
    assigned.land = rot.site;
    assigned.land_rotated = true;
    assigned.previous_land = rot.previous_land;
    assigned.rotate_mechanism = rot.mechanism;
    assigned.ip_rotated = false;
    assigned.update_endpoint_varies_by_land = false;
  }
  return {
    status: 200,
    body: {
      ...assignLiveStamps(),
      ...assigned,
      ...noIpFlags(),
      geo_applied: !!(assigned.geo_applied || region),
      sticky_mesh_node: !!key,
    },
  };
}

function presentControl(value) {
  if (value == null || value === false || value === "") return false;
  if (typeof value === "string" && ["false", "0", "no", "off"].includes(value.trim().toLowerCase())) return false;
  return true;
}

async function readObjectBody(request) {
  let text = "";
  try {
    text = await request.text();
  } catch {
    text = "";
  }
  if (!String(text || "").trim()) return { body: {} };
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

function listNodes() {
  const pool = makePool();
  return {
    product: PRODUCT,
    version: VERSION,
    motto: MOTTO,
    banner: BANNER,
    nodes: pool.nodes.map((n) => ({ id: n.id, label: n.label, number: n.number, endpoint: n.endpoint })),
  };
}

function meshView() {
  const pool = makePool();
  const adjacency = {};
  for (let i = 0; i < POOL_SIZE; i++) {
    adjacency[nodeIdFor(i)] = neighbors(i).map(nodeIdFor);
  }
  return {
    product: PRODUCT,
    version: VERSION,
    banner: BANNER,
    pool_size: POOL_SIZE,
    topology: "circulant-25-1-2-5",
    connected: true,
    peers: pool.nodes.map((n) => ({
      id: n.id,
      label: n.label,
      index: n.index,
      number: n.number,
      endpoint: n.endpoint,
    })),
    adjacency,
  };
}

function routeView(srcId, dstId) {
  const pool = makePool();
  const src = pool.byId(srcId).index;
  const dst = pool.byId(dstId).index;
  const path = pathIndices(src, dst).map(nodeIdFor);
  return {
    product: PRODUCT,
    version: VERSION,
    banner: BANNER,
    from: srcId,
    to: dstId,
    path,
  };
}

function openapiSpec() {
  return {
    openapi: "3.1.0",
    info: {
      title: "MirageGrid runtime",
      version: VERSION,
      description: BANNER + " " + MOTTO + " Suite mesh /v1/mesh/* PROXY to aziel-runtime (AZIEL_RUNTIME). Node mesh ON (mesh_node_live, alt_internet, packet_path). Cap-7 names-only; public_icann false. QNM-BUILD-1.0 live|locked|isolated. QNS-CD-1.0 photon QNS1 packet transfer is a hub cite / Worker mesh cross-map only. SPLIT THE WIRES. COLD-COPY SURVIVAL. REHEAL. AZ-GENERATOR-1.0. MIRAGE-GRID-SHIFT-1.0. AIRGAP-1.0. PAPER-VAULT-ON-NODE. No Node Gate. No public qnsd proxy. No auto-heal. Not anonymity. Not AZVPN. packet_forwarding false. geo-target, session-stick, and egress-rotate are LIVE on the Cap-7 control plane and are not a public egress IP. Aziel Eliab only. Apache-2.0.",
    },
    servers: [{ url: HOST }],
    paths: {
      "/v1/skill": {
        get: {
          operationId: "miragegrid_skill",
          summary: "Return skill markdown. Does not increment download KV.",
          responses: { "200": { description: "markdown" } },
        },
      },
      "/v1/health": {
        get: { operationId: "health", summary: "Liveness", responses: { "200": { description: "ok", content: { "application/json": { schema: { type: "object" } } } } } },
      },
      "/v1/nodes": {
        get: { operationId: "nodes", summary: "List 25 mesh nodes.", responses: { "200": { description: "nodes", content: { "application/json": { schema: { type: "object" } } } } } },
      },
      ...meshOpenApiPaths(),
      "/v1/topology": {
        get: { operationId: "topology", summary: "Persistent 25-node circulant topology (local op). Suite mesh is GET /v1/mesh PROXY.", responses: { "200": { description: "topology", content: { "application/json": { schema: { type: "object" } } } } } },
      },
      "/v1/route": {
        post: {
          operationId: "route",
          summary: "Shortest peer path on the mesh.",
          requestBody: { required: false, content: { "application/json": { schema: { type: "object" } } } },
          responses: { "200": { description: "route", content: { "application/json": { schema: { type: "object" } } } } },
        },
      },
      "/v1/circuit": {
        post: {
          operationId: "circuit",
          summary: "Build onion-circuit hops (entry/middle/exit).",
          requestBody: { required: false, content: { "application/json": { schema: { type: "object" } } } },
          responses: { "200": { description: "circuit", content: { "application/json": { schema: { type: "object" } } } } },
        },
      },
      "/v1/assign": {
        post: {
          operationId: "assign",
          summary: "Assign a mesh circuit. Optional Cap-7 region label, sticky_key, or land rotate. Not a public egress IP.",
          requestBody: { required: false, content: { "application/json": { schema: { type: "object" } } } },
          responses: { "200": { description: "assignment", content: { "application/json": { schema: { type: "object" } } } } },
        },
      },
      "/v1/verify-receipt": {
        post: {
          operationId: "verifyReceipt",
          summary: "Verify a receipt JSON (hash + pool membership).",
          requestBody: { required: true, content: { "application/json": { schema: { type: "object" } } } },
          responses: { "200": { description: "verify", content: { "application/json": { schema: { type: "object" } } } } },
        },
      },
      "/v1/bridge": {
        get: {
          operationId: "semanticBridge",
          summary: "SEMANTIC-BRIDGE-1.0. Internet reaches the hub website URLs only (hub_site_public_icann:true). The .aziel names are index labels and do not resolve via DNS. Cap-7 factory records return resolves_to_hub false and do not stamp LIVE. Four design pairs, three decoys, not typed on ICANN DNS. Named mesh sites azcorpus+azlibrary stay designs (public_icann:false).",
          responses: { "200": { description: "bridge", content: { "application/json": { schema: { type: "object" } } } } },
        },
      },
    },
  };
}

function aiHtml() {
  return `<!doctype html>
<html lang="en">
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>MirageGrid — Aziel Eliab</title>
<style>
  :root { color-scheme: dark; }
  body { font: 16px/1.45 system-ui, sans-serif; max-width: 42rem; margin: 3rem auto; padding: 0 1.25rem; background: #0e1014; color: #e8eaef; }
  code { background: #151922; padding: .15rem .4rem; border-radius: 4px; }
  a { color: #c9d4ff; }
  .motto { color: #9aa3b2; font-style: italic; }
  .banner { border: 1px solid #2a3140; padding: .8rem 1rem; border-radius: 8px; }
</style>
<body>
  <h1>MirageGrid live API</h1>
  <p class="motto">${MOTTO}</p>
  <p class="banner">${BANNER}</p>
  <h2>Use with AI assistants</h2>
  <p>Any MCP- or OpenAPI-capable assistant can call this control plane, including ChatGPT (GPT Actions / OpenAI), Grok (xAI), Venice, Claude (Anthropic), Cursor (MCP), Glama (MCP), Perplexity, Microsoft Copilot / Bing, Google Gemini / Vertex, Mistral, Meta AI, Apple Intelligence surfaces, Amazon Q tooling, DuckAssist, You.com, Cohere, and other MCP/OpenAPI-capable assistants.</p>
  <p>OpenAPI: <code>${HOST}/openapi.json</code></p>
  <ul>
    <li><strong>ChatGPT (GPT Actions / OpenAI):</strong> paste the OpenAPI URL into GPT Actions.</li>
    <li><strong>Grok (xAI):</strong> import the OpenAPI document as a custom tool. Useful live ops: <code>GET ${HOST}/v1/topology</code>, <code>GET ${HOST}/v1/mesh</code>, <code>POST ${HOST}/v1/assign</code>, <code>POST ${HOST}/v1/route</code>.</li>
    <li><strong>Venice:</strong> custom HTTP tool from the same OpenAPI URL.</li>
    <li><strong>Cursor (MCP) / Glama (MCP):</strong> connect the MCP catalog below.</li>
    <li><strong>Claude (Anthropic), Perplexity, Microsoft Copilot / Bing, Google Gemini / Vertex, Mistral, Meta AI, Apple Intelligence surfaces, Amazon Q tooling, DuckAssist, You.com, Cohere, and others:</strong> import the OpenAPI document or attach the MCP catalog where the client supports it.</li>
  </ul>
  <h2>MCP catalog</h2>
  <p>The shared catalog (ships separately) is <code>https://aziel-runtime.vibelock.workers.dev/mcp</code> (catalog <code>mesh_*</code> + FragGate <code>slug=mesh</code>).</p>
  <p>Suite mesh: <code>GET ${HOST}/v1/mesh</code> PROXY to aziel-runtime. Node mesh ON (mesh_node_live, alt_internet, packet_path). Cap-7 names-only; public_icann false. QNM-BUILD-1.0 live|locked|isolated. QNS-CD-1.0 photon QNS1 packet transfer is a hub cite / Worker mesh cross-map only (no public qnsd). SPLIT THE WIRES. COLD-COPY SURVIVAL. REHEAL. AZ-GENERATOR-1.0. MIRAGE-GRID-SHIFT-1.0. AIRGAP-1.0. PAPER-VAULT-ON-NODE. No Node Gate. No auto-heal. Not anonymity. Author: Aziel Eliab only.</p>
  <p><a href="/openapi.json">openapi.json</a> · <a href="/v1/health">health</a> · <a href="/v1/mesh">/v1/mesh</a> · <a href="/">MirageGrid</a></p>
</body>
</html>`;
}

export {
  PRODUCT,
  VERSION,
  MOTTO,
  BANNER,
  assign,
  hostedAssign,
  assignStickyMesh,
  listNodes,
  meshView,
  routeView,
  verifyReceipt,
  receiptFromDict,
  hashOk,
  makePool,
  utcNow,
  buildCircuit,
};

export async function handleEgressRequest(method, path, body) {
  const routed = await routeEgress(method, path, body);
  if (!routed) return null;
  if (routed.sticky) return { status: 200, body: await assignStickyMesh(routed) };
  if (routed.geo) return { status: 200, body: await assignGeoLabel(routed) };
  if (routed.rotate) return { status: 200, body: await assignLandRotate(routed) };
  return routed;
}

export async function handleRuntimeApi(request, url) {
  const path = url.pathname;
  if (path === "/v1/mesh" || path.startsWith("/v1/mesh/")) return null;
  const isApi = path === "/v1" || path.startsWith("/v1/") || path === "/openapi.json" || path === "/ai";
  if (!isApi) return null;
  try {
    if ((path === "/v1/az-generator" || path === "/v1/call-generator" || path === "/v1/run-generator") && (request.method === "GET" || request.method === "POST" || request.method === "HEAD")) {
      return json(refuseCallGenerator(path), 403); // AZG-NOT-CALLABLE
    }
    if (path === "/v1/health" && request.method === "GET") {
      return json({
        ok: true,
        product: PRODUCT,
        version: VERSION,
        banner: BANNER,
        kind: "session-assignment",
        packet_forwarding: false,
        hosted_vpn: false,
        anonymity_network: false,
        public_icann: false,
        public_icann_registrar: false,
        azvpn: false,
        wireguard: false,
        openvpn: false,
        l3_exit: false,
        public_egress_ip: false,
        sticky_public_ip: false,
        cf_geo_exit_pool: false,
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
        planned: plannedAdaptation(),
        mesh: meshPointer(),
      });
    }
    if (path === "/v1/skill" && request.method === "GET") {
      return new Response(SKILL, {
      status: 200,
      headers: { "Content-Type": "text/markdown; charset=utf-8", "Cache-Control": "private, no-store", ...corsHeaders() },
      });
  }
    if (path === "/openapi.json" && request.method === "GET") return json(openapiSpec());
    if (path === "/ai" && request.method === "GET") {
      return new Response(aiHtml(), { headers: { "Content-Type": "text/html; charset=utf-8", ...corsHeaders() } });
    }
    if (path === "/v1/nodes" && request.method === "GET") return json(listNodes());
    if (path === "/v1/topology" && request.method === "GET") return json(meshView());
    if (path === "/v1/route" && request.method === "POST") {
      let body = {};
      try { body = await request.json(); } catch { body = {}; }
      const src = (body && (body.from || body.src)) || "node-01";
      const dst = (body && (body.to || body.dst)) || "node-13";
      return json(routeView(src, dst));
    }
    if (path === "/v1/egress" || path.startsWith("/v1/egress/") || path === "/v1/session" || path.startsWith("/v1/session/") || path === "/v1/geo-target" || path === "/v1/session-stick" || path === "/v1/egress-rotate") {
      const parsed = await readObjectBody(request);
      if (parsed.error) return json(parsed.error, parsed.status);
      const egress = await handleEgressRequest(request.method, path, parsed.body);
      if (egress) return json(egress.body, egress.status);
    }
    if (path === "/v1/circuit" && request.method === "POST") {
      const parsed = await readObjectBody(request);
      if (parsed.error) return json(parsed.error, parsed.status);
      const body = parsed.body;
      const timestamp = utcNow();
      const entropy = crypto.getRandomValues(new Uint8Array(32));
      const hops = body.hops == null ? 3 : body.hops;
      const circuit = await buildCircuit(entropy, timestamp, hops);
      return json({ product: PRODUCT, version: VERSION, banner: BANNER, timestamp, circuit, packet_forwarding: false });
    }
    if (path === "/v1/assign" && request.method === "POST") {
      const parsed = await readObjectBody(request);
      if (parsed.error) return json(parsed.error, parsed.status);
      const out = await hostedAssign(parsed.body);
      return json(out.body, out.status);
    }
    if (path === "/v1/verify-receipt" && request.method === "POST") {
      let body;
      try { body = await request.json(); } catch { return json({ error: "JSON body required" }, 400); }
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
      });
    }
    return json({ error: "not found", hint: "GET /v1/health GET /v1/skill GET /v1/topology GET /v1/mesh POST /v1/assign" }, 404);
  } catch (err) {
    return json({ error: String(err.message || err), banner: BANNER }, 400);
  }
}

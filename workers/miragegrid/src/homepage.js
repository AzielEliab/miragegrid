/**
 * MirageGrid app homepage — Cap-7 mesh-only names plane.
 * Public index suffix is .aziel. Internet reaches the hub websites.
 * Author: Aziel Eliab only.
 */

import { APP_HOST, CAP7_SHUFFLE_SPEC, DOWNLOAD_HOST, IDENTITY, cap7Roster, personId } from "./cap7.js";
import { doorsFooterHtml, personEntity } from "./discovery.js";

const TITLE = "MirageGrid — Cap-7 mesh-only DNS factory (not public DNS)";
const SCOPE = "Mesh-only. public_icann: false. Cap-7 is a mesh DNS factory (deep-node → Node Gate), not a live ICANN or Cloudflare registrar and not a public DNS publish.";
const MOTTO = "Nodes ping this Worker until a round lands on one Cap-7 mesh name. That land is a names-plane update label. It is not an ICANN host and not a public DNS record.";
const BANNER = "THIS IS: the named app Worker (miragegrid). Cap-7 is a mesh DNS factory: four hub mirrors and three decoys, separate from per-node .aziel slots. Shift stack is StaticLock + MirageGrid cloak + cap7-egress. Factory cite honesty is names-plane (public_icann false; not an ICANN DNS publish). The public index suffix is .aziel. geo-target, session-stick, and egress-rotate are LIVE on the Cap-7 control plane (region label, sticky mesh, land rotate). Cap-7 is not a public ICANN registrar and is not typed on ICANN DNS. Internet reaches AZ domains only via the hub websites. Live nodes anchor the factory and the AZ doors. Node mesh is ON (mesh_node_live, alt_internet, packet_path). AZ Generator exits FRONT Node Gate only. FragGate is THE exec door. THIS IS NOT: a VPN, an anonymity network, AZVPN, hosted packet forwarding, a public egress IP, a Cloudflare geo-exit pool, a sticky public IP, an ICANN registrar purchase of a ccTLD, a second door, or the download-tracker. Author Aziel Eliab.";

export function citeDocument() {
  return {
    author: IDENTITY,
    title: "MirageGrid",
    version: "0.3.0",
    one_line: "Cap-7 mesh DNS factory. Four hub mirrors and three decoys. Control-plane geo, sticky mesh, and land rotate are LIVE. Not a public ICANN registrar. Not a VPN. Not AZVPN. Not a public egress IP.",
    github: "https://github.com/AzielEliab/miragegrid",
    homepage: APP_HOST + "/",
    download: DOWNLOAD_HOST + "/download",
    license: "Apache-2.0",
    catalog: "https://aziel-runtime.vibelock.workers.dev/",
    doi: null,
    person: personId(),
    spec: CAP7_SHUFFLE_SPEC,
    resolves_to_hub: false,
    public_icann: false,
    typed_on_icann_dns: false,
    internet_reaches: "hub-websites",
    factory_honesty: "names-plane",
    anchored_by_live_nodes: true,
    radio_phy: false,
    channel_plane_is_vpn: false,
    packet_forwarding: false,
    hosted_vpn: false,
    anonymity_network: false,
    azvpn: false,
    public_icann_registrar: false,
    planned: {
      status: "live",
      live: true,
      executable: true,
      geo_target: "live",
      session_stick: "live",
      egress_rotate: "live",
      ip_exit: false,
      sticky_public_ip: false,
      cf_geo_exit_pool: false,
      public_egress_ip: false,
    },
    second_door: false,
    hosted_update: "names-plane",
    hosted_update_plane: "names-plane",
    hosted_update_means: "control-plane names coordination on this Worker; not a public ICANN or DNS publish",
    app_worker: APP_HOST,
    download_worker: DOWNLOAD_HOST,
    historical_cf_1042: "closed-by-creating-worker-miragegrid",
    shelves: "https://www.azielcorpuslibrary.net/shelves",
  };
}

function escapeHtml(value) {
  return String(value == null ? "" : value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

export function renderIndexHtml() {
  const sites = cap7Roster();
  const rows = sites
    .map(
      (s) =>
        `<tr><td><code>${escapeHtml(s.label)}</code></td><td>mesh-only, not ICANN</td><td>${escapeHtml(s.reach)}</td><td>${escapeHtml(s.design_of)}</td><td><code>${escapeHtml(s.worker_path)}</code></td></tr>`,
    )
    .join("");
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: "MirageGrid",
    softwareVersion: "0.3.0",
    author: personEntity(),
    url: APP_HOST + "/",
    description: SCOPE + " " + MOTTO,
  };

  return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${TITLE}</title>
<meta name="description" content="${escapeHtml(SCOPE)}">
<meta name="author" content="${IDENTITY}">
<link rel="canonical" href="${APP_HOST}/">
<script type="application/ld+json">${JSON.stringify(jsonLd)}</script>
<style>
  :root { color-scheme: dark; --bg:#0e1014; --panel:#151922; --ink:#e8eaef; --muted:#9aa3b2; --line:#2a3140; --gold:#c9a227; --pass:#7dcf9a; --fail:#ff8a8a; }
  * { box-sizing: border-box; }
  body { font: 16px/1.45 system-ui, sans-serif; max-width: 56rem; margin: 2.25rem auto; padding: 0 1.25rem 4rem; background: var(--bg); color: var(--ink); }
  h1 { font-size: 1.85rem; margin: 0 0 .2rem; }
  h2 { font-size: 1.15rem; margin: 0 0 .55rem; }
  a { color: #c9d4ff; }
  .motto { color: var(--muted); margin: 0 0 1rem; }
  .banner { border: 1px solid #5c4a1a; background: #241c0d; color: #f0d78c; padding: .85rem 1rem; border-radius: 8px; margin: 0 0 1.2rem; font-size: .92rem; }
  .card { border: 1px solid var(--line); border-radius: 12px; padding: 1.15rem 1.25rem; background: var(--panel); margin: 0 0 1rem; }
  table { width: 100%; border-collapse: collapse; font-size: .88rem; }
  th, td { text-align: left; padding: .4rem .35rem; border-bottom: 1px solid var(--line); vertical-align: top; }
  .live { color: var(--pass); font-weight: 700; }
  .slot { color: var(--fail); font-weight: 700; }
  button { font: 700 .85rem/1 system-ui; height: 2.1rem; padding: 0 .85rem; border-radius: 8px; background: #0c0b08; color: var(--ink); border: 1px solid var(--gold); cursor: pointer; }
  button:hover { background: #241c0d; color: var(--gold); }
  input, textarea { width: 100%; padding: .45rem .55rem; border: 1px solid var(--line); border-radius: 8px; background: #0c0b08; color: var(--ink); font: inherit; margin: 0 0 .6rem; }
  pre { white-space: pre-wrap; word-break: break-word; background: #0c0b08; padding: .75rem; border-radius: 8px; font-size: .82rem; }
  .ops { display: flex; flex-wrap: wrap; gap: .5rem; margin: .6rem 0; }
  .kid { color: var(--muted); font-size: .92rem; }
</style>
</head>
<body>
  <h1>MirageGrid</h1>
  <p class="motto">${escapeHtml(SCOPE)} Author ${IDENTITY}.</p>
  <p class="kid">${escapeHtml(MOTTO)}</p>
  <p class="banner">${escapeHtml(BANNER)}</p>

  <nav class="ops">
    <a href="/doors">Ecosystem / Doors</a>
    <a href="/bridge">/bridge</a>
    <a href="/v1/shuffle">/v1/shuffle</a>
    <a href="/v1/cap7">/v1/cap7</a>
    <a href="/v1/health">/v1/health</a>
    <a href="/v1/skill">/v1/skill</a>
    <a href="/openapi.json">OpenAPI</a>
    <a href="${DOWNLOAD_HOST}/">Downloads</a>
  </nav>

  <section class="card" id="cap7">
    <h2>Cap-7 factory sites</h2>
    <p class="kid">Cap-7 is a mesh DNS factory: four hub mirrors and three decoys, separate from per-node <code>.aziel</code> slots. This page is <code>resolves_to_hub:false</code>. Cap-7 is not an ICANN hub resolve. Shift stack is StaticLock + cloak + cap7-egress. Not a public ICANN registrar. Not typed on ICANN DNS. Internet reaches the hub websites. Public index names are AZ.AzielEliab.aziel, AZ.AzielCorpusLibrary.aziel, AZ.Godlock.aziel, and AZ.HeDidntJump.aziel. Factory cite honesty is names-plane (public_icann false; not an ICANN DNS publish). The public index suffix is .aziel. Live nodes anchor both layers. Communication plane — not a packet VPN, not an anonymity network, not AZVPN. geo-target, session-stick, and egress-rotate are LIVE on this Worker. <code>POST /v1/session/sticky</code> binds a mesh node and a factory land. It is not a sticky public IP. FragGate vpn-hop / hop / tunnel / mesh stay non-executable. Softwares companion is CLEARED (public_door_ops lists geo-target, session-stick, and egress-rotate). Desk layout unchanged. Softwares count stays 42. FragGate is THE door. Cap-7 is not an ICANN registrar. AZVPN is not MirageGrid.</p>
    <table>
      <thead><tr><th>Label</th><th>Plane</th><th>Reach</th><th>design_of</th><th>Path</th></tr></thead>
      <tbody>${rows}</tbody>
    </table>
  </section>

  <section class="card" id="shuffle">
    <h2>Update shuffle</h2>
    <p class="kid">Ping until land. No hard-coded Cap-7 host. Update seed is <code>prev|lockset</code> (proof). Coordination seed is <code>round_id</code>.</p>
    <label for="node-id">Node id</label>
    <input id="node-id" value="node-01" maxlength="80">
    <label for="round-id">Round id (optional)</label>
    <input id="round-id" placeholder="shared round token">
    <label for="prev">prev (update proof)</label>
    <input id="prev" placeholder="previous tip">
    <label for="lockset">lockset (update proof)</label>
    <input id="lockset" placeholder="lockset cite">
    <div class="ops">
      <button type="button" id="op-ping">Ping</button>
      <button type="button" id="op-update">Update</button>
      <button type="button" id="op-assign">Assign</button>
      <button type="button" id="op-health">Health</button>
      <button type="button" id="op-bridge">Bridge</button>
    </div>
    <p class="status" id="ws-status">Ready. Ping to land.</p>
    <pre id="ws-out">No ping yet.</pre>
  </section>

  <section class="card" id="egress">
    <h2>Geo, sticky session, egress</h2>
    <p class="kid">Cap-7 control plane on this Worker. There is no residential IP pool and no Cloudflare geo-exit pool. <code>POST /v1/egress/geo</code> records a region label. <code>POST /v1/session/sticky</code> and <code>POST /v1/egress/sticky</code> bind <code>sticky_key</code> to a mesh node (<code>node-01</code> … <code>node-25</code>) and a factory land. A TTL is a time-bucket hash, not a public address. <code>POST /v1/egress/rotate</code> moves the land among the seven sites. <code>sticky_public_ip</code> stays false. AZVPN stays a separate product. FragGate <code>vpn-hop</code> / <code>hop</code> / <code>tunnel</code> / <code>mesh</code> stay stub. Softwares companion is CLEARED (public_door_ops lists geo-target, session-stick, and egress-rotate). Desk layout unchanged. Softwares count stays 42.</p>
    <div class="ops">
      <button type="button" id="op-egress">Egress cite</button>
      <button type="button" id="op-geo">Geo label</button>
      <button type="button" id="op-stick">Sticky mesh</button>
      <button type="button" id="op-rotate">Rotate land</button>
    </div>
  </section>

  <section class="card" id="cite">
    <h2>Cite</h2>
    <p class="kid">App Worker <code>${APP_HOST}</code> is the named mesh-only app (names plane; <code>public_icann: false</code>). Download plane <a href="${DOWNLOAD_HOST}/">${DOWNLOAD_HOST}</a> is the counted download plane, not a public ecosystem door. Historical CF 1042 is closed by creating Worker <code>miragegrid</code>. Author ${IDENTITY} only. Apache-2.0. Forks welcome.</p>
  </section>

  ${doorsFooterHtml()}

<script>
(function () {
  const out = document.getElementById("ws-out");
  const status = document.getElementById("ws-status");
  async function call(path, init) {
    const res = await fetch(path, Object.assign({
      headers: { "user-agent": "Mozilla/5.0", accept: "application/json", "content-type": "application/json" }
    }, init || {}));
    const text = await res.text();
    let data;
    try { data = JSON.parse(text); } catch { data = { raw: text, status: res.status }; }
    out.textContent = JSON.stringify(data, null, 2);
    status.textContent = path + " → " + res.status + (data.code ? " " + data.code : "");
    return data;
  }
  function shuffleBody() {
    return {
      node_id: document.getElementById("node-id").value,
      round_id: document.getElementById("round-id").value,
      prev: document.getElementById("prev").value,
      lockset: document.getElementById("lockset").value
    };
  }
  document.getElementById("op-ping").onclick = function () {
    call("/v1/shuffle/ping", { method: "POST", body: JSON.stringify(shuffleBody()) });
  };
  document.getElementById("op-update").onclick = function () {
    call("/v1/shuffle/update", { method: "POST", body: JSON.stringify(shuffleBody()) });
  };
  document.getElementById("op-assign").onclick = function () {
    call("/v1/assign", { method: "POST", body: "{}" });
  };
  document.getElementById("op-egress").onclick = function () { call("/v1/egress"); };
  document.getElementById("op-geo").onclick = function () {
    call("/v1/egress/geo", { method: "POST", body: JSON.stringify({ country: "US", region: "booth" }) });
  };
  document.getElementById("op-stick").onclick = function () {
    call("/v1/session/sticky", { method: "POST", body: JSON.stringify({ sticky_key: "booth-1", ttl_seconds: 3600 }) });
  };
  document.getElementById("op-rotate").onclick = function () {
    call("/v1/egress/rotate", { method: "POST", body: JSON.stringify({ from_label: "azgrid" }) });
  };
  document.getElementById("op-health").onclick = function () { call("/v1/health"); };
  document.getElementById("op-bridge").onclick = function () { call("/bridge"); };
})();
</script>
</body>
</html>`;
}

import worker from "./src/index.js";
import { renderIndexHtml } from "./src/homepage.js";
import {
  SEMANTIC_BRIDGE_SPEC,
  CORPUS_HUB,
  buildBridgeRegistry,
  cap7BridgeCite,
  semanticBridgeDict,
  canonicalJson,
  designPackBody,
  hostedBridgeDocument,
  honestMeshName,
  namedMeshEntry,
  NAMED_MESH_SITES,
  llmsTxt,
  aiTxt,
  robotsTxt,
  sitemapXml,
  sha256Hex,
  refusePublicDnsClaim,
  refuseAzgIcannPublish,
  refuseHubResolution,
  refuseInventFirstFlagHttps,
  refuseFifthProduct,
  refuseNeedCanonicalHub,
  refuseNeedTip,
} from "./src/bridge.js";
import { execSync } from "node:child_process";

function assert(cond, label) {
  if (!cond) throw new Error(label);
}

const empty = await hostedBridgeDocument();
assert(empty.spec === SEMANTIC_BRIDGE_SPEC, "spec");
assert(empty.public_icann === false, "public_icann false");
assert(empty.resolves_to_hub === false, "resolves_to_hub false");
assert(empty.code === "BRIDGE-EMPTY", "empty code " + empty.code);
assert(empty.claimed === 0, "empty claims");
assert(Array.isArray(empty.slots) && empty.slots.length === 0, "empty slots");
assert(empty.invented_first_flag_https === false, "no invented https");
assert(!("www.survivalnetwork.az" in empty.names), "first flag not invented");
assert(empty.names["azcorpus.aziel"], "azcorpus listed");
assert(empty.names["azlibrary.aziel"], "azlibrary listed");
assert(empty.names["azcorpus.aziel"].status === "named-mesh-site", "azcorpus named");
assert(empty.names["azcorpus.aziel"].upload_auth === "none", "azcorpus upload none");
assert(empty.names["azlibrary.aziel"].upload_auth === "token", "azlibrary upload token");
assert(empty.names["azlibrary.aziel"].upload_plane === "plane-a", "azlibrary plane-a");
assert(empty.names["azcorpus.aziel"].download_open === true, "azcorpus download open");
assert(empty.names["azcorpus.aziel"].canonical_hub === CORPUS_HUB, "azcorpus hub");
assert(empty.names["azcorpus.aziel"].fifth_product === false, "not fifth product");
assert(empty.names["azcorpus.aziel"].public_icann === false, "azcorpus not icann");
assert(empty.names["azcorpus.aziel"].name_may_change === true, "azcorpus name may change");
assert(empty.names["azcorpus.aziel"].tip && empty.names["azcorpus.aziel"].tip.length === 64, "azcorpus tip");
assert(empty.names["azcorpus.aziel"].tip === empty.names["azcorpus.aziel"].tip_sha256, "azcorpus tip alias");
assert(empty.names["azlibrary.aziel"].canonical_hub === CORPUS_HUB, "azlibrary hub");
assert(empty.names["azlibrary.aziel"].tip && empty.names["azlibrary.aziel"].tip.length === 64, "azlibrary tip");
assert(empty.names["azlibrary.aziel"].public_icann === false, "azlibrary not icann");
assert(empty.names["azlibrary.aziel"].name_may_change === true, "azlibrary name may change");
assert(empty.fifth_product === false, "doc not fifth product");

const cite = cap7BridgeCite();
assert(cite.public_icann === false, "cite public_icann");
assert(cite.public_host_pair === 2, "pair 2");
assert(cite.preferred_public_pair[0] === "azcorpus", "prefer azcorpus");
assert(cite.suffix_order[0] === ".aziel" && cite.public_index_suffix === ".aziel", "public index suffix");
assert(empty.public_index_suffix === ".aziel" && semanticBridgeDict().public_index_suffix === ".aziel", "hosted bridge public index suffix");
assert(cite.person["@id"] === "https://www.azieleliab.com/#aziel", "person @id");
assert(String(cite.cite).includes("/v1/mesh/az-generator"), "az-generator cite");

const tip = "a".repeat(64);
const claimed = await buildBridgeRegistry([
  {
    name: "www.survivalnetwork.az",
    public_host: true,
    public_gateway_url: "https://pair.example.workers.dev/a",
    tip_sha256: tip,
    design_of: "https://www.azieleliab.com/",
  },
]);
assert(claimed.code === "BRIDGE-OK", "claimed code " + claimed.code);
assert(claimed.names["www.survivalnetwork.az"].status === "https-gateway", "gateway status");
assert(claimed.names["www.survivalnetwork.az"].resolves_to_hub === false, "claimed no hub resolve");
assert(claimed.names["www.survivalnetwork.az"].design_of === "https://www.azieleliab.com/", "design_of provenance");
assert(claimed.names["www.survivalnetwork.az"].icann === false, "row icann false");
assert(claimed.names["www.survivalnetwork.az"].canonical_hub === "https://www.azieleliab.com/", "claimed hub");
assert(claimed.names["www.survivalnetwork.az"].tip === tip, "claimed tip");
assert(claimed.names["www.survivalnetwork.az"].name_may_change === true, "claimed name may change");
assert(claimed.names["azcorpus.aziel"].status === "named-mesh-site", "named site stays");
assert(claimed.names["azcorpus.az"] === undefined, "public default does not emit .az mesh names");
assert((await buildBridgeRegistry([{ name: "orphan.az", tip_sha256: tip }])).code === "BRIDGE-NEED-CANONICAL-HUB", "need hub");
assert(
  (await buildBridgeRegistry([{ name: "orphan.az", design_of: "https://godlock.uk/" }])).code === "BRIDGE-NEED-TIP",
  "need tip",
);
assert(refuseFifthProduct().code === "BRIDGE-NO-FIFTH-PRODUCT", "fifth product refuse");
assert(refuseNeedCanonicalHub().code === "BRIDGE-NEED-CANONICAL-HUB", "need hub refuse");
assert(refuseNeedTip().code === "BRIDGE-NEED-TIP", "need tip refuse");

assert(refusePublicDnsClaim().code === "BRIDGE-NO-PUBLIC-DNS", "dns refuse");
assert(refuseAzgIcannPublish().code === "BRIDGE-NO-ICANN-PUBLISH", "icann publish refuse");
assert(refuseHubResolution().code === "BRIDGE-NO-HUB-RESOLVE", "hub resolve refuse");
assert(refuseInventFirstFlagHttps().code === "BRIDGE-NO-INVENT-HTTPS", "invent refuse");
const azDoors = await buildBridgeRegistry([], { public_icann: true });
assert(azDoors.ok === true && azDoors.internet_reaches === "hub-websites" && azDoors.hub_site_public_icann === true && azDoors.az_domain_public_icann === undefined, "hub websites allowed");
assert((await buildBridgeRegistry([], { cctld_purchase: true })).code === "BRIDGE-NO-ICANN-PUBLISH", "cctld purchase refuse");
assert((await buildBridgeRegistry([], { invent_first_flag: true })).code === "BRIDGE-NO-INVENT-HTTPS", "invent empty");
assert(
  (await buildBridgeRegistry([{ name: "x.az", public_host: true, public_gateway_url: "https://godlock.uk/", tip_sha256: "ab".repeat(32) }])).names["x.az"].resolves_to_hub === true,
  "hub link is the AZ door pairing",
);
assert((await buildBridgeRegistry([{ name: "azgrid.az", public_icann: true, design_of: "https://godlock.uk/", tip_sha256: "ab".repeat(32) }])).code === "CAP7-NOT-ICANN-DNS", "cap7 not icann");

const llms = llmsTxt();
assert(llms.includes("SEMANTIC-BRIDGE-1.0"), "llms law");
assert(llms.includes("public_icann:false"), "llms public_icann");
assert(llms.includes("azcorpus.aziel"), "llms azcorpus");
assert(llms.includes("Only the hub websites are ICANN domains") && llms.includes("display_name_resolves_via_dns is false") && !llms.includes("az_domain_public_icann") && !llms.includes("Those doors are public_icann:true"), "llms scopes icann to hub websites");
assert(llms.includes("azlibrary.aziel"), "llms azlibrary");
assert(llms.includes("/design-packs/azcorpus.json"), "llms pack");
assert(!llms.includes("15:20"), "no 15:20");
const ai = aiTxt();
assert(ai.includes("public_icann:false"), "ai.txt");
assert(ai.includes("azcorpus.upload_auth:none"), "ai corpus auth");
const robots = robotsTxt();
assert(robots.includes("Allow: /"), "robots allow");
assert(robots.includes("GPTBot"), "GPTBot");
assert(robots.includes("ClaudeBot") || robots.includes("Claude-User"), "Claude");
assert(robots.includes("PerplexityBot"), "Perplexity");
assert(robots.includes("Google-Extended"), "Google-Extended");
assert(robots.includes("Content-Signal:"), "content-signal");
assert(robots.includes("ai-input=yes"), "ai-input");
assert(robots.includes("ai-train=yes"), "ai-train");
assert(robots.includes("search=yes"), "search");
const sitemap = sitemapXml();
assert(sitemap.includes("/llms.txt"), "sitemap llms");
assert(sitemap.includes("/v1/bridge"), "sitemap bridge");
assert(sitemap.includes("/v1/mesh/az-generator"), "sitemap az-generator");
assert(sitemap.includes("/design-packs/azcorpus.json"), "sitemap pack");

const repoRoot = new URL("../..", import.meta.url).pathname;
const py = execSync(
  "python3 -c \"from miragegrid.semantic_bridge import design_pack_sha256; print(design_pack_sha256('azcorpus')); print(design_pack_sha256('azlibrary'))\"",
  { cwd: repoRoot, env: { ...process.env, PYTHONPATH: repoRoot } },
)
  .toString()
  .trim()
  .split("\n");
const jsCorpus = await sha256Hex(canonicalJson(designPackBody("azcorpus")));
const jsLibrary = await sha256Hex(canonicalJson(designPackBody("azlibrary")));
assert(py[0] === jsCorpus, "azcorpus pack hash python==js");
assert(py[1] === jsLibrary, "azlibrary pack hash python==js");
assert(empty.names["azcorpus.aziel"].design_pack.sha256 === jsCorpus, "hosted pack sha");

async function hit(path) {
  const req = new Request("https://miragegrid-download-tracker.vibelock.workers.dev" + path, {
    method: "GET",
    headers: { "user-agent": "Mozilla/5.0", accept: "*/*" },
  });
  return worker.fetch(req, {});
}

const llmsRes = await hit("/llms.txt");
assert(llmsRes.status === 200, "llms HTTP " + llmsRes.status);
assert(String(llmsRes.headers.get("Content-Signal") || "").includes("ai-input=yes"), "llms Content-Signal");
const llmsBody = await llmsRes.text();
assert(llmsBody.includes("SEMANTIC-BRIDGE-1.0"), "llms body");
assert(llmsBody.includes("azcorpus.aziel"), "llms named sites");
assert(!llmsBody.includes("15:20"), "llms no 15:20 chrome");

const aiRes = await hit("/ai.txt");
assert(aiRes.status === 200, "ai.txt HTTP " + aiRes.status);

const bridgeRes = await hit("/v1/bridge");
assert(bridgeRes.status === 200, "bridge HTTP " + bridgeRes.status);
const bridgeDoc = await bridgeRes.json();
assert(bridgeDoc.public_icann === false, "live public_icann");
assert(bridgeDoc.resolves_to_hub === false, "live resolves_to_hub");
assert(bridgeDoc.claimed === 0, "live empty claims");
assert(Array.isArray(bridgeDoc.slots) && bridgeDoc.slots.length === 0, "live empty slots");
assert(!("www.survivalnetwork.az" in (bridgeDoc.names || {})), "live no invented first-flag https");
assert(JSON.stringify(bridgeDoc.suffix_order) === JSON.stringify([".aziel", "pivot"]), "served suffix order");
assert(bridgeDoc.names["azcorpus.aziel"].suffix_order.join() === ".aziel,pivot", "nested suffix order");
const built = namedMeshEntry(NAMED_MESH_SITES[0], ".aziel", "ab".repeat(32));
assert(built.suffix_order.join() === ".aziel,pivot", "entry suffix order");
assert(!Object.keys(built).some((key) => key.startsWith("immut") || key === "hash_linked"), "entry builder stamps");
assert(bridgeDoc.names["azcorpus.aziel"].status === "named-mesh-site", "live azcorpus");
assert(bridgeDoc.names["azlibrary.aziel"].upload_auth === "token", "live azlibrary token");
for (const row of Object.values(bridgeDoc.names)) {
  assert(row.canonical_hub === CORPUS_HUB, "live hub");
  assert(row.tip && row.tip.length === 64, "live tip");
  assert(row.public_icann === false, "live row public_icann");
  assert(row.name_may_change === true, "live row name_may_change");
  assert(row.fifth_product === false, "live row not fifth");
}
const azToken = /(?<![A-Za-z0-9])\.az(?![A-Za-z0-9])/i;
const bridgeJsonDoc = await (await hit("/bridge.json")).json();
const citeDoor = await (await hit("/cite.json")).json();
for (const [label, body] of [["bridge.json", bridgeJsonDoc], ["/v1/bridge", bridgeDoc], ["cite.json", citeDoor]]) {
  const packed = JSON.stringify(body);
  assert(!azToken.test(packed), label + " emits .az");
  assert(!packed.includes("hash_linked"), label + " hash_linked");
}
// Aziel decided 2026-12-17: the served az-generator cite uses .aziel.
// Internal Cap-7 mesh claim names may still use .az and are not this response.
const azgRes = await hit("/v1/mesh/az-generator");
const azgBody = await azgRes.json();
assert(azgRes.status === 200 && azgBody.first_claim === "www.survivalnetwork.aziel" && JSON.stringify(azgBody.suffix_order) === JSON.stringify([".aziel", "pivot"]), "az-generator serves aziel");
const azHost = /(?<![A-Za-z0-9])(?:[A-Za-z0-9-]+\.)+az(?![A-Za-z0-9])/i;
function assertMeshOnlyAz(value, ancestors) {
  if (typeof value === "string") {
    if (azToken.test(value) || azHost.test(value)) {
      assert(ancestors.some((row) => row && row.resolves_via_icann === false && row.scope === "cap7-mesh-only"), "az token unlabeled " + value);
    }
    return;
  }
  if (Array.isArray(value)) {
    for (const item of value) assertMeshOnlyAz(item, ancestors);
    return;
  }
  if (value && typeof value === "object") {
    const next = ancestors.concat(value);
    for (const item of Object.values(value)) assertMeshOnlyAz(item, next);
  }
}
assertMeshOnlyAz(azgBody, []);
assert(azgBody.resolves_via_icann === false && azgBody.scope === "cap7-mesh-only", "az-generator scope");
assert(azgBody.az_generator.resolves_via_icann === false && azgBody.az_generator.scope === "cap7-mesh-only", "nested generator labels");
assert(azgBody.grid_shift.resolves_via_icann === false && azgBody.grid_shift.scope === "cap7-mesh-only", "nested grid-shift labels");
assert(azgBody.public_stack.resolves_via_icann === false && azgBody.public_stack.scope === "cap7-mesh-only", "nested public-stack labels");
assert(azgBody.semantic_bridge.first_flag === "www.survivalnetwork.aziel" && azgBody.semantic_bridge.suffix_order[0] === ".aziel", "semantic bridge first flag");
assert(azgBody.mesh_suffix_note === "public index suffix .aziel; not an ICANN TLD; never resolved via ICANN DNS" && azgBody.az_generator.mesh_suffix_note === azgBody.mesh_suffix_note, "generator mesh suffix note");
assert(azgBody.az_generator.first_claim === "www.survivalnetwork.aziel" && JSON.stringify(azgBody.az_generator.suffix_order) === JSON.stringify([".aziel", "pivot"]) && azgBody.az_generator.tld === ".aziel", "nested generator serves aziel");
assert(azgBody.resolves_via_icann === false && azgBody.public_icann === false, "az-generator is not icann");
function rejectAzDomainIcannKey(value, label) {
  if (!value || typeof value !== "object") return;
  for (const [key, item] of Object.entries(value)) {
    assert(!/^az_domains?_public_icann$/.test(key), label + " serves " + key);
    rejectAzDomainIcannKey(item, label);
  }
}
rejectAzDomainIcannKey(bridgeJsonDoc, "bridge.json");
rejectAzDomainIcannKey(bridgeDoc, "/v1/bridge");
assert(bridgeDoc.internet_reaches === "hub-websites" && bridgeDoc.suffix_order[0] === ".aziel" && bridgeDoc.suffix_order[0] !== ".az", "served bridge suffix");
const hubHosts = ["azieleliab.com", "azielcorpuslibrary.net", "godlock.uk", "hedidntjump.com"];
assert(JSON.stringify(bridgeDoc.hub_site_hosts) === JSON.stringify(hubHosts), "hub_site_hosts are the four websites");
assert(bridgeDoc.hub_site_hosts.every((host) => !/(?<![A-Za-z0-9])\.az(?![A-Za-z0-9])/i.test(host) && !host.endsWith(".aziel")), "hub_site_hosts refuse .az and .aziel");
assert(honestMeshName("azcorpus") === "azcorpus.aziel" && honestMeshName("azlibrary", undefined) === "azlibrary.aziel", "default mesh suffix is .aziel");
const hubClaim = await buildBridgeRegistry([{ name: "azieleliab.com" }]);
assert(hubClaim.names["azieleliab.com"].status === "hub-website" && hubClaim.names["azieleliab.com"].hub_site_public_icann === true && hubClaim.names["azieleliab.com"].public_icann === false && hubClaim.names["azieleliab.com"].icann === false && hubClaim.names["azieleliab.com"].honesty !== "LIVE", "hub claim is scoped");
const displayAz = await buildBridgeRegistry([{ name: "az.azieleliab.az", design_of: "https://www.azieleliab.com/" }]);
assert(displayAz.names["az.azieleliab.az"].public_icann === false && displayAz.names["az.azieleliab.az"].icann === false && displayAz.names["az.azieleliab.az"].honesty !== "LIVE", "az display is not icann");
const llmsDoor = await (await hit("/llms.txt")).text();
const openapiDoor = await (await hit("/openapi.json")).text();
const indexDoor = renderIndexHtml({ views: 0, downloads: 0, breakdown: [], github: {} });
assert(!azToken.test(llmsDoor) && !azHost.test(llmsDoor), "llms emits .az");
assert(!azToken.test(openapiDoor) && !azHost.test(openapiDoor), "openapi emits .az");
assert(openapiDoor.includes("hub_site_public_icann:true") && !openapiDoor.includes("az_domain_public_icann") && !openapiDoor.includes("az_domains_public_icann"), "openapi scopes icann to hub websites");
assert(!azToken.test(indexDoor) && !azHost.test(indexDoor), "index emits .az");

const packRes = await hit("/design-packs/azcorpus.json");
assert(packRes.status === 200, "pack HTTP " + packRes.status);
assert(packRes.headers.get("X-Aziel-Design-Pack-Sha256") === jsCorpus, "pack sha header");
const packBody = await packRes.text();
assert((await sha256Hex(packBody)) === jsCorpus, "pack body hash-absolute");
assert(packBody.includes("azg-design-pack"), "pack kind");
assert(packBody.includes(CORPUS_HUB), "pack hub");

const libRes = await hit("/design-packs/azlibrary.json");
assert(libRes.status === 200, "library pack HTTP " + libRes.status);

const miss = await hit("/design-packs/unknown.json");
assert(miss.status === 404, "unknown pack SLOT");

const citeRes = await hit("/cite.json");
assert(citeRes.status === 200, "cite HTTP " + citeRes.status);
const citeDoc = await citeRes.json();
assert(citeDoc.cap7_bridge && citeDoc.cap7_bridge.public_icann === false, "cite cap7 public_icann");
assert(citeDoc.person && citeDoc.person["@id"] === "https://www.azieleliab.com/#aziel", "cite person");
assert(citeDoc.cap7_bridge.resolves_to_hub === false, "cite no hub resolve");
assert(citeDoc.cap7_bridge.named_mesh_sites.includes("azcorpus"), "cite named");

const robotsRes = await hit("/robots.txt");
assert(robotsRes.status === 200, "robots HTTP " + robotsRes.status);
const robotsBody = await robotsRes.text();
assert(robotsBody.includes("GPTBot"), "robots GPTBot");
assert(robotsBody.includes("Content-Signal:"), "robots signal");

const mapRes = await hit("/sitemap.xml");
assert(mapRes.status === 200, "sitemap HTTP " + mapRes.status);
const mapBody = await mapRes.text();
assert(mapBody.includes("/llms.txt"), "sitemap llms");
assert(mapBody.includes("/v1/mesh/az-generator"), "sitemap az-generator");
assert(mapBody.includes("/v1/bridge"), "sitemap bridge");
assert(mapBody.includes("/design-packs/azlibrary.json"), "sitemap library pack");

const azg = await hit("/v1/mesh/az-generator");
assert(azg.status === 200, "az-generator HTTP " + azg.status);
const azgDoc = await azg.json();
assert(azgDoc.public_icann === false, "azg cite public_icann");
assert(azgDoc.callable === false, "azg not callable");

const healthRes = await hit("/v1/health");
assert(healthRes.status === 200, "health HTTP " + healthRes.status);
const healthDoc = await healthRes.json();
assert(healthDoc.version === "0.3.0", "health version " + healthDoc.version);
assert(healthDoc.public_egress_ip === false && healthDoc.hosted_vpn === false && healthDoc.azvpn === false, "health locks");
assert(healthDoc.planned && healthDoc.planned.softwares_catalog_live === true, "planned catalog live");
assert(String(healthDoc.planned.softwares_note || "").startsWith("CLEARED:"), "planned note cleared");
assert(healthDoc.planned.public_egress_ip === false && healthDoc.planned.hosted_vpn === false, "planned not egress or vpn");
assert(JSON.stringify(healthDoc.planned.fraggate_stubs) === JSON.stringify(["vpn-hop", "hop", "tunnel", "mesh"]), "packet stubs");
assert(!String(healthDoc.planned.softwares_note || "").includes("until AZBot " + "CLEAR"), "health note not waiting");

const skillRes = await hit("/v1/skill");
assert(skillRes.status === 200, "skill HTTP " + skillRes.status);
const skillText = await skillRes.text();
assert(skillText.includes("CLEARED:"), "skill cites cleared companion");
assert(!skillText.includes("until AZBot " + "CLEAR"), "skill not waiting on clear");
assert(skillText.includes("miragegrid-0.3.0.tar.gz"), "skill names 0.3.0 archive");

const store = new Map();
const kv = {
  async get(key) {
    return store.has(key) ? store.get(key) : null;
  },
  async put(key, value) {
    store.set(key, String(value));
  },
  async list() {
    return { keys: [...store.keys()].map((name) => ({ name })), list_complete: true };
  },
};
const assets = {
  async fetch(req) {
    const path = new URL(req.url).pathname;
    if (path === "/miragegrid-0.3.0.tar.gz") {
      return new Response(new Uint8Array([0x1f, 0x8b, 0, 0]), {
        status: 200,
        headers: { "Content-Length": "4" },
      });
    }
    return new Response("missing", { status: 404 });
  },
};
const dlEnv = { ASSETS: assets, DOWNLOADS: kv };
async function download(path, method = "GET") {
  return worker.fetch(new Request("https://miragegrid-download-tracker.vibelock.workers.dev" + path, {
    method,
    headers: { "user-agent": "Mozilla/5.0", accept: "*/*" },
  }), dlEnv);
}
const expectedName = 'attachment; filename="miragegrid-0.3.0.tar.gz"';
for (const path of ["/download", "/download?asset=miragegrid-0.3.0.tar.gz", "/download/miragegrid-0.3.0.tar.gz", "/go"]) {
  const res = await download(path);
  assert(res.status === 200, path + " " + res.status);
  assert(res.headers.get("Content-Type") === "application/gzip", path + " type");
  assert(res.headers.get("Content-Disposition") === expectedName, path + " disposition " + res.headers.get("Content-Disposition"));
}
const head = await download("/download", "HEAD");
assert(head.status === 200, "download HEAD");
assert(head.headers.get("Content-Disposition") === expectedName, "HEAD disposition");
const install = await download("/install.sh");
assert(install.status === 200, "install.sh");
const installText = await install.text();
assert(installText.includes("miragegrid-0.3.0.tar.gz"), "install.sh asset");
assert(!installText.includes("miragegrid-0.2.0.tar.gz"), "install.sh not 0.2.0");

console.log("bridge JSON empty-claims SLOT + named azcorpus/azlibrary designs");
console.log("public_icann=false resolves_to_hub=false fifth_product=false hash-absolute packs");
console.log("Worker fetch: llms/ai/bridge/cite/packs/robots/sitemap/az-generator all 200");
console.log('download Content-Disposition attachment; filename="miragegrid-0.3.0.tar.gz"');
console.log("health version 0.3.0 planned.softwares_catalog_live true");

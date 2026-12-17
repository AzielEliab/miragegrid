import { readFileSync } from "node:fs";
import worker from "./src/index.js";
import { BAKED_GIT_SHA, BAKED_GIT_SHA_SOURCE } from "./build/build-stamp.generated.js";
import { resolveBuildStamp } from "./scripts/write-build-stamp.mjs";
import { CAP7_FACTORY_SITES, FACTORY_LABELS, FALSE_SITES, REAL_HUB_DUPLICATIONS, azDomainRows, aznetCite, cap7ShuffleDict, hostedBridgeDoors, publicGateway } from "./src/cap7.js";
import { CONTENT_SIGNAL, DISCOVERY_LASTMOD, INDEXNOW_KEY, PUBLIC_DOORS, SITEMAP_PATHS } from "./src/discovery.js";
import { applyUpdate, landIndex, ping, shuffleCite, shuffleSeed } from "./src/shuffle.js";
import { SEMANTIC_BRIDGE, applyGridShift, attachQnsCd, emptyMesh, hostedStubRefuse, meshPointer } from "../download-tracker/src/mesh.js";

function assert(cond, label) {
  if (!cond) throw new Error(label);
}

const env = { AZIEL_RUNTIME_ORIGIN: "https://aziel-runtime.vibelock.workers.dev" };

async function call(path, init = {}) {
  const req = new Request("https://miragegrid.vibelock.workers.dev" + path, {
    ...init,
    headers: { "user-agent": "Mozilla/5.0", accept: "application/json", ...(init.headers || {}) },
  });
  return worker.fetch(req, env);
}

assert(CAP7_FACTORY_SITES.length === 7, "cap 7");
assert(new Set(FACTORY_LABELS).size === 7, "distinct labels");
assert(REAL_HUB_DUPLICATIONS.length === 4 && FALSE_SITES.length === 3, "four real three decoy");
assert(REAL_HUB_DUPLICATIONS.includes("azgrid") && FALSE_SITES.includes("azbooth"), "azgrid real azbooth decoy");

const bridge = hostedBridgeDoors();
assert(bridge.code === "BRIDGE-CAP7-SHUFFLE", "bridge code");
assert(bridge.app_worker.status === "live-app", "app live");
assert(bridge.honesty.factory === "names-plane" && bridge.factory_honesty === "names-plane", "bridge factory honesty is names-plane");
assert(bridge.cap7.every((row) => row.internet_door === null && row.public_internet_door === false), "bridge factory rows carry no internet door");
assert(bridge.honesty.az_domains === "names-plane" && bridge.honesty.hub_sites === "LIVE" && bridge.honesty.cap7_hosted_endpoints === "names-plane", "az domains names-plane");
assert(bridge.public_icann === false, "cap7 not icann dns");
assert(bridge.internet_reaches === "hub-websites", "internet is hub websites");
assert(bridge.false_site_count === 3, "three decoys");
assert(bridge.real_duplication_count === 4, "four real");
assert(bridge.radio_phy === false, "no radio");
assert(bridge.az_domains.length === 4, "four az doors");
assert(bridge.az_domains.every((row) => row.hub_site_public_icann === true && row.hub_site_resolves_to_hub === true && row.display_name_resolves_via_dns === false && row.public_icann === undefined && row.hub_site_internet_reachable === true && row.hub_site_honesty === "LIVE" && row.internet_reachable === undefined && row.honesty === undefined), "az doors scope icann to the hub site");
const hubNames = ["AZ.AzielEliab.aziel", "AZ.AzielCorpusLibrary.aziel", "AZ.Godlock.aziel", "AZ.HeDidntJump.aziel"];
assert(JSON.stringify(azDomainRows().map((row) => row.display_name)) === JSON.stringify(hubNames), "js hub display names");
assert(JSON.stringify(bridge.az_domains.map((row) => row.display_name)) === JSON.stringify(hubNames), "bridge hub display names");
const aznet = aznetCite("azvault");
assert(aznet.code === "CAP7-FACTORY-CITE" && aznet.hosted_endpoints === "names-plane" && aznet.hosted_endpoints !== "LIVE", "aznet cite hosted endpoints");
assert(aznet.internet_door === null && aznet.public_internet_door === false, "aznet internet door null");
assert(FACTORY_LABELS.every((label) => aznetCite(label).hosted_endpoints !== "LIVE" && aznetCite(label).internet_door === null), "every aznet cite");
assert(publicGateway("azgrid").ok === true && publicGateway("azgrid").code === "CAP7-FACTORY-CITE" && publicGateway("azgrid").hub_duplication === true, "azgrid cite");
assert(publicGateway("azgrid").internet_door === null && publicGateway("azbooth").internet_door === null, "factory internet door null");
assert(publicGateway("azbooth").ok === true && publicGateway("azbooth").false_site === true, "azbooth decoy");
assert(publicGateway("azcloak").internet_reachable === false, "cap7 not internet");

const seed = await shuffleSeed({ round_id: "r1" });
assert(seed && seed.length === 64, "seed");
assert(landIndex(seed) >= 0 && landIndex(seed) < 7, "land index");

const pingOpen = await ping({ node_id: "node-01" });
assert(pingOpen.code === "CAP7-PING" && pingOpen.continue === true, "open ping");
const landA = await ping({ node_id: "node-01", round_id: "r1" });
const landB = await ping({ node_id: "node-25", round_id: "r1" });
assert(landA.code === "CAP7-LAND", "land");
assert(landA.land.label === landB.land.label, "same seed same land");
assert(landA.hardcoded_host === false, "no hardcoded host");
assert(landA.internet_reachable === false, "land not internet");
assert(landA.resolves_to_hub === false, "land does not resolve to a hub");
assert(landA.factory_honesty !== "LIVE" && landA.hosted_update !== "LIVE", "land site has no LIVE stamp");
assert(!String(landA.land.mesh_name).includes(".az"), "land mesh name has no .az suffix");
const seen = new Set();
for (let i = 0; i < 32; i++) {
  const s = await shuffleSeed({ round_id: "round-" + i });
  seen.add(FACTORY_LABELS[landIndex(s)]);
}
assert(seen.size >= 2, "distinct Cap-7 names across seeds");
const update = await ping({ node_id: "node-07", prev: "p", lockset: "l" });
assert(update.update === true && update.update_endpoint, "update land");
assert(shuffleCite().code === "CAP7-SHUFFLE-CITE", "cite");
const upd = await applyUpdate({ node_id: "node-07", prev: "p", lockset: "l" });
assert(upd.code === "CAP7-UPDATE" && upd.phase === "update", "update hop");
assert(upd.update_endpoint === update.update_endpoint, "same land update");
assert(upd.internet_reachable === false, "update not internet");
assert(upd.resolves_to_hub === false && upd.hosted_update !== "LIVE", "update does not resolve or stamp LIVE");
const wait = await applyUpdate({ node_id: "node-07" });
assert(wait.continue === true && wait.phase === "ping", "update waits on land");

const home = await call("/");
assert(home.status === 200, "home " + home.status);
const html = await home.text();
assert(html.includes("Cap-7"), "home cap7");
assert(html.includes("azgrid"), "home azgrid");
assert(html.includes("/v1/shuffle/update"), "home update hop");
assert(html.includes("resolves_to_hub"), "home no hub resolve");
assert(html.includes("Communication/cite plane") || html.includes("Communication plane"), "home communication plane");
assert(html.includes("FragGate is THE"), "home single door");

const health = await call("/v1/health");
assert(health.status === 200, "health");
const healthBody = await health.json();
assert(healthBody.ok === true && healthBody.worker_name === "miragegrid", "health body");

const br = await call("/bridge");
assert(br.status === 200, "bridge http");
const brBody = await br.json();
assert(brBody.code === "BRIDGE-CAP7-SHUFFLE", "bridge live");
assert(brBody.factory_honesty === "names-plane" && brBody.factory_honesty !== "LIVE", "bridge envelope names-plane");
assert(brBody.doors.shuffle.includes("/v1/shuffle"), "shuffle door");
const shuffleRes = await call("/v1/shuffle");
const shuffleBody = await shuffleRes.json();
assert(shuffleRes.status === 200 && shuffleBody.factory_honesty === "names-plane", "shuffle envelope names-plane");
const citeRes = await call("/cite.json");
const citeBody = await citeRes.json();
assert(citeRes.status === 200 && citeBody.factory_honesty === "names-plane" && citeBody.hosted_update === "names-plane" && citeBody.hosted_update !== "LIVE" && citeBody.hosted_update_means === "control-plane names coordination on this Worker; not a public ICANN or DNS publish", "cite.json names-plane");
const skillRes = await call("/v1/skill");
const skillText = await skillRes.text();
assert(skillRes.status === 200 && skillText.includes("resolves_to_hub false") && !skillText.includes("three decoys. LIVE"), "skill does not call the roster LIVE");
const azName = /(?:^|[^A-Za-z0-9])(?:[A-Za-z0-9-]+\.)+az(?![A-Za-z0-9])/i;
assert(shuffleBody.hosted_update !== "LIVE" && shuffleBody.hosted_mcp !== "LIVE" && shuffleBody.hosted_endpoints !== "LIVE", "shuffle hosted fields not LIVE");
const cap7Res = await call("/v1/cap7");
const cap7Body = await cap7Res.json();
assert(cap7Res.status === 200 && cap7Body.factory_honesty === "names-plane" && cap7Body.factory_honesty !== "LIVE", "cap7 roster factory honesty");
assert(cap7Body.sites.every((row) => row.internet_door == null && !Object.keys(row).some((key) => key.startsWith("immutable"))), "cap7 rows have no immutable key");
const doctorRes = await call("/v1/doctor");
const doctorBody = await doctorRes.json();
assert(doctorRes.status === 200 && doctorBody.factory_honesty === "names-plane" && doctorBody.factory_honesty !== "LIVE", "doctor factory honesty");
const llmsRes = await call("/llms.txt");
const llmsText = await llmsRes.text();
const openapiRes = await call("/openapi.json");
const openapiText = await openapiRes.text();
for (const [label, text] of [["llms", llmsText], ["openapi", openapiText], ["skill", skillText], ["home", html], ["shuffle", JSON.stringify(shuffleBody)], ["cite", JSON.stringify(citeBody)]]) {
  assert(!azName.test(text), label + " emits a .az name");
  assert(!text.includes("Factory honesty is LIVE"), label + " factory honesty LIVE prose");
}
const azToken = /(?<![A-Za-z0-9])\.az(?![A-Za-z0-9])/i;
assert(!azToken.test(llmsText) && !azName.test(llmsText), "llms emits .az");
assert(!azToken.test(openapiText) && !azName.test(openapiText), "openapi emits .az");
assert(!azToken.test(html) && !azName.test(html), "index emits .az");
const bridgeJson = await (await call("/bridge.json")).json();
const v1Bridge = await (await call("/v1/bridge")).json();
for (const [label, body] of [["bridge", brBody], ["bridge.json", bridgeJson], ["v1/bridge", v1Bridge], ["cite.json", citeBody], ["hub rows", azDomainRows()]]) {
  const packed = JSON.stringify(body);
  assert(!azToken.test(packed) && !azName.test(packed), label + " public door emits .az");
  assert(!packed.includes("hash_linked"), label + " hash_linked");
}
const readme = readFileSync(new URL("./README.md", import.meta.url), "utf8");
const cap7Row = readme.split("\n").find((line) => line.startsWith("| `GET /v1/cap7`"));
assert(cap7Row && cap7Row.includes("honesty LIVE"), "published cap7 row stays");
const readmeCorrection = readme.split("Correction 2026-12-17:").pop();
assert(readmeCorrection.includes("names-plane") && readmeCorrection.includes("not a LIVE stamp"), "readme correction names-plane");

const pingRes = await call("/v1/shuffle/ping", {
  method: "POST",
  headers: { "content-type": "application/json" },
  body: JSON.stringify({ node_id: "node-01", round_id: "worker-round" }),
});
const pingBody = await pingRes.json();
assert(pingBody.code === "CAP7-LAND", "worker ping land " + pingBody.code);

const slot = await call("/cap7/azcloak");
assert(slot.status === 200, "factory cite live");
const slotBody = await slot.json();
assert(slotBody.internet_reachable === false && slotBody.resolves_to_hub === false && slotBody.factory_honesty !== "LIVE", "cloak factory does not resolve or stamp LIVE");
assert(slotBody.public_icann === false && !String(slotBody.mesh_name).includes(".az"), "cloak factory is not icann and has no .az suffix");
const livePair = await call("/cap7/azgrid");
assert(livePair.status === 200, "azgrid factory live");

const azg = await call("/v1/az-generator");
assert(azg.status === 403, "azg not callable");
const azgBody = await azg.json();
assert(azgBody.code === "AZG-NOT-CALLABLE", "azg code");

const enableGet = await call("/v1/mesh/enable");
const enableBody = await enableGet.json();
assert(enableBody.code === "MESH-GET-NO-ENABLE", "get never enables " + enableBody.code);

const assign = await call("/v1/assign", { method: "POST", headers: { "content-type": "application/json" }, body: "{}" });
assert(assign.status === 200, "assign");
const assignBody = await assign.json();
assert(assignBody.receipt && assignBody.node_id, "assign receipt");

const updRes = await call("/v1/shuffle/update", {
  method: "POST",
  headers: { "content-type": "application/json" },
  body: JSON.stringify({ node_id: "node-01", prev: "p", lockset: "l" }),
});
const updBody = await updRes.json();
assert(updRes.status === 200 && updBody.code === "CAP7-UPDATE", "worker update " + updBody.code);
assert(updBody.internet_reachable === false, "worker update not internet");
assert(updBody.resolves_to_hub === false && updBody.hosted_update !== "LIVE", "worker update does not resolve or stamp LIVE");
const getUpd = await call("/v1/shuffle/update");
const getUpdBody = await getUpd.json();
assert(getUpd.status === 403 && getUpdBody.code === "MESH-GET-NO-ENABLE", "GET update refuses");

assert(landIndex("f".repeat(64)) === Number(BigInt("0x" + "f".repeat(16)) % 7n), "bigint land");
assert(landIndex("f".repeat(64)) === 1, "land f*64 is 1");

const getPlant = await call("/v1/shuffle/ping?prev=p&lockset=l&node_id=node-01");
const getPlantBody = await getPlant.json();
assert(getPlant.status === 403 && getPlantBody.code === "MESH-GET-NO-ENABLE", "GET ping prev+lockset plants not");

const getCapUpd = await call("/cap7/azgrid/update");
const getCapUpdBody = await getCapUpd.json();
assert(getCapUpd.status === 403 && getCapUpdBody.code === "MESH-GET-NO-ENABLE", "GET cap7 update refuses");

const burst = applyGridShift({ cloak_burst: true, names: ["evil.az", "takeover.az"] });
assert(burst.ok === false && burst.code === "MGS-NO-HOSTED-PLANT", "hosted cloak burst refuses " + burst.code);

const stamped = attachQnsCd({ ok: true, node_gate: true, auto_heal: true, anonymity_network: true, enabled: true });
assert(stamped.node_gate === false, "overlay node_gate");
assert(stamped.auto_heal === false, "overlay auto_heal");
assert(stamped.anonymity_network === false, "overlay anonymity");
assert(stamped.this_worker_is_node_gate === false, "overlay this worker");
assert(stamped.enabled === true, "enabled status preserved");
assert(stamped.channel_plane_is_vpn === false, "overlay not vpn");
assert(stamped.second_door === false, "overlay no second door");
assert(stamped.open_proxy === false, "overlay no open proxy");
assert(stamped.hosted_endpoints === "names-plane" && stamped.hosted_update === "names-plane" && stamped.hosted_mcp === "names-plane", "overlay hosted fields names-plane");
assert(stamped.factory_honesty === "names-plane" && stamped.factory_honesty !== "LIVE", "overlay factory names-plane");
assert(stamped.factory_honesty_plane === "names-plane", "factory live is names plane");
assert(stamped.cap7_hosted_endpoints === "names-plane" && stamped.public_icann === false && stamped.icann_dns_publish === false, "hosted endpoints names-plane is not icann");
assert(stamped.mesh_node_live === true && stamped.alt_internet === true && stamped.packet_path === true, "qnm flags on");
assert(stamped.alt_internet_live === true && stamped.packet_path_live === true, "qnm live flags");
assert(stamped.cap7_public_icann === false && stamped.cap7_public_egress === false && stamped.packet_forwarding === false, "cap7 icann egress stay false");
assert(stamped.worker_hardware === false && stamped.mock_live === false, "no mock radio");
assert(stamped.anchored_by_live_nodes === true, "overlay live-node anchor");
assert(stamped.internet_reaches === "hub-websites", "overlay internet hub websites");
assert(stamped.aznet_payload_host === false, "overlay no aznet payload host");

const applyShift = applyGridShift({ name: "foo.az" });
assert(applyShift.ok === false && applyShift.code === "MGS-NO-HOSTED-APPLY", "hosted grid-shift apply refuses " + applyShift.code);

assert(updBody.hosted_update !== "LIVE" && updBody.resolves_to_hub === false, "update hosted is not a LIVE stamp");
assert(updBody.channel_plane_is_vpn === false, "update not vpn");
assert(updBody.second_door === false, "update no second door");
assert(landA.public_shuffle_land_exec !== "LIVE", "land exec is not a LIVE stamp");
assert(bridge.honesty.hosted_update === "names-plane" && bridge.honesty.hosted_mcp === "names-plane" && bridge.hosted_mcp !== "LIVE", "bridge hosted fields names-plane");
assert(azDomainRows().every((row) => row.no_rewrite_after_hub_down === true && !Object.keys(row).some((key) => key.startsWith("immut") || key === "hash_linked")), "hub no_rewrite stays true");
assert(cap7ShuffleDict().public_index_suffix === ".aziel" && hostedBridgeDoors().public_index_suffix === ".aziel" && SEMANTIC_BRIDGE.public_index_suffix === ".aziel", "public index suffix");
assert(hostedBridgeDoors().honesty.cap7_hosted_endpoints === "names-plane", "cap7 hosted endpoints names-plane");
assert(bridge.channel_plane_is_vpn === false, "bridge not vpn");

const vpnLie = await ping({ node_id: "node-01", round_id: "r1", channel_plane_is_vpn: true });
assert(vpnLie.code === "CAP7-NO-VPN-LIE", "vpn lie refuse " + vpnLie.code);

const slotHonesty = await call("/cap7/azcloak");
const slotHonestyBody = await slotHonesty.json();
assert(slotHonestyBody.internet_reachable === false, "slot not internet");
assert(slotHonestyBody.hub_duplication === true, "azcloak real duplication");
assert(slotHonestyBody.radio_phy === false, "slot radio");

const CAP7_STUBS = ["vpn-hop", "hop", "tunnel", "mesh"];
function assertCap7Stubs(list, label) {
  assert(Array.isArray(list) && JSON.stringify(list) === JSON.stringify(CAP7_STUBS), label + " " + JSON.stringify(list));
}

const healthHonesty = await call("/v1/health");
const healthHonestyBody = await healthHonesty.json();
assert(healthHonestyBody.channel_plane_is_vpn === false, "health not vpn");
assert(healthHonestyBody.second_door === false, "health no second door");
assert(healthHonestyBody.hash_receipt && healthHonestyBody.hash_receipt.second_receipt_door === false, "health hash continuity");
assert(healthHonestyBody.public_icann_registrar === false && healthHonestyBody.azvpn === false, "health not icann or azvpn");
assert(healthHonestyBody.planned && healthHonestyBody.planned.live === true && healthHonestyBody.planned.executable === true, "control plane live");
assert(healthHonestyBody.planned.softwares_catalog_live === true, "softwares companion cleared");
assert(healthHonestyBody.planned.softwares_desk_frozen === true && healthHonestyBody.planned.softwares_count === 42, "desk frozen count 42");
assert(String(healthHonestyBody.planned.softwares_note || "").startsWith("CLEARED:"), "health note cleared");
const waitingOnClear = "until AZBot " + "CLEAR";
const deferredCompanion = "stay on the runtime companion " + "until";
assert(!String(healthHonestyBody.planned.softwares_note || "").includes(waitingOnClear), "health note not waiting");
assert(!String(healthHonestyBody.planned.softwares_note || "").includes(deferredCompanion), "health note not deferred");
assertCap7Stubs(healthHonestyBody.planned.fraggate_stubs, "health stubs");
assert(healthHonestyBody.planned.geo_target.live === true, "geo slot live");
assert(healthHonestyBody.planned.session_stick.live === true, "session slot live");
assert(healthHonestyBody.planned.egress_rotate.live === true, "egress slot live");
assert(healthHonestyBody.planned.fraggate_stub_executable === false && healthHonestyBody.planned.fraggate_stub_code === "FG-STUB", "packet stubs stay FG-STUB");

const plannedRoute = await call("/v1/planned");
const plannedRouteBody = await plannedRoute.json();
assert(plannedRoute.status === 200 && plannedRouteBody.live === true, "planned route");
assert(plannedRouteBody.softwares_catalog_live === true, "planned route cites cleared companion");
assert(String(plannedRouteBody.softwares_note || "").includes("Softwares count stays 42"), "count stays 42");
assert(plannedRouteBody.public_icann === false && plannedRouteBody.azvpn_softwares === false && plannedRouteBody.hosted_vpn === false, "planned still not icann or azvpn");
assertCap7Stubs(plannedRouteBody.fraggate_stubs, "planned route stubs");
assert(plannedRouteBody.geo_target.live === true && plannedRouteBody.session_stick.live === true && plannedRouteBody.egress_rotate.live === true, "planned objects live");

const assignHonesty = await call("/v1/assign", { method: "POST", headers: { "content-type": "application/json" }, body: "{}" });
const assignHonestyBody = await assignHonesty.json();
assert(assignHonestyBody.hosted_kind === "session-assignment", "hosted assign kind");
assert(assignHonestyBody.channel_plane_is_vpn === false, "assign not vpn");
assert(assignHonestyBody.packet_forwarding === false, "assign no packets");

const badNode = await call("/v1/shuffle/ping", {
  method: "POST",
  headers: { "content-type": "application/json" },
  body: JSON.stringify({ node_id: "A".repeat(200), round_id: "r" }),
});
const badNodeBody = await badNode.json();
assert(badNodeBody.code === "CAP7-BAD-NODE-ID", "bad node id " + badNodeBody.code);

const locked = await call("/v1/sidenet");
assert(locked.status === 403, "old sidenet name refuses");
const lockedBody = await locked.json();
assert(lockedBody.code === "AZN-NAME-LOCK", "name lock " + lockedBody.code);
assert(lockedBody.name === "AZnet" && lockedBody.sidenet === "AZnet", "sidenet equals AZnet");
assert(lockedBody.browser_name === "AZ Browser", "browser display name");
assert(lockedBody.public_icann === false && lockedBody.softwares_frozen === true, "lock not icann frozen");

const sidenet = await call("/v1/aznet");
assert(sidenet.status === 200, "aznet cite");
const sidenetBody = await sidenet.json();
assert(sidenetBody.code === "AZN-CAP7-CITE", "aznet code");
assert(sidenetBody.naming_lock === "sidenet=AZnet", "naming lock");
assert(sidenetBody.browser_name === "AZ Browser" && sidenetBody.pairs_with.join("|") === "AZnet|AZ Browser", "pair display names");
assert(sidenetBody.l0_public_path_changed === false, "l0 unchanged");
assert(sidenetBody.l0.hub_site_public_icann === true && sidenetBody.l0.internet_reaches === "hub-websites" && sidenetBody.l0.az_domains_public_icann === undefined, "l0 hub sites stay public");
function rejectAzDomainIcannKey(value, label) {
  if (!value || typeof value !== "object") return;
  for (const [key, item] of Object.entries(value)) {
    assert(!/^az_domains?_public_icann$/.test(key), label + " serves " + key);
    rejectAzDomainIcannKey(item, label);
  }
}
rejectAzDomainIcannKey(sidenetBody, "/v1/aznet");
function rejectAzDomainsReach(value, label) {
  if (!value || typeof value !== "object") return;
  if (value.internet_reaches === "az-domains") throw new Error(label + " serves internet_reaches az-domains");
  for (const item of Object.values(value)) rejectAzDomainsReach(item, label);
}
for (const path of ["/cite.json", "/bridge", "/bridge.json", "/v1/bridge", "/v1/shuffle", "/v1/cap7", "/v1/health", "/v1/doctor", "/v1/aznet", "/v1/planned", "/mcp", "/land", "/attest"]) {
  const res = await call(path);
  const text = await res.text();
  if (!text.startsWith("{") && !text.startsWith("[")) continue;
  rejectAzDomainsReach(JSON.parse(text), path);
}
assert(sidenetBody.public_icann === false, "aznet pair not icann");
assert(sidenetBody.callable === false, "generator not callable");
assert(sidenetBody.runs_aznet_engine === false, "does not run aznet engine");
assert(sidenetBody.softwares_frozen === true && sidenetBody.this_route_adds_software === false, "softwares frozen");
assert(sidenetBody.public_browser_gateways.length === 2, "two gateways");
assert(sidenetBody.public_browser_gateways[0] === "azgrid" && sidenetBody.public_browser_gateways[1] === "azbooth", "azgrid azbooth");
assert(sidenetBody.access.pair_verified_at_aznet === false, "no fake aznet verify");

const l0grid = await call("/cap7/azgrid");
assert(l0grid.status === 200, "l0 azgrid cite still live");
const l0cloak = await call("/cap7/azcloak");
assert(l0cloak.status === 200, "l0 azcloak cite still live");

const needPair = await call("/v1/aznet/access", {
  method: "POST",
  headers: { "content-type": "application/json" },
  body: JSON.stringify({ name: "azcloak", client: "aznet" }),
});
const needPairBody = await needPair.json();
assert(needPair.status === 403 && needPairBody.code === "AZN-NEED-PAIR", "need pair " + needPairBody.code);

const paired = await call("/v1/aznet/access", {
  method: "POST",
  headers: { "content-type": "application/json" },
  body: JSON.stringify({ name: "azcloak", client: "azbrowser", pair_token: "pair-token-1", flag: "azbrowser" }),
});
const pairedBody = await paired.json();
assert(paired.status === 200 && pairedBody.code === "AZN-PAIR-OK", "pair ok " + pairedBody.code);
assert(pairedBody.public_icann === false && pairedBody.pairing_is_tunnel === false, "pair not icann not tunnel");
assert(pairedBody.pair_verified_at_aznet === false && pairedBody.hosts_payloads === false, "pair not verified not payload");

const gateway = await call("/v1/aznet/access", {
  method: "POST",
  headers: { "content-type": "application/json" },
  body: JSON.stringify({ name: "azgrid", client: "browser" }),
});
const gatewayBody = await gateway.json();
assert(gateway.status === 200 && gatewayBody.code === "AZG-ACCESS-PUBLIC-GATEWAY", "gateway " + gatewayBody.code);
assert(gatewayBody.public_icann === false && gatewayBody.public_browser_gateway === true, "gateway not icann");

const browserCloak = await call("/v1/aznet/access", {
  method: "POST",
  headers: { "content-type": "application/json" },
  body: JSON.stringify({ name: "azcloak", client: "browser" }),
});
const browserCloakBody = await browserCloak.json();
assert(browserCloak.status === 403 && browserCloakBody.code === "AZG-PUBLIC-PAIR", "browser cloak " + browserCloakBody.code);

const icann = await call("/v1/aznet/access", {
  method: "POST",
  headers: { "content-type": "application/json" },
  body: JSON.stringify({ name: "azgrid", client: "aznet", public_icann: true, pair_token: "t", flag: "azbrowser" }),
});
const icannBody = await icann.json();
assert(icann.status === 403 && icannBody.code === "AZG-NOT-PUBLIC-REGISTRAR", "icann " + icannBody.code);
assert(icannBody.public_icann === false, "icann stamp stays false");

const hostedClaim = await call("/v1/aznet/claim", {
  method: "POST",
  headers: { "content-type": "application/json" },
  body: JSON.stringify({ name: "spare.az" }),
});
const hostedClaimBody = await hostedClaim.json();
assert(hostedClaim.status === 403 && hostedClaimBody.code === "AZG-NOT-CALLABLE", "hosted claim " + hostedClaimBody.code);

const hostedPlant = await call("/v1/aznet/plant", {
  method: "POST",
  headers: { "content-type": "application/json" },
  body: JSON.stringify({ name: "spare.az" }),
});
const hostedPlantBody = await hostedPlant.json();
assert(hostedPlant.status === 403 && hostedPlantBody.code === "MGS-NO-HOSTED-PLANT", "hosted plant " + hostedPlantBody.code);

const getPlantSidenet = await call("/v1/aznet/flag");
const getPlantSidenetBody = await getPlantSidenet.json();
assert(getPlantSidenet.status === 403 && getPlantSidenetBody.code === "MESH-GET-NO-ENABLE", "get flag " + getPlantSidenetBody.code);

const hostedRestore = await call("/v1/aznet/restore", {
  method: "POST",
  headers: { "content-type": "application/json" },
  body: "{}",
});
const hostedRestoreBody = await hostedRestore.json();
assert(hostedRestore.status === 403 && hostedRestoreBody.code === "AZG-NOT-CALLABLE", "hosted restore " + hostedRestoreBody.code);

assert(landA.update_endpoint_varies_by_land === false, "land url does not vary");
assert(landA.land_label === landA.land.label, "land label cited");
assert(!Object.prototype.hasOwnProperty.call(landA.land, "miragegrid_vpn"), "no vpn key on land");
assert(!landA.land.shift_stack.includes("miragegrid-vpn"), "no vpn stack label");
assert(landA.land.shift_stack.includes("cap7-egress"), "cap7 egress slot");
assert(landA.land.cap7_egress && landA.land.cap7_egress.status === "live" && landA.land.cap7_egress.hosted === true && landA.land.cap7_egress.live === true, "cap7 egress live");
assert(landA.land.cap7_egress.packet_forwarding === false && landA.land.cap7_egress.ip_exit === false, "cap7 egress not ip");
assert(landA.land.planned_egress.former_label === "planned-egress", "former planned label");
assert(landA.land.resolves_to_hub === false, "land record does not resolve");
assert(landA.land.resolves_to_hub_means === "mesh-naming-factory-not-icann-dns", "resolve means");
assert(landA.land.factory_honesty !== "LIVE" && !JSON.stringify(landA.land).includes("\"LIVE\""), "land record has no LIVE stamp");

const egress = await call("/v1/egress");
assert(egress.status === 200, "egress cite");
const egressBody = await egress.json();
assert(egressBody.code === "MG-EGRESS-CITE", "egress code " + egressBody.code);
assert(egressBody.residential === false && egressBody.egress_ip === null, "no residential pool");
assert(egressBody.vpn_hosted_live === false && egressBody.azvpn_merged === false, "not azvpn");
assert(egressBody.softwares_catalog_live === true && String(egressBody.softwares_note || "").startsWith("CLEARED:"), "egress cites cleared companion");
assert(egressBody.planned && egressBody.planned.softwares_catalog_live === true, "egress planned cleared");
assert(egressBody.sticky_public_ip === false && egressBody.worker_live_ops.includes("session-stick"), "cite worker stick");
assertCap7Stubs(egressBody.fraggate_stub_ops, "egress stub ops");

const geo = await call("/v1/egress/geo", {
  method: "POST",
  headers: { "content-type": "application/json" },
  body: JSON.stringify({ country: "US", city: "Miami" }),
});
const geoBody = await geo.json();
assert(geo.status === 200 && geoBody.code === "MG-GEO-TARGET", "geo live " + geo.status + " " + geoBody.code);
assert(geoBody.ok === true && geoBody.receipt && geoBody.receipt.integrity === "PASS", "geo receipt");
assert(geoBody.region_label.country === "US" && geoBody.region_label.city === "Miami", "geo label");
assert(geoBody.geo_applied === true && geoBody.geo_means === "region-label", "geo metadata");
assert(geoBody.egress_ip === null && geoBody.ip_exit === false && geoBody.cf_geo_exit_pool === false, "geo not ip exit");
assert(geoBody.public_egress_ip === false && geoBody.sticky_public_ip === false, "geo no public ip");
assert(geoBody.public_icann === false && geoBody.packet_forwarding === false && geoBody.hosted_vpn === false, "geo not vpn");
assert(typeof geoBody.land_label === "string" && geoBody.node_id, "geo land and node");
const geoAgain = await call("/v1/geo-target", {
  method: "POST",
  headers: { "content-type": "application/json" },
  body: JSON.stringify({ country: "US", city: "Miami" }),
});
const geoAgainBody = await geoAgain.json();
assert(geoAgain.status === 200 && geoAgainBody.node_id === geoBody.node_id && geoAgainBody.land_label === geoBody.land_label, "geo stable");
assert(geoAgainBody.session_id !== geoBody.session_id, "geo receipt session is fresh");

const ipExit = await call("/v1/egress/geo", {
  method: "POST",
  headers: { "content-type": "application/json" },
  body: JSON.stringify({ country: "US", egress_ip: "203.0.113.8" }),
});
const ipExitBody = await ipExit.json();
assert(ipExit.status === 403 && ipExitBody.code === "MG-NO-IP-EXIT", "ip exit refuse " + ipExitBody.code);
assert(ipExitBody.public_ip_applied === false && ipExitBody.receipt == null, "ip exit minted nothing");

const stickyIp = await call("/v1/egress/sticky", {
  method: "POST",
  headers: { "content-type": "application/json" },
  body: JSON.stringify({ sticky_key: "booth-1", ttl_seconds: 600 }),
});
const stickyIpBody = await stickyIp.json();
assert(stickyIp.status === 200 && stickyIpBody.code === "MG-SESSION-STICK", "sticky path " + stickyIp.status + " " + stickyIpBody.code);
assert(stickyIpBody.sticky_public_ip === false && stickyIpBody.egress_ip === null && stickyIpBody.ip_exit === false, "sticky path not public ip");
assert(stickyIpBody.ttl_enforced === true && stickyIpBody.ttl_mechanism === "time-bucket-hash", "ttl bucket");
assert(stickyIpBody.land_stick === true && stickyIpBody.land_label, "sticky land");
assert(stickyIpBody.receipt && stickyIpBody.receipt.integrity === "PASS", "sticky path receipt");

const rotateIp = await call("/v1/egress/rotate", {
  method: "POST",
  headers: { "content-type": "application/json" },
  body: JSON.stringify({ rotate: true, residential: true }),
});
const rotateIpBody = await rotateIp.json();
assert(rotateIp.status === 403 && rotateIpBody.code === "MG-NO-IP-EXIT", "residential not a land rotate " + rotateIpBody.code);
assert(rotateIpBody.ip_rotated === false && rotateIpBody.receipt == null, "residential minted nothing");

const rotate = await call("/v1/egress/rotate", {
  method: "POST",
  headers: { "content-type": "application/json" },
  body: JSON.stringify({ from_label: "azgrid" }),
});
const rotateBody = await rotate.json();
assert(rotate.status === 200 && rotateBody.code === "MG-EGRESS-ROTATE", "rotate live " + rotate.status + " " + rotateBody.code);
assert(rotateBody.land_label === "azbooth" && rotateBody.previous_land === "azgrid", "roster next " + rotateBody.land_label);
assert(rotateBody.land_rotated === true && rotateBody.ip_rotated === false, "land rotated not ip");
assert(rotateBody.packet_forwarding === false && rotateBody.hosted_vpn === false && rotateBody.public_icann === false, "rotate not vpn");
assert(rotateBody.update_endpoint_varies_by_land === false, "update url stable");
assert(rotateBody.receipt && rotateBody.receipt.integrity === "PASS", "rotate receipt");
const rotateAlias = await call("/v1/egress-rotate", {
  method: "POST",
  headers: { "content-type": "application/json" },
  body: JSON.stringify({ from_label: "azstandby" }),
});
const rotateAliasBody = await rotateAlias.json();
assert(rotateAlias.status === 200 && rotateAliasBody.land_label === "azgrid", "roster wrap " + rotateAliasBody.land_label);

const painted = await call("/v1/assign", {
  method: "POST",
  headers: { "content-type": "application/json" },
  body: JSON.stringify({ endpoints: { "node-01": "203.0.113.8:443" } }),
});
const paintedBody = await painted.json();
assert(painted.status === 403 && paintedBody.code === "MG-NO-EGRESS-PAINT", "paint " + paintedBody.code);

const geoAssign = await call("/v1/assign", {
  method: "POST",
  headers: { "content-type": "application/json" },
  body: JSON.stringify({ country: "US" }),
});
const geoAssignBody = await geoAssign.json();
assert(geoAssign.status === 200 && geoAssignBody.geo_applied === true, "assign geo " + geoAssign.status);
assert(geoAssignBody.region_label.country === "US" && geoAssignBody.receipt, "assign geo receipt");
assert(geoAssignBody.ip_exit === false && geoAssignBody.egress_ip === null && geoAssignBody.cf_geo_exit_pool === false, "assign geo not exit");

const badHops = await call("/v1/assign", {
  method: "POST",
  headers: { "content-type": "application/json" },
  body: JSON.stringify({ hops: 99 }),
});
const badHopsBody = await badHops.json();
assert(badHops.status === 400 && badHopsBody.code === "MG-BAD-HOPS", "bad hops " + badHopsBody.code);

const badJson = await call("/v1/assign", {
  method: "POST",
  headers: { "content-type": "application/json" },
  body: "{",
});
const badJsonBody = await badJson.json();
assert(badJson.status === 400 && badJsonBody.code === "MG-BAD-JSON", "bad json " + badJsonBody.code);

const stickyA = await call("/v1/session/sticky", {
  method: "POST",
  headers: { "content-type": "application/json" },
  body: JSON.stringify({ sticky_key: "booth-1" }),
});
const stickyB = await call("/v1/session/sticky", {
  method: "POST",
  headers: { "content-type": "application/json" },
  body: JSON.stringify({ sticky_key: "booth-1" }),
});
const stickyABody = await stickyA.json();
const stickyBBody = await stickyB.json();
assert(stickyA.status === 200 && stickyABody.code === "MG-SESSION-STICK", "sticky mesh " + stickyA.status + " " + stickyABody.code);
assert(stickyABody.node_id === "node-21", "vector node " + stickyABody.node_id);
assert(stickyBBody.node_id === stickyABody.node_id && stickyBBody.land_label === stickyABody.land_label, "sticky stable");
assert(stickyABody.session_id !== stickyBBody.session_id, "receipt session is fresh");
assert(stickyABody.sticky_ip === false && stickyABody.sticky_public_ip === false && stickyABody.egress_ip === null, "sticky not ip");
assert(stickyABody.ttl_enforced === false && stickyABody.circuit_built === false && stickyABody.land_stick === true, "no ttl still land stick");
assert(stickyABody.receipt && stickyABody.receipt.mirage_node === 21, "sticky receipt");

const stickyGeo = await call("/v1/session/sticky", {
  method: "POST",
  headers: { "content-type": "application/json" },
  body: JSON.stringify({ sticky_key: "booth-1", country: "DE", ttl_seconds: 3600 }),
});
const stickyGeoBody = await stickyGeo.json();
assert(stickyGeo.status === 200 && stickyGeoBody.code === "MG-SESSION-STICK", "sticky geo " + stickyGeo.status);
assert(stickyGeoBody.region_label.country === "DE" && stickyGeoBody.geo_means === "region-label", "sticky region");
assert(stickyGeoBody.ip_exit === false && stickyGeoBody.cf_geo_exit_pool === false, "sticky geo not exit");
assert(stickyGeoBody.ttl_enforced === true && stickyGeoBody.land_label, "sticky ttl land");

const stickyTtl = await call("/v1/session-stick", {
  method: "POST",
  headers: { "content-type": "application/json" },
  body: JSON.stringify({ sticky_key: "booth-1", ttl_seconds: 3600 }),
});
const stickyTtlBody = await stickyTtl.json();
assert(stickyTtl.status === 200 && stickyTtlBody.ttl_enforced === true, "ttl " + stickyTtl.status);
assert(stickyTtlBody.node_id === stickyGeoBody.node_id && stickyTtlBody.land_label === stickyGeoBody.land_label, "same window same stick");
assert(stickyTtlBody.stick_id && stickyTtlBody.expires_at, "stick id and expiry");
assert(stickyTtlBody.durable_store === false, "ttl is not a kv store");

assert(assignHonestyBody.receipt_covers === "entry-node", "receipt covers entry");
assert(assignHonestyBody.endpoints_applied === false, "defaults not painted");
assert(assignHonestyBody.egress_ip === null, "assign has no egress ip");

const stubHop = hostedStubRefuse("vpn-hop");
assert(stubHop && stubHop.code === "MESH-STUB" && stubHop.ok === false, "vpn-hop stays stub");
assert(hostedStubRefuse("hop").code === "MESH-STUB", "hop stays stub");
assert(hostedStubRefuse("tunnel").code === "MESH-STUB", "tunnel stays stub");
assert(hostedStubRefuse("assign") == null, "assign not stubbed");
assert(hostedStubRefuse("geo-target") == null, "geo-target is not a packet stub");
assert(hostedStubRefuse("session-stick") == null, "session-stick is not a packet stub");
assert(hostedStubRefuse("egress-rotate") == null, "egress-rotate is not a packet stub");

const healthLive = await call("/v1/health");
const healthLiveBody = await healthLive.json();
assert(healthLiveBody.version === "0.3.0", "version " + healthLiveBody.version);
assert(healthLiveBody.planned.geo_target.live === true && healthLiveBody.planned.geo_target.hosted === true && healthLiveBody.planned.geo_target.executable === true, "geo live");
assert(healthLiveBody.planned.session_stick.live === true && healthLiveBody.planned.session_stick.executable === true, "stick live");
assert(healthLiveBody.planned.egress_rotate.live === true && healthLiveBody.planned.egress_rotate.executable === true, "rotate live");
assert(healthLiveBody.planned.live === true && healthLiveBody.planned.executable === true, "control plane live");
assert(healthLiveBody.planned.ip_exit === false && healthLiveBody.planned.sticky_public_ip === false && healthLiveBody.planned.cf_geo_exit_pool === false, "health no ip exit");
assert(healthLiveBody.planned.fraggate_stubs.join(",") === "vpn-hop,hop,tunnel,mesh", "stubs " + healthLiveBody.planned.fraggate_stubs);
assert(!healthLiveBody.planned.fraggate_stubs.includes("geo-target"), "geo not stub");
assert(healthLiveBody.cap7_control_plane.geo_target === true && healthLiveBody.cap7_control_plane.session_stick === true && healthLiveBody.cap7_control_plane.egress_rotate === true, "health trio");
assert(healthLiveBody.cap7_control_plane.live === true && healthLiveBody.cap7_control_plane.public_icann === false, "pre-existing control plane live");
assert(healthLiveBody.public_icann === false && healthLiveBody.packet_forwarding === false && healthLiveBody.azvpn === false, "health locks");
assert(healthLiveBody.cap7_live === true && healthLiveBody.cap7_factory_live === true && healthLiveBody.factory_honesty === "names-plane" && healthLiveBody.factory_honesty_live !== true, "health factory honesty names-plane");
assert(healthLiveBody.cap7_registrar_live === false && healthLiveBody.paid_registrar === false && healthLiveBody.public_icann === false, "health registrar icann stay false");
assert(healthLiveBody.cap7_names_only === true && healthLiveBody.cap7_names_are_not_icann === true && healthLiveBody.cap7_is_mesh_dns_factory === true, "health names only not icann");
assert(healthLiveBody.public_egress_ip === false && healthLiveBody.packet_forwarding === false, "health no public egress");
assert(healthLiveBody.tip === (BAKED_GIT_SHA || null) && healthLiveBody.git_sha === healthLiveBody.tip, "health tip matches bake");
assert(healthLiveBody.git_sha_source === (BAKED_GIT_SHA ? BAKED_GIT_SHA_SOURCE : "unset"), "health stamp source");
assert(healthLiveBody.version_id === null && healthLiveBody.version_id_source === "unset", "health version unset without metadata");
assert(healthLiveBody.version_id_note.includes("CF_VERSION_METADATA.id"), "version id note");
assert(!healthLiveBody.banner.includes("planned, not LIVE"), "banner no longer says planned");

const probeSha = "0123456789abcdef0123456789abcdef01234567";
const probeVersion = "11111111-2222-4333-8444-555555555555";
const healthStampedRes = await worker.fetch(
  new Request("https://miragegrid.vibelock.workers.dev/v1/health", { headers: { "user-agent": "Mozilla/5.0", accept: "application/json" } }),
  { ...env, GIT_SHA: probeSha, CF_VERSION_METADATA: { id: probeVersion, tag: "", timestamp: "2026-10-23T00:00:00.000Z" } },
);
const healthStamped = await healthStampedRes.json();
assert(healthStampedRes.status === 200 && healthStamped.tip === probeSha && healthStamped.git_sha === probeSha, "health tip from GIT_SHA");
assert(healthStamped.git_sha_source === "deploy_var" && healthStamped.git_sha_tracks_deployed_tip === true, "health deploy_var");
assert(healthStamped.version_id === probeVersion && healthStamped.version_id_source === "cf_version_metadata", "health version metadata");
assert(healthStamped.cap7_live === true && healthStamped.cap7_factory_live === true && healthStamped.factory_honesty === "names-plane" && healthStamped.factory_honesty_live !== true, "stamped health names-plane");
assert(healthStamped.public_icann === false && healthStamped.paid_registrar === false && healthStamped.cap7_registrar_live === false, "stamped health not icann registrar");
const bogus = await worker.fetch(
  new Request("https://miragegrid.vibelock.workers.dev/v1/health", { headers: { "user-agent": "Mozilla/5.0" } }),
  { ...env, GIT_SHA: "f49b6a7", CF_VERSION_METADATA: { id: "not-a-version" } },
);
const bogusBody = await bogus.json();
assert(bogusBody.tip === (BAKED_GIT_SHA || null) && bogusBody.version_id === null, "reject short sha and bad version id");
const ciStamp = resolveBuildStamp({ WORKERS_CI_COMMIT_SHA: probeSha, GITHUB_SHA: "aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa" });
assert(ciStamp.sha === probeSha && ciStamp.source === "workers_ci", "workers ci wins over github sha");
const varStamp = resolveBuildStamp({ GIT_SHA: probeSha, WORKERS_CI_COMMIT_SHA: "bbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbb" });
assert(varStamp.source === "deploy_var" && varStamp.sha === probeSha, "deploy var wins");
const emptyStamp = resolveBuildStamp({}, { fromGit: false, gitHead: probeSha });
assert(emptyStamp.sha === "" && emptyStamp.source === "unset", "no implicit git head");
const gitStamp = resolveBuildStamp({}, { fromGit: true, gitHead: probeSha });
assert(gitStamp.sha === probeSha && gitStamp.source === "git_head", "from-git opt in");
const banned = ["f49b6a7d0be810be26a1d21a5d3c99d41a95197e", "856a3e75-6c26-4e35-9839-c4f73ec0f551"];
for (const rel of ["src/index.js", "src/build-stamp.js", "scripts/write-build-stamp.mjs", "wrangler.jsonc", "deploy.sh"]) {
  const text = readFileSync(new URL(rel, import.meta.url), "utf8");
  for (const needle of banned) assert(!text.includes(needle), rel + " must not hardcode " + needle.slice(0, 12));
}

assert(html.includes("no residential IP pool") || html.includes("There is no residential IP pool"), "home egress honesty");
assert(html.includes("/v1/session/sticky"), "home sticky door");
assert(html.includes("not a sticky public IP") || html.includes("Not a sticky public IP") || html.includes("not a sticky public IP".toLowerCase()) || html.includes("sticky public IP"), "home denies sticky public ip");

const mcpCite = await call("/mcp");
assert(mcpCite.status === 200, "mcp cite http");
const mcpBody = await mcpCite.json();
assert(mcpBody.code === "MG-PUBLIC-MCP-CITE", "mcp code " + mcpBody.code);
assert(mcpBody.is_live_door === false && mcpBody.second_door === false, "mcp not exec door");
assert(mcpBody.cap7_entity === "TBD" && mcpBody.domain_purchase === "held", "mcp operator hold");
assert(mcpBody.register_policy === "free-only" && mcpBody.paid_registrar === false, "mcp free only");
assert(mcpBody.cap7_live === true && mcpBody.cap7_factory_live === true && mcpBody.factory_honesty_live !== true, "mcp factory honesty live flag off");
assert(mcpBody.factory_honesty === "names-plane" && mcpBody.factory_honesty_plane === "names-plane", "mcp factory honesty plane");
assert(mcpBody.cap7_names_only === true && mcpBody.cap7_names_are_not_icann === true && mcpBody.cap7_is_mesh_dns_factory === true, "mcp names are not icann");
assert(mcpBody.hosted_mcp === "cite" && mcpBody.hosted_mcp_live === false, "mcp cite not exec");
assert(mcpBody.public_icann === false && mcpBody.cap7_public_icann === false && mcpBody.cap7_registrar_live === false, "mcp not icann registrar");
assert(mcpBody.paid_registrar === false && mcpBody.icann_az_paid_registrar === false && mcpBody.public_icann_registrar === false, "mcp no paid registrar");
assert(mcpBody.cap7_public_egress === false && mcpBody.packet_forwarding === false && mcpBody.spend === "none", "mcp no egress or spend");
const mcpPost = await call("/mcp", { method: "POST", headers: { "content-type": "application/json" }, body: "{}" });
assert(mcpPost.status === 403, "mcp post refuse");
const mcpPostBody = await mcpPost.json();
assert(mcpPostBody.code === "MG-MCP-CITE-ONLY", "mcp post code");

const landPub = await call("/land?round_id=ship-round&node_id=node-01");
assert(landPub.status === 200, "land public");
const landPubBody = await landPub.json();
assert(landPubBody.code === "CAP7-LAND" && landPubBody.public_path === "/land", "land public path");
assert(landPubBody.cap7_live === true && landPubBody.cap7_factory_live === true && landPubBody.factory_honesty_live !== true, "land factory honesty live flag off");
assert(landPubBody.public_shuffle_land_exec === false && landPubBody.cap7_registrar_live === false, "land exec and registrar stay false");
assert(landPubBody.register_policy === "free-only" && landPubBody.paid_registrar === false, "land free only");
assert(landPubBody.factory_honesty === "names-plane" && landPubBody.factory_honesty_plane === "names-plane", "land factory honesty plane");
assert(landPubBody.land && landPubBody.land.resolves_to_hub === false && landPubBody.land.factory_honesty !== "LIVE", "land nested record does not resolve or stamp LIVE");
assert(landPubBody.land.factory_honesty_live !== true && !String(landPubBody.land.mesh_name).includes(".az"), "land nested record has no live or .az stamp");
assert(landPubBody.land.factory_honesty_plane === "names-plane" && landPubBody.land.cap7_names_only === true && landPubBody.land.cap7_names_are_not_icann === true, "land nested names plane");
assert(landPubBody.land.honesty_public === "cite", "land site public path stays cite");
assert(landPubBody.land.public_icann === false && landPubBody.land.icann_dns_publish === false && landPubBody.land.cap7_public_egress === false, "land site not icann");
assert(landPubBody.land.cap7_registrar_live === false && landPubBody.land.paid_registrar === false && landPubBody.land.packet_forwarding === false, "land site no registrar or packets");
assert(landPubBody.cap7_public_icann === false && landPubBody.public_egress_ip === false, "land cap7 icann egress stay false");
const landSites = await call("/land?node_id=node-01");
const landSitesBody = await landSites.json();
assert(Array.isArray(landSitesBody.sites) && landSitesBody.sites.length === 7, "land sites roster");
assert(landSitesBody.sites.every((row) => row.resolves_to_hub === false && row.factory_honesty !== "LIVE" && row.factory_honesty_live !== true && row.factory_honesty_plane === "names-plane" && !String(row.mesh_name).includes(".az")), "land sites do not resolve and do not stamp LIVE or .az");
assert(landSitesBody.sites.every((row) => row.cap7_live === true && row.cap7_factory_live === true && row.cap7_registrar_live === false), "land sites factory live registrar false");
assert(landSitesBody.sites.every((row) => row.honesty_public === "cite" && row.public_icann === false && row.cap7_public_icann === false && row.icann_dns_publish === false), "land sites cite path not icann");
assert(landSitesBody.cap7_live === true && landSitesBody.cap7_registrar_live === false && landSitesBody.cap7_names_are_not_icann === true, "land names-plane live not icann");
const meshPolicy = emptyMesh();
assert(meshPolicy.mesh_node_live === true && meshPolicy.alt_internet === true && meshPolicy.packet_path === true, "empty mesh policy on");
assert(meshPolicy.alt_internet_live === true && meshPolicy.packet_path_live === true && meshPolicy.mesh_node_live_status === "LIVE", "qnm live flags");
assert(meshPolicy.enabled === true && meshPolicy.default_off === false, "node mesh default on");
assert(meshPolicy.live_nodes === 0, "no invented live count");
assert(meshPolicy.cap7_public_icann === false && meshPolicy.public_egress_ip === false && meshPolicy.packet_forwarding === false, "cap7 icann egress stay false");
assert(meshPolicy.worker_hardware === false && meshPolicy.radio_phy === false && meshPolicy.mock_live === false, "no mock radio");
assert(meshPolicy.carrier_hw_absent === "QNM-RADIO-ABSENT", "carrier absent code");
const pointer = meshPointer();
assert(pointer.enabled_default === true && pointer.mesh_node_live === true && pointer.packet_path_live === true, "mesh pointer on");
const qnmStamp = attachQnsCd({ ok: true, enabled: true, alt_internet_live: false, packet_path_live: false, public_icann: true, live_nodes: 3 });
assert(qnmStamp.mesh_node_live === true && qnmStamp.alt_internet_live === true && qnmStamp.packet_path_live === true, "proxy stamp turns qnm flags on");
assert(qnmStamp.public_icann === false && qnmStamp.cap7_public_icann === false && qnmStamp.cap7_public_egress === false, "proxy stamp keeps cap7 names-only");
assert(qnmStamp.live_nodes === 3, "proxy stamp does not invent or wipe a real count");
assert(qnmStamp.packet_forwarding === false && qnmStamp.worker_hardware === false, "stamp is not public egress or fake hardware");
const landGetPlant = await call("/land?prev=p&lockset=l&node_id=node-01");
assert(landGetPlant.status === 403 && (await landGetPlant.json()).code === "MESH-GET-NO-ENABLE", "land get prev lockset refuses");

const attestGet = await call("/attest");
assert(attestGet.status === 200, "attest cite");
const attestGetBody = await attestGet.json();
assert(attestGetBody.code === "MG-ATTEST-CITE" && attestGetBody.attest.syntactic_only === true && attestGetBody.factory_honesty === "names-plane", "attest cite");
assert(attestGetBody.attest.chainlock_verify === "SLOT", "attest chainlock slot");
const attestBad = await call("/attest", { method: "POST", headers: { "content-type": "application/json" }, body: "{}" });
assert(attestBad.status === 400 && (await attestBad.json()).code === "MG-ATTEST-NEED-PROOF", "attest need proof");
const attestOk = await call("/attest", {
  method: "POST",
  headers: { "content-type": "application/json" },
  body: JSON.stringify({ prev: "p", lockset: "l", node_id: "node-01" }),
});
const attestOkBody = await attestOk.json();
assert(attestOk.status === 200 && attestOkBody.code === "MG-ATTEST-SYNTACTIC", "attest syntactic " + attestOkBody.code);
assert(attestOkBody.attest.fraggate_zkattest === "SLOT", "attest zk slot");

const SIGNAL = "search=yes, ai-input=yes, ai-train=yes";
assert(CONTENT_SIGNAL === SIGNAL, "content signal order");
assert(/^[0-9a-f]{32}$/.test(INDEXNOW_KEY), "indexnow key is 32 hex");
assert(PUBLIC_DOORS.length === 10, "ten public doors");
assert(new Set(PUBLIC_DOORS.map((row) => row.href)).size === 10, "distinct door urls");
const doorHrefs = PUBLIC_DOORS.map((row) => row.href);
for (const href of [
  "https://www.azieleliab.com/",
  "https://www.azielcorpuslibrary.net/",
  "https://godlock.uk/",
  "https://hedidntjump.com/",
  "https://furnaceisntfree.com/",
  "https://timetounsealthebook.net/",
  "https://whitestone.vibelock.workers.dev/",
  "https://aziel-runtime.vibelock.workers.dev/",
  "https://trades-runtime.vibelock.workers.dev/",
  "https://miragegrid.vibelock.workers.dev/",
]) {
  assert(doorHrefs.includes(href), "missing door " + href);
}
assert(PUBLIC_DOORS.some((row) => row.href.includes("glama.ai")) === false, "glama is a catalog, not a door");
assert(PUBLIC_DOORS[9].note.includes("public_icann: false"), "miragegrid door stays mesh-only");
assert(PUBLIC_DOORS[9].note.includes("Not an ICANN registrar"), "miragegrid door denies registrar");

function visibleHtml(html) {
  return html.replace(/<script[\s\S]*?<\/script>/gi, "");
}
function forbidPrivate(text, label) {
  assert(!text.includes("download-tracker"), label + " download-tracker");
  assert(!text.includes("thefurnaceisntfree.com"), label + " wrong furnace host");
  assert(!/lumen/i.test(text), label + " lumen");
  assert(!text.includes("ark-private"), label + " ark-private");
  assert(!text.includes("15:20"), label + " 15:20");
}

assert(html.includes("<title>MirageGrid — Cap-7 mesh-only DNS factory (not public DNS)</title>"), "scoped title");
assert(!html.includes("<th>Public</th>"), "factory table is not headed Public");
assert(html.includes("mesh-only, not ICANN"), "factory rows are mesh-only");
assert(!html.includes("Cap-7 LIVE shuffle"), "title is not an unqualified live shuffle");
assert(html.includes("not a public DNS publish"), "home denies public DNS publish");
assert(html.includes("deep-node") || html.includes("Deep-node") || html.includes("deep-node →"), "home names node gate path");
assert(html.includes("Ecosystem / Doors"), "home ecosystem link");
assert(html.includes('id="ecosystem-doors"'), "home doors footer");
const footer = html.split('id="ecosystem-doors"')[1] || "";
for (const href of doorHrefs) assert(footer.includes(href), "footer missing " + href);
forbidPrivate(footer, "footer");
assert(footer.includes("https://glama.ai/mcp/servers/AzielEliab/aziel-runtime"), "footer aziel glama");
assert(footer.includes("https://glama.ai/mcp/servers/AzielEliab/trades-runtime"), "footer trades glama");
assert(String(home.headers.get("Content-Signal")) === SIGNAL, "home content-signal");
const homeLd = JSON.parse(html.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/)[1]);
assert(homeLd.author["@id"] === "https://www.azieleliab.com/#aziel", "person @id");
assert(homeLd.author.url === "https://www.azieleliab.com/#aziel", "person url");
for (const alias of ["Aziel Eliab", "AzielEliab", "azieleliab", "Aziel Elroi Eliab", "The Revealer of the Sealed", "Elias Artista"]) {
  assert(homeLd.author.alternateName.includes(alias), "alias " + alias);
}
const homeVisible = visibleHtml(html);
assert(!homeVisible.includes("Elias Artista"), "alias not visible");
assert(!homeVisible.includes("The Revealer of the Sealed"), "revealer not visible");
assert(!homeVisible.includes("Aziel Elroi Eliab"), "elroi not visible");
assert(!homeVisible.includes("15:20"), "home no 15:20 chrome");

const doors = await call("/doors");
assert(doors.status === 200, "doors " + doors.status);
assert(String(doors.headers.get("content-type") || "").includes("text/html"), "doors html");
assert(String(doors.headers.get("Content-Signal")) === SIGNAL, "doors content-signal");
const doorsHtml = await doors.text();
assert(doorsHtml.includes("mesh-only"), "doors mesh-only");
assert(doorsHtml.includes("public_icann: false"), "doors public_icann false");
assert(doorsHtml.includes("not an ICANN registrar") || doorsHtml.includes("Not an ICANN registrar"), "doors not registrar");
assert(doorsHtml.includes("not a public DNS publish") || doorsHtml.includes("Not a public DNS publish"), "doors not public dns");
for (const href of doorHrefs) assert(doorsHtml.includes('href="' + href + '"'), "doors href " + href);
assert((doorsHtml.match(/<ol>[\s\S]*<\/ol>/)[0].match(/<li /g) || []).length === 10, "doors lists ten");
forbidPrivate(doorsHtml, "doors");
const doorsVisible = visibleHtml(doorsHtml);
assert(!doorsVisible.includes("Elias Artista"), "doors alias not visible");
assert(!doorsVisible.includes("15:20"), "doors no 15:20");

async function textOk(path, needle) {
  const res = await call(path);
  assert(res.status === 200, path + " " + res.status);
  assert(String(res.headers.get("Content-Signal")) === SIGNAL, path + " signal");
  const body = await res.text();
  if (needle) assert(body.includes(needle), path + " body");
  return body;
}
const llms = await textOk("/llms.txt", "public_icann: false");
assert(llms.includes("SEMANTIC-BRIDGE-1.0") || llms.startsWith("# MirageGrid"), "llms title");
assert(llms.includes("not a public DNS publish"), "llms not public dns");
assert(llms.includes("https://miragegrid.vibelock.workers.dev/llms.txt"), "llms canonical");
assert(llms.includes("https://furnaceisntfree.com/"), "llms furnace");
forbidPrivate(llms, "llms");
const ai = await textOk("/ai.txt", "public_icann:false");
assert(ai.includes("mesh_only:true"), "ai mesh only");
assert(ai.includes("not_public_dns_publish:true"), "ai not public dns");
assert(ai.includes("https://www.azieleliab.com/#aziel"), "ai person");
const aiWell = await textOk("/.well-known/ai.txt", "public_icann:false");
assert(aiWell === ai, "well-known ai matches /ai.txt");
forbidPrivate(ai, "ai");

const robots = await textOk("/robots.txt", "Growth-ON");
assert(robots.includes("User-agent: *"), "robots star");
assert(robots.includes("Allow: /"), "robots allow");
assert(!robots.includes("Disallow:"), "robots stays allow");
assert(robots.includes("Content-Signal: " + SIGNAL), "robots signal line");
assert(robots.includes("Sitemap: https://miragegrid.vibelock.workers.dev/sitemap.xml"), "robots sitemap");
for (const bot of ["GPTBot", "ClaudeBot", "PerplexityBot", "Google-Extended"]) {
  assert(robots.includes(bot), "robots " + bot);
}
forbidPrivate(robots, "robots");

const sitemap = await textOk("/sitemap.xml", "<lastmod>" + DISCOVERY_LASTMOD + "</lastmod>");
assert(String((await call("/sitemap.xml")).headers.get("content-type") || "").includes("xml") || sitemap.includes("<urlset"), "sitemap xml");
const locs = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
assert(locs.length === SITEMAP_PATHS.length, "sitemap count " + locs.length);
assert(locs.every((loc) => loc.startsWith("https://miragegrid.vibelock.workers.dev/")), "sitemap first-party");
for (const path of ["/llms.txt", "/ai.txt", "/.well-known/ai.txt", "/doors", "/robots.txt", "/bridge"]) {
  assert(locs.includes("https://miragegrid.vibelock.workers.dev" + path), "sitemap " + path);
}
assert((sitemap.match(/<lastmod>/g) || []).length === locs.length, "every url has lastmod");
forbidPrivate(sitemap, "sitemap");

const keyPath = "/" + INDEXNOW_KEY + ".txt";
const keyRes = await call(keyPath);
assert(keyRes.status === 200, "indexnow root");
assert(String(keyRes.headers.get("content-type") || "").startsWith("text/plain"), "indexnow type");
assert(String(keyRes.headers.get("Content-Signal")) === SIGNAL, "indexnow signal");
assert((await keyRes.text()) === INDEXNOW_KEY, "indexnow body");
const keyWell = await call("/.well-known/indexnow-key.txt");
assert(keyWell.status === 200, "indexnow well-known");
assert(String(keyWell.headers.get("content-type") || "").startsWith("text/plain"), "indexnow well-known type");
assert((await keyWell.text()) === INDEXNOW_KEY, "indexnow well-known body");

const skill = await call("/v1/skill");
assert(skill.status === 200, "skill");
assert(String(skill.headers.get("Content-Signal")) === SIGNAL, "skill signal");
const skillBody = await skill.text();
assert(skillBody.includes("public_icann false"), "skill scoped");
assert(skillBody.includes("/doors"), "skill doors");
assert(!skillBody.includes("15:20"), "skill no 15:20");

console.log("cap7 shuffle worker smoke ok land=" + pingBody.land.label);

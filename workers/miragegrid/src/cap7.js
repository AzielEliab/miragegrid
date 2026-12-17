/**
 * CAP7-SHUFFLE-1.0 — MirageGrid-only factory roster.
 * Cap-7 is a mesh naming factory. Site records do not stamp a .az suffix,
 * do not stamp LIVE, and do not claim resolves_to_hub.
 * It shifts with StaticLock + MirageGrid cloak + cap7-egress (land rotate, not packet egress).
 * Four hub design pairs, three decoys. Not a public ICANN registrar.
 * Separate from per-node .aziel slots. Not a hosted VPN. Not AZVPN.
 * Author: Aziel Eliab only.
 */

import { outlastHonesty, plannedAdaptation } from "../../download-tracker/src/mesh.js";

export const CAP7_SHUFFLE_SPEC = "CAP7-SHUFFLE-1.0";
export const SEMANTIC_BRIDGE_SPEC = "SEMANTIC-BRIDGE-1.0";
export const IDENTITY = "Aziel Eliab";
export const PERSON_ID = "https://www.azieleliab.com/#aziel";
export const APP_HOST = "https://miragegrid.vibelock.workers.dev";
export const DOWNLOAD_HOST = "https://miragegrid-download-tracker.vibelock.workers.dev";
export const RUNTIME = "https://aziel-runtime.vibelock.workers.dev";
export const CAP_7 = 7;
export const PUBLIC_HOST_PAIR = 2;
export const FIRST_FLAG = "www.survivalnetwork.az";

export const HUB_AE = "https://www.azieleliab.com/";
export const HUB_CORPUS = "https://www.azielcorpuslibrary.net/";
export const HUB_GODLOCK = "https://godlock.uk/";
export const HUB_HDJ = "https://hedidntjump.com/";

export const AZ_DOMAIN_DROP_INS = Object.freeze([
  { display_name: "AZ.AzielEliab.aziel", mirror_host: "azieleliab.com", canonical_hub: HUB_AE },
  { display_name: "AZ.AzielCorpusLibrary.aziel", mirror_host: "azielcorpuslibrary.net", canonical_hub: HUB_CORPUS },
  { display_name: "AZ.Godlock.aziel", mirror_host: "godlock.uk", canonical_hub: HUB_GODLOCK },
  { display_name: "AZ.HeDidntJump.aziel", mirror_host: "hedidntjump.com", canonical_hub: HUB_HDJ },
]);
export const REAL_HUB_DUPLICATIONS = Object.freeze(["azgrid", "azcloak", "azvault", "azshift"]);
export const FALSE_SITES = Object.freeze(["azbooth", "azflag", "azstandby"]);
export const SHIFT_STACK = Object.freeze(["staticlock", "miragegrid-cloak", "cap7-egress"]);

export function factorySeparation() {
  return {
    factory_shape: "4-hub-mirrors+3-decoys",
    hub_mirrors: 4,
    decoys: 3,
    public_icann_registrar: false,
    separate_from_per_node_aziel_slots: true,
    per_node_aziel_slots: {
      same_as_cap7_factory: false,
      public_icann: false,
      typed_on_icann_dns: false,
      registrar: false,
      note: "Per-node claim slots are not the seven Cap-7 factory names and are not a public ICANN registrar. The public index suffix is .aziel.",
    },
  };
}

/** Cap-7 land rotation. Former label planned-egress. Not packet egress. */
export function plannedEgressSlot() {
  return {
    name: "cap7-egress",
    former_label: "planned-egress",
    status: "live",
    live: true,
    hosted: true,
    executable: true,
    kind: "control-plane-land-rotate",
    packet_forwarding: false,
    packet_hop: false,
    hosted_vpn: false,
    azvpn: false,
    public_icann: false,
    typed_on_icann_dns: false,
    icann_publish: false,
    ip_exit: false,
    public_egress_ip: false,
    cf_geo_exit_pool: false,
    sticky_public_ip: false,
    note: "Rotate the update land among the seven Cap-7 sites. Not a public egress IP. Not AZVPN. Not ICANN.",
  };
}

export function azDomainRows() {
  return AZ_DOMAIN_DROP_INS.map((row) => ({
    display_name: row.display_name,
    mirror_host: row.mirror_host,
    canonical_hub: row.canonical_hub,
    internet_url: row.canonical_hub,
    hub_site_public_icann: true,
    hub_site_resolves_to_hub: true,
    display_name_resolves_via_dns: false,
    hub_site_internet_reachable: true,
    hub_site_honesty: "LIVE",
    shuffle_once: true,
    pool: 4,
    mirrors_while_up: true,
    stands_alone: true,
    no_rewrite_after_hub_down: true,
    anchored_by_live_nodes: true,
    domain_anchor: "live-nodes",
    softwares_tab: false,
    cap7: false,
    icann_registrar_purchase: false,
    cctld_purchase: false,
    author: IDENTITY,
  }));
}

export const CAP7_FACTORY_SITES = Object.freeze([
  {
    label: "azgrid",
    role: "factory-grid",
    design: "azieleliab software/runtime hub design DNA",
    canonical_hub: HUB_AE,
    design_of: HUB_AE,
    reach: "https-gateway",
    browser_reachable: true,
  },
  {
    label: "azbooth",
    role: "factory-booth",
    design: "azieleliab session-booth design DNA",
    canonical_hub: HUB_AE,
    design_of: HUB_AE,
    reach: "https-gateway",
    browser_reachable: true,
  },
  {
    label: "azcloak",
    role: "factory-cloak",
    design: "godlock cloak/dark design DNA",
    canonical_hub: HUB_GODLOCK,
    design_of: HUB_GODLOCK,
    reach: "aznet",
    browser_reachable: false,
  },
  {
    label: "azvault",
    role: "factory-vault",
    design: "corpus vault/shelf design DNA",
    canonical_hub: HUB_CORPUS,
    design_of: HUB_CORPUS,
    reach: "aznet",
    browser_reachable: false,
  },
  {
    label: "azshift",
    role: "factory-shift",
    design: "hedidntjump shift/standby design DNA",
    canonical_hub: HUB_HDJ,
    design_of: HUB_HDJ,
    reach: "aznet",
    browser_reachable: false,
  },
  {
    label: "azflag",
    role: "factory-flag",
    design: "corpus cite/flag design DNA",
    canonical_hub: HUB_CORPUS,
    design_of: HUB_CORPUS,
    reach: "aznet",
    browser_reachable: false,
  },
  {
    label: "azstandby",
    role: "factory-standby",
    design: "godlock standby/mask design DNA",
    canonical_hub: HUB_GODLOCK,
    design_of: HUB_GODLOCK,
    reach: "aznet",
    browser_reachable: false,
  },
]);

export const FACTORY_LABELS = Object.freeze(CAP7_FACTORY_SITES.map((s) => s.label));

export function personId() {
  return { "@id": PERSON_ID, name: IDENTITY };
}

export function appWorker() {
  return {
    url: APP_HOST,
    host: "miragegrid.vibelock.workers.dev",
    worker_name: "miragegrid",
    status: "live-app",
    http: 200,
    cite: true,
    role: "cap-7-shuffle-app",
    download_plane: DOWNLOAD_HOST,
    historical_cf_1042: "closed-by-creating-worker-miragegrid",
    note: "Named app Worker (Cap-7 mesh-only names plane / control plane; public_icann false; not an ICANN DNS publish and not a public DNS publish). Download-tracker stays the counted download plane. Historical CF 1042 (Worker missing / 10007) is closed by this Worker.",
    author: IDENTITY,
    identity: IDENTITY,
  };
}

export function downloadWorker() {
  return {
    url: DOWNLOAD_HOST,
    host: "miragegrid-download-tracker.vibelock.workers.dev",
    worker_name: "miragegrid-download-tracker",
    status: "live-download",
    cite: true,
    role: "counted-download",
    app_plane: APP_HOST,
    note: "Counted download plane. Isolated from the named app Worker.",
    author: IDENTITY,
    identity: IDENTITY,
  };
}

export function siteRecord(site) {
  const label = site.label;
  const real = REAL_HUB_DUPLICATIONS.includes(label);
  const falseSite = FALSE_SITES.includes(label);
  const path = "/cap7/" + label;
  return {
    label,
    mesh_name: label,
    role: site.role,
    design: site.design,
    canonical_hub: site.canonical_hub,
    design_of: site.design_of,
    design_pair_of: real ? site.canonical_hub : null,
    layer: "cap7-mesh-factory",
    generates: real ? "mesh-factory-design-pair" : "mesh-factory-decoy",
    hub_duplication: real,
    false_site: falseSite,
    decoy: falseSite,
    resolves_to_hub: false,
    resolves_to_hub_means: "mesh-naming-factory-not-icann-dns",
    public_browser_gateway: label === "azgrid" || label === "azbooth",
    name_may_change: true,
    public_icann: false,
    typed_on_icann_dns: false,
    internet_reachable: false,
    public_internet_door: false,
    icann: false,
    fifth_product: false,
    radio_phy: false,
    reach: "cap7-shift",
    honesty_public: "mesh-factory",
    factory_honesty: "names-plane",
    factory_honesty_plane: "names-plane",
    factory_honesty_means: "control-plane names coordination; not a public ICANN or DNS publish",
    cap7_names_only: true,
    cap7_hosted_endpoints: "names-plane",
    cap7_hosted_endpoints_plane: "names-plane",
    cap7_hosted_endpoints_means: "control-plane names coordination on this Worker; not a public ICANN or DNS publish",
    icann_dns_publish: false,
    cap7_public_icann: false,
    cap7_public_egress: false,
    browser_reachable: false,
    aznet: true,
    azbrowser: true,
    merge: false,
    worker_path: APP_HOST + path,
    aznet_endpoint: "aznet://cap7/" + label,
    update_path: APP_HOST + "/v1/shuffle/update",
    hosted_status: "names-plane",
    hosted_update: "names-plane",
    hosted_mcp: "names-plane",
    public_shuffle_land_exec: "names-plane",
    anchored_by_live_nodes: true,
    domain_anchor: "live-nodes",
    shift_stack: SHIFT_STACK.slice(),
    staticlock: true,
    miragegrid_cloak: true,
    cap7_egress: plannedEgressSlot(),
    planned_egress: plannedEgressSlot(),
    packet_forwarding: false,
    hosted_vpn: false,
    azvpn: false,
    public_icann_registrar: false,
    separate_from_per_node_aziel_slots: true,
    internet_door: null,
    internet_door_note: "not an internet door; this factory row does not carry a hub URL",
    is_live_door: false,
    aznet_payload_host: false,
    channel_plane_is_vpn: false,
    person: personId(),
    author: IDENTITY,
  };
}

export function cap7Roster() {
  return CAP7_FACTORY_SITES.map(siteRecord);
}

export function findSite(label) {
  const key = String(label || "").trim().toLowerCase();
  return CAP7_FACTORY_SITES.find((s) => s.label === key) || null;
}

export function cap7ShuffleDict() {
  return {
    law: "CAP-7 LIVE SHUFFLE",
    spec: CAP7_SHUFFLE_SPEC,
    author: IDENTITY,
    identity: IDENTITY,
    person: personId(),
    cap: CAP_7,
    public_host_pair: PUBLIC_HOST_PAIR,
    labels: FACTORY_LABELS.slice(),
    sites: cap7Roster(),
    real_hub_duplications: REAL_HUB_DUPLICATIONS.slice(),
    false_sites: FALSE_SITES.slice(),
    real_duplication_count: 4,
    false_site_count: 3,
    az_domains: azDomainRows(),
    internet_reaches: "hub-websites",
    typed_on_icann_dns: false,
    internet_reachable: false,
    name_may_change: true,
    fifth_product: false,
    radio_phy: false,
    hardcoded_host: false,
    update_is_proof: true,
    shift_stack: SHIFT_STACK.slice(),
    staticlock: true,
    miragegrid_cloak: true,
    cap7_egress: plannedEgressSlot(),
    planned_egress: plannedEgressSlot(),
    packet_forwarding: false,
    hosted_vpn: false,
    azvpn: false,
    ...factorySeparation(),
    planned: plannedAdaptation(),
    update_endpoint_varies_by_land: false,
    az_generator: {
      callable: false,
      lives: "deep-node",
      exit: "node-gate-front",
      radio_phy: false,
      typed_on_icann_dns: false,
    },
    access: { aznet: true, azbrowser: true, merge: false, naked_public_dns: false },
    app_worker: appWorker(),
    download_worker: downloadWorker(),
    first_flag: "www.survivalnetwork.aziel",
    public_index_suffix: ".aziel",
    invented_first_flag_https: false,
    canonical_hubs: [HUB_AE, HUB_CORPUS, HUB_GODLOCK, HUB_HDJ],
    named_mesh_designs: ["azcorpus", "azlibrary"],
    ...outlastHonesty(),
    factory_honesty: "names-plane",
    note: "Cap-7 is a mesh DNS factory: four hub mirrors and three decoys, separate from per-node .aziel slots. It shifts with StaticLock + MirageGrid cloak + cap7-egress (former label planned-egress). It is not a public ICANN registrar and not a hosted VPN. geo-target, session-stick, and egress-rotate are LIVE on the Cap-7 control plane: a region label, a sticky mesh node plus factory land for a TTL, and land rotation among the seven sites. They are not a public egress IP, not a Cloudflare geo-exit pool, and not packet forwarding. The update URL is this app Worker and does not vary by land label. Internet reaches AZ domains only, via hub HTTPS. Factory site records return resolves_to_hub false. They do not carry a LIVE stamp or a public DNS suffix. design_pair_of keeps the hub design relationship for the four design pairs. Names-plane cite honesty stays separate from those records. public_icann is false. That cite is not an ICANN or DNS publish. Live nodes anchor the factory and the AZ doors. FragGate stays THE door. vpn-hop, hop, tunnel, and mesh stay FG-STUB. Not AZVPN.",
  };
}

export function hostedBridgeDoors() {
  const law = cap7ShuffleDict();
  return {
    ok: true,
    code: "BRIDGE-CAP7-SHUFFLE",
    spec: SEMANTIC_BRIDGE_SPEC,
    shuffle_spec: CAP7_SHUFFLE_SPEC,
    author: IDENTITY,
    identity: IDENTITY,
    person: personId(),
    public_icann: false,
    typed_on_icann_dns: false,
    internet_reachable: false,
    internet_reaches: "hub-websites",
    name_may_change: true,
    fifth_product: false,
    radio_phy: false,
    hardcoded_host: false,
    app_worker: appWorker(),
    download_worker: downloadWorker(),
    runtime: RUNTIME,
    aznet: "aznet",
    azbrowser: "azbrowser",
    merge: false,
    cap7: law.sites,
    real_hub_duplications: REAL_HUB_DUPLICATIONS.slice(),
    false_sites: FALSE_SITES.slice(),
    real_duplication_count: 4,
    false_site_count: 3,
    az_domains: azDomainRows(),
    shift_stack: SHIFT_STACK.slice(),
    cap7_egress: plannedEgressSlot(),
    planned_egress: plannedEgressSlot(),
    ...factorySeparation(),
    planned: plannedAdaptation(),
    doors: {
      mcp: APP_HOST + "/mcp",
      land_public: APP_HOST + "/land",
      attest: APP_HOST + "/attest",
      bridge: APP_HOST + "/bridge",
      bridge_json: APP_HOST + "/bridge.json",
      v1_bridge: APP_HOST + "/v1/bridge",
      shuffle: APP_HOST + "/v1/shuffle",
      ping: APP_HOST + "/v1/shuffle/ping",
      land: APP_HOST + "/v1/shuffle/land",
      update: APP_HOST + "/v1/shuffle/update",
      cap7: APP_HOST + "/v1/cap7",
      fraggate_catalog_mcp: RUNTIME + "/mcp",
    },
    first_flag: "www.survivalnetwork.aziel",
    public_index_suffix: ".aziel",
    invented_first_flag_https: false,
    honesty: {
      app_worker: "LIVE",
      download_worker: "LIVE",
      factory: "names-plane",
      az_domains: "names-plane",
      hub_sites: "LIVE",
      cap7_icann_dns: false,
      hosted_endpoints: "names-plane",
      hosted_endpoints_plane: "names-plane",
      cap7_hosted_endpoints: "names-plane",
      cap7_hosted_endpoints_plane: "names-plane",
      cap7_hosted_endpoints_means: "control-plane names coordination on this Worker; not a public ICANN or DNS publish",
      factory_plane: "names-plane",
      icann_dns_publish: false,
      public_icann: false,
      hosted_update: "names-plane",
      hosted_mcp: "names-plane",
      public_shuffle_land_exec: "names-plane",
      anchored_by_live_nodes: true,
      channel_plane_is_vpn: false,
      hosted_vpn: false,
      packet_forwarding: false,
      azvpn: false,
      public_icann_registrar: false,
      second_door: false,
      geo_target: "live",
      session_stick: "live",
      egress_rotate: "live",
      ip_exit: false,
      sticky_public_ip: false,
      cf_geo_exit_pool: false,
      public_egress_ip: false,
    },
    ...outlastHonesty(),
    factory_honesty: "names-plane",
    az_generator: law.az_generator,
    note: law.note,
  };
}

export function publicGateway(label) {
  const site = findSite(label);
  if (!site) {
    return {
      ok: false,
      code: "BRIDGE-NO-PUBLIC-DNS",
      verdict: "refuse",
      yes: false,
      message: "unknown Cap-7 factory label; the mesh naming factory is not public ICANN DNS",
      public_icann: false,
      author: IDENTITY,
    };
  }
  const row = siteRecord(site);
  return {
    ok: true,
    code: "CAP7-FACTORY-CITE",
    verdict: "yes",
    yes: true,
    message: "Cap-7 factory site on the names plane (design pair or decoy). resolves_to_hub is false. public_icann is false. Not an ICANN DNS publish. Internet reaches AZ domains via hub HTTPS.",
    ...row,
    spec: CAP7_SHUFFLE_SPEC,
    az_domains: azDomainRows(),
  };
}

export function aznetCite(label) {
  const site = findSite(label);
  if (!site) {
    return {
      ok: false,
      code: "CAP7-UNKNOWN",
      verdict: "refuse",
      yes: false,
      message: "unknown Cap-7 factory label",
      public_icann: false,
      author: IDENTITY,
    };
  }
  const row = siteRecord(site);
  return {
    ok: true,
    code: "CAP7-FACTORY-CITE",
    verdict: "yes",
    yes: true,
    message: "Cap-7 factory cite on the AZnet plane. resolves_to_hub is false. Not typed on ICANN DNS. Internet reaches AZ domains via hub HTTPS.",
    ...row,
    factory_honesty_plane: "names-plane",
    factory_honesty_means: "control-plane names coordination; not a public ICANN or DNS publish",
    cap7_names_only: true,
    cap7_public_icann: false,
    icann_dns_publish: false,
    public_https: false,
    aznet_plane: true,
    hosted_endpoints: "names-plane",
    aznet_payload_host: false,
    is_live_door: false,
    internet_reachable: false,
    typed_on_icann_dns: false,
    spec: CAP7_SHUFFLE_SPEC,
  };
}

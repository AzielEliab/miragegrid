# CAP-7 LIVE SHUFFLE (CAP7-SHUFFLE-1.0)

**Author:** Aziel Eliab only  
**Status:** Locked design law  
**Softwares-tab:** no — Cap-7 shuffle is a MirageGrid subsystem / law, not a
separate product  
**Cites:** AZ-GENERATOR-1.0 · MIRAGE-GRID-SHIFT-1.0 · SEMANTIC-BRIDGE-1.0 ·
AIRGAP-1.0 · REDLINE-1.0 · NO-LIE · NO-REWRITE · NO-FAN-1.0

This paper locks the **named app Worker** and the **ping → land → update**
shuffle. It does not invent a Softwares-tab product beyond MirageGrid.
Cap-7 is not publicly typed on ICANN DNS. Internet reaches **AZ domains
only**, through the four hub websites.

Correction 2026-12-17: "AZ domains" in the sentence above means the four hub websites. Public index names use `.aziel`. `.az` is mesh-only inside Cap-7 and never resolves via ICANN DNS.

## Two hosted Workers (honest)

| Worker name | Host | Plane | Honesty |
| --- | --- | --- | --- |
| `miragegrid` | `https://miragegrid.vibelock.workers.dev` | App / Cap-7 shuffle / FragGate doors | **LIVE** after this deploy |
| `miragegrid-download-tracker` | `https://miragegrid-download-tracker.vibelock.workers.dev` | Counted download | **LIVE** |

Historical Cloudflare **1042** (Worker `miragegrid` missing, account
error 10007) is **closed by creating Worker `miragegrid`**. Do not keep
citing the named host as dead once this Worker exists. Do not pretend
the download-tracker *is* the app Worker.

## Cap-7 sites (mesh naming factory)

Exactly **7** factory sites. Cap-7 is a mesh naming factory, not ICANN.
A factory site record does **not** stamp a public `.az` suffix and does
**not** claim `resolves_to_hub`. The roster **shifts** with **StaticLock** +
**MirageGrid cloak** + **cap7-egress**. cap7-egress rotates a factory land.
It is not a hosted packet VPN and not AZVPN.

**Exactly 4** are hub design pairs (one per hub). **Exactly 3**
are decoys. Those seven names are separate from per-node `.aziel` slots.

A factory site record does not carry a `LIVE` stamp. Names-plane
control-plane cite stays a separate honesty layer and is not a public
DNS publish. Live nodes anchor the factory. Cap-7 names are **not**
publicly typed on ICANN DNS and are **not** the public internet door.

| Label | Design relationship | Kind |
| --- | --- | --- |
| `azgrid` | https://www.azieleliab.com/ | hub design pair |
| `azcloak` | https://godlock.uk/ | hub design pair |
| `azvault` | https://www.azielcorpuslibrary.net/ | hub design pair |
| `azshift` | https://hedidntjump.com/ | hub design pair |
| `azbooth` | cloak shape of azieleliab | **false site** (decoy) |
| `azflag` | cloak shape of corpus | **false site** (decoy) |
| `azstandby` | cloak shape of godlock | **false site** (decoy) |

Stamps on every factory site:

- `resolves_to_hub: false`
- `public_icann: false`
- `mesh_name`: the factory label, with no `.az` suffix
- `design_pair_of`: the hub URL for the four design pairs; null for decoys
- `factory_honesty: names-plane` (not a `LIVE` stamp)
- `hosted_update` / `hosted_mcp` / `public_shuffle_land_exec`: `names-plane` (not `LIVE`)
- `typed_on_icann_dns: false`
- `internet_reachable: false`
- `packet_forwarding: false`
- `anchored_by_live_nodes: true`
- `shift_stack`: `staticlock`, `miragegrid-cloak`, `cap7-egress`
- `cap7_egress`: control-plane land rotate (`packet_forwarding: false`)
- `public_icann_registrar: false`
- `separate_from_per_node_aziel_slots: true`
- `radio_phy: false`
- AZ Generator exit: **FRONT Node Gate only** (`callable: false`)
- Real four: `hub_duplication: true`, `design_pair_of` set, `resolves_to_hub: false`
- Decoy three: `false_site: true`, `design_pair_of: null`, `resolves_to_hub: false`

## AZ domains (the public internet doors)

Correction 2026-12-17: this heading's "AZ domains" means the four hub websites. `.az` is mesh-only and is not the public index. Public index names use `.aziel`.

Internet reaches these names **only**, via the hub HTTPS links.
They are not Cap-7. Shuffle **once** to 1 of 4. Mirror the hub while
it is up. Stand alone without that site. No rewrite key is issued
after the hub goes down. The row key is `no_rewrite_after_hub_down`.
No hash is stored on the row. Anchored by live nodes. Not a Softwares-tab product.
Not an ICANN registrar purchase of a ccTLD.

| Display name | Hub HTTPS |
| --- | --- |
| `AZ.AzielEliab.aziel` | https://www.azieleliab.com/ |
| `AZ.AzielCorpusLibrary.aziel` | https://www.azielcorpuslibrary.net/ |
| `AZ.Godlock.aziel` | https://godlock.uk/ |
| `AZ.HeDidntJump.aziel` | https://hedidntjump.com/ |

The `.aziel` names are public index labels. They do not resolve via DNS.
`.az` is Cap-7 mesh-only and never resolves via ICANN DNS. Public ICANN
reach is the four hub websites, with `hub_site_public_icann: true` on
azieleliab.com, azielcorpuslibrary.net, godlock.uk, and hedidntjump.com.
These hub rows are not Cap-7 factory records. A factory record does not
inherit `public_icann` or `resolves_to_hub`.

Correction 2026-12-17: the display names above are `.aziel` index labels.
`.az` stays mesh-only inside Cap-7. Unscoped `public_icann: true`,
`resolves_to_hub: true`, and `honesty: LIVE` are not properties of those labels.

`azcorpus` + `azlibrary` remain **named mesh-site designs** inside
azielcorpuslibrary.net (SEMANTIC-BRIDGE-1.0). They are not the Cap-7
factory site names.

## Update shuffle (no hard-coded host)

All nodes **ping MirageGrid** (the app Worker) until they **land on
one Cap-7 site in the shuffle**. That land is the **update endpoint
for that round**.

- No single hard-coded Cap-7 host.
- Land is `SHA-256(seed) mod 7` over the locked 7-label roster.
- **Update is proof, not a timer** (STW-1.0). An update-round seed is
  `prev|lockset`. A coordination-round seed is an explicit `round_id`.
- Ping without a seed stays `phase: ping`, `continue: true` — do not
  invent a land.
- Same seed → same land for every node. GET never plants a claim.
- The update **URL** is always this app Worker (`POST /v1/shuffle/update`). `update_endpoint_varies_by_land` is **false**. The land **label** is which factory name the round cites. Do not describe that label as a distinct public host.

## AZnet survival surface

Cap-7 is the duplication/shift/cloak layer. AZnet and AZ Browser stay
**separate Softwares** (pairing only; never merge). The hosted HTTP
channel is not a packet VPN and not AZVPN. The third shift-stack name
is `cap7-egress` (former label `planned-egress`).

## Cap-7 control plane (LIVE)

These ops execute on the factory. They are not ICANN publish and not a packet hop. `ip_exit` stays false. There is no Cloudflare geo-exit pool and no sticky public IP.

| Name | Meaning | Honesty |
| --- | --- | --- |
| `geo-target` | Optional region label on assign or shuffle land | metadata only; `ip_exit: false`. `POST /v1/egress/geo` returns `MG-GEO-TARGET`. |
| `session-stick` | Bind a session to the same node id and Cap-7 site for a TTL | `live: true`. TTL is a time-bucket hash. `sticky_public_ip: false`. |
| `egress-rotate` | Rotate the hosted update land among the Cap-7 roster | not ICANN DNS; not a packet hop. `POST /v1/egress/rotate` returns `MG-EGRESS-ROTATE`. |

`POST /v1/session/sticky` binds `sticky_key` to a mesh node (`SHA-256` of the key, `node-21` for `booth-1` when no TTL) and a Cap-7 land. A public address refuses `MG-NO-IP-EXIT`. See [MG-EGRESS-1.0.md](MG-EGRESS-1.0.md).

FragGate ops `vpn-hop`, `hop`, `tunnel`, `mesh`, `geo-target`, `session-stick`,
and `egress-rotate` stay non-executable (runtime `FG-STUB`). The FragGate
`mesh` op is not QNM suite `mesh_*` and it is not `GET /v1/mesh` status.
Cap-7 is not an ICANN registrar. AZVPN is not MirageGrid.

Worker `/cap7/{label}` cites the factory site. The cite does not stamp
`LIVE` or a `.az` suffix on that record, and `resolves_to_hub` stays
false. It does not publish that name on ICANN DNS.

## Bridge cite (aziel-runtime LIVE doors)

Runtime cites the app Worker:

- `GET /mcp` — public cite map (not a second FragGate `/mcp`). Cap-7 entity TBD; no domain purchase/register.
- `GET /land` · `POST /land` — shuffle land cite (alias of `/v1/shuffle/land`).
- `GET /attest` · `POST /attest` — syntactic update proof cite; cryptographic attest SLOT.
- `GET /bridge` (also `/bridge.json`, `/v1/bridge`)
- `GET /v1/shuffle` · `POST /v1/shuffle/ping` · `GET /v1/shuffle/land`
- `GET /v1/cap7`

FragGate LIVE_OPS stay `health`, `assign`, `verify-receipt`, `bridge`,
`nodes`, `doctor`, `skill`. Hosted vpn/hop/tunnel/mesh stay stub.

## Refuse

- Claiming Cap-7 is publicly typed on ICANN DNS (`CAP7-NOT-ICANN-DNS`)
- Claiming an ICANN registrar purchase of a ccTLD (`AZG-NOT-PUBLIC-REGISTRAR`)
- Hard-coding one Cap-7 host as the only update door
- Inventing `www.survivalnetwork.az` as live HTTPS
- Calling AZ Generator from the Worker
- GET enable / GET radio-on / GET claim plant / GET `prev`+`lockset` update plant
- Hosted cloak-burst name plant (`MGS-NO-HOSTED-PLANT`)
- Invented radio PHY
- Merging AZnet / AZ Browser / AZVPN / MirageGrid into one product
- Claiming a public egress IP, a sticky public address, or a Cloudflare geo-exit pool (`MG-NO-IP-EXIT`) ([MG-EGRESS-1.0.md](MG-EGRESS-1.0.md))
- SLOT hedges on the names-plane cite
- A Cap-7 factory record that resolves to a hub, carries a LIVE stamp, or uses a `.az` suffix
- Citing the named Worker as CF 1042 dead after this deploy

The public internet path is the four hub websites. `.aziel` index labels
do not resolve via DNS. `.az` is Cap-7 mesh-only and never resolves via
ICANN DNS. That path is not a refuse.

Correction 2026-12-17: an AZ-domain door is not `resolves_to_hub: true`
plus `public_icann: true`. Those flags belong to the hub websites only.

Identity: **Aziel Eliab** only.

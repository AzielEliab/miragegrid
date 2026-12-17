# miragegrid app Worker

Named Cloudflare Worker **`miragegrid`**. Host
`https://miragegrid.vibelock.workers.dev`.

This is the **Cap-7 mesh-only** app door (names plane / control plane; `public_icann: false`; not an ICANN DNS publish and not a public DNS publish). It is **not** the
download-tracker. Counted downloads stay on
`miragegrid-download-tracker`.

Historical CF **1042** (Worker name missing / account 10007) is closed
by deploying Worker **name=`miragegrid`**. Not the download-tracker.

```bash
cd workers/miragegrid
npm run deploy
# package.json deploy (CI assert): wrangler deploy --name miragegrid --config wrangler.jsonc
# stamped operator path: bash deploy.sh
```

`wrangler.jsonc` `name` is **`miragegrid`** on account
`ac575a9b822bea2bed97d0ab73aed238` (`workers_dev = true` →
`https://miragegrid.vibelock.workers.dev`). After deploy:

```bash
curl -sS -A 'Mozilla/5.0' https://miragegrid.vibelock.workers.dev/v1/health
# expect worker_name=miragegrid  — CF 1042 is gone
# tip and git_sha: deploy stamp (null until GIT_SHA or WORKERS_CI_COMMIT_SHA is injected)
# version_id: CF_VERSION_METADATA.id at serve time (null when the binding is absent)
# cap7_live / cap7_factory_live / factory_honesty_live: true (names-plane active use)
# cap7_registrar_live / paid_registrar / public_icann / cap7_public_egress: false
# cap7_names_only: true — names are not ICANN
```

`npm run deploy` stays `wrangler deploy --name miragegrid --config wrangler.jsonc`. That string is what `test_app_worker_wrangler_named_miragegrid` asserts. It does not pass `GIT_SHA`. `bash deploy.sh` is the stamped operator path: it sets `GIT_SHA=$(git rev-parse HEAD)` as a wrangler var and bakes the same commit. Workers Builds does not need that flag: `build.command` reads `WORKERS_CI_COMMIT_SHA` during either deploy. Neither path hardcodes a tip.

## LIVE doors (aziel-runtime cite)

| Path | Honesty |
| --- | --- |
| `GET /mcp` | Public cite map on this Worker. **Not** FragGate JSON-RPC exec (catalog stays on AZ runtime `/mcp`). Names-plane factory is active-use LIVE (`cap7_live`, `cap7_factory_live`, `factory_honesty_live`). Register stays **free-only** (no paid ICANN/.az). |
| `GET /land` `POST /land` | Cap-7 shuffle land cite (alias of `/v1/shuffle/land`). Mesh DNS factory names only; `public_shuffle_land_exec` false on this path. GET `prev`+`lockset` refuses. |
| `GET /attest` `POST /attest` | Attest cite + syntactic `prev`/`lockset` check. ChainLock / zkattest SLOT (F1). |
| `GET /` | App homepage (mesh-only shuffle + assign). Title states Cap-7 is not public DNS. |
| `GET /doors` | Ecosystem cross-reference of the ten live public sites. MirageGrid stays mesh-only. Not a download-tracker door. |
| `GET /llms.txt` `/ai.txt` `/.well-known/ai.txt` | First-party agent maps. `public_icann: false`. Not a public DNS publish. |
| `GET /sitemap.xml` | First-party canonical URLs with real `lastmod`. |
| `GET /robots.txt` | Growth-ON allow, `Content-Signal`, and `Sitemap`. |
| `GET /<indexnow-key>.txt` `/.well-known/indexnow-key.txt` | IndexNow key file (`text/plain`). |
| `GET /bridge` `/bridge.json` `/v1/bridge` | Cap-7 shuffle + SEMANTIC-BRIDGE map |
| `GET /v1/shuffle` | Cite CAP7-SHUFFLE-1.0 |
| `POST /v1/shuffle/ping` | Node ping → land |
| `GET /v1/shuffle/land?round_id=` | Cite land for a round (GET never plants) |
| `POST /v1/shuffle/update` | Third hop: update via the landed Cap-7 site (GET 403) |
| `GET /v1/cap7` | Seven factory sites: four hub mirrors, three decoys, honesty LIVE, not an ICANN registrar |
| `GET /v1/planned` | geo-target, session-stick, egress-rotate. LIVE control plane. Not a public egress IP. Not a packet hop |
| `POST /v1/egress/geo` `/v1/geo-target` | LIVE region label. `ip_exit: false` |
| `POST /v1/session/sticky` `/v1/session-stick` `/v1/egress/sticky` | LIVE sticky mesh + Cap-7 land. Not a sticky public IP |
| `POST /v1/egress/rotate` `/v1/egress-rotate` | LIVE land rotation among the seven sites. Not packet egress |
| `GET /cap7/{label}` | LIVE factory cite. Not typed on ICANN DNS |
| `GET /aznet/cap7/{label}` | AZnet-plane factory cite (LIVE). Not a public internet door |
| `GET /v1/health` | Liveness plus deploy `tip` / `git_sha` and Cloudflare `version_id`. Names-plane `cap7_live` and `cap7_factory_live` are true. Registrar, ICANN, and public egress stay false. |
| `GET /v1/skill` `/v1/nodes` `/v1/doctor` | FragGate LIVE_OPS |
| `POST /v1/assign` `/v1/verify-receipt` | Session assignment |
| `GET /v1/mesh` | PROXY. Node mesh ON (`mesh_node_live`, `alt_internet`, `packet_path`). GET never enables radios. Cap-7 stays names-only. |

AZ Generator is not callable. Cap-7 `public_icann: false` and
`typed_on_icann_dns: false`. AZ domain doors are `public_icann: true`
and `resolves_to_hub: true`. `radio_phy: false`. No hard-coded Cap-7 host.
Factory honesty is LIVE. Live nodes anchor the factory and the AZ doors.
The seven factory names are separate from per-node `.aziel` slots.
Not a VPN. Not an anonymity network. Not AZVPN. `packet_forwarding: false`.
geo-target, session-stick, and egress-rotate are LIVE on the Cap-7 control plane (region label, sticky mesh, land rotate). Not a public egress IP. Not a Cloudflare geo-exit pool.

Author: Aziel Eliab only.


Correction 2026-12-17: the published sentences above stay as written. Served behavior is otherwise. Public index names use `.aziel`: AZ.AzielEliab.aziel, AZ.AzielCorpusLibrary.aziel, AZ.Godlock.aziel, and AZ.HeDidntJump.aziel. `AZ.*.AZ` display names are not ICANN doors and do not resolve via DNS. `.az` is Cap-7 mesh-only and never resolves via ICANN DNS. It is not an ICANN registration. Public ICANN reach is the four hub websites azieleliab.com, azielcorpuslibrary.net, godlock.uk, and hedidntjump.com (`hub_site_public_icann: true`). Unscoped `public_icann: true` and `resolves_to_hub: true` are not properties of a `.az` or `AZ.*.AZ` door. Factory site records return `resolves_to_hub: false`, do not stamp `LIVE`, and do not stamp a `.az` suffix. `design_pair_of` keeps the hub design relationship. Published table names `azcorpus.az` and `azlibrary.az` are not the public index; the public names are `azcorpus.aziel` and `azlibrary.aziel`. `GET /v1/mesh/az-generator` serves `first_claim` `www.survivalnetwork.aziel`, `suffix_order` `[".aziel", "pivot"]`, and `tld` `.aziel`, with `resolves_via_icann: false` and `public_icann: false`. Cap-7 mesh claim internals may still use `.az`. Factory cite honesty on the served routes is names-plane, not a LIVE stamp of an ICANN publish.

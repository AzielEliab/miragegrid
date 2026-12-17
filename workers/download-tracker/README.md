# miragegrid download tracker

Isolated Worker `miragegrid-download-tracker`. Project `miragegrid`.
KV namespace `MIRAGEGRID_DOWNLOADS` bound as `DOWNLOADS`.
Does **not** 302 to GitHub on `/download`. Serves gzip via `ASSETS.fetch`,
`Cache-Control: private, no-store`. Default asset is `miragegrid-0.3.0.tar.gz`
(`Content-Disposition` filename matches package 0.3.0). `/go` and
`/download/<asset>` use the same name when no other asset is requested.

`GET /` is the **product homepage** (workspace + download/install + cite).
Hosted `/v1` is session assignment (assign / mesh / route / circuit /
receipt). MirageGrid is **not** a VPN, not an anonymity network, and not AZVPN. Hosted packet forwarding is false.

GET `/` increments a **page-view** counter (separate from downloads).
GET `/download` increments **downloads**.
`/v1` never increments DOWNLOADS KV.
GET `/install.sh` one-click install (does not increment; script curls `/download`).
GET `/v1/skill` returns skill markdown (`text/markdown`). Does not increment views or downloads.
GET `/cite.json` citation record plus Cap-7 SEMANTIC-BRIDGE-1.0 section (`design_of` + factory honesty LIVE). No invented Zenodo DOI.
GET `/llms.txt` and `/ai.txt` Growth-ON agent maps (HTTP 200). AZ domain doors are `public_icann:true`. Cap-7 factory names are `public_icann:false`.
GET `/bridge.json` and `/v1/bridge` honest map. Internet reaches AZ domains only via the four hub websites. Cap-7 is a mesh DNS factory: four hub mirrors and three decoys, separate from per-node `.aziel` slots, factory honesty LIVE, not a public ICANN registrar, not typed on ICANN DNS. geo-target, session-stick, and egress-rotate are LIVE on the Cap-7 control plane (region label, sticky mesh, land rotate). Not a public egress IP. Named mesh sites azcorpus + azlibrary listed as designs (hash-absolute `GET /design-packs/{label}.json`, `public_icann:false`). Mesh names do not CNAME/redirect to azieleliab.com / corpus / godlock / HDJ.
GET `/shelves` cites https://www.azielcorpuslibrary.net/shelves (COLD-MULTI-SHELF-1.0). Framagit URL is null — not invented.
Download host: `https://miragegrid-download-tracker.vibelock.workers.dev`. Named app Worker `https://miragegrid.vibelock.workers.dev` is LIVE (Cap-7 shuffle). Historical CF 1042 is closed by creating Worker `miragegrid`.
REDLINE-1.0: GET never enables radios or plants Cap-7 claims. AZ Generator is not callable. Fake ICANN registrar purchase refuses. Claiming Cap-7 is typed on ICANN DNS refuses (`CAP7-NOT-ICANN-DNS`). Designed AZ-domain `resolves_to_hub: true` is the public internet path.
`/v1/mesh/*` PROXY to aziel-runtime suite mesh (`AZIEL_RUNTIME` / `https://aziel-runtime.vibelock.workers.dev`). Node mesh ON (`mesh_node_live`, `alt_internet`, `packet_path`). QNM-BUILD-1.0 live|locked|isolated. QNS-CD-1.0 (photon QNS1 packet transfer) is a hub cite / Worker mesh cross-map only — local qnsd in [qnm-node](https://github.com/AzielEliab/qnm-node), runtime cites in [aziel-runtime](https://github.com/AzielEliab/aziel-runtime). No Node Gate. No public qnsd proxy. No auto-heal. Not anonymity. Locked law: **SPLIT THE WIRES** (tip tick = presence+hash; payload pull-only; 777s dwell on a separate socket), **COLD-COPY SURVIVAL**, **REHEAL** (own tip+trusted pull or phoenix-WAIT; no neighbor talk-dirty-back-to-health; no bodies/diffs/vote-to-fix), **AZ-GENERATOR-1.0** (Cap-7 mesh DNS factory; deep-node → FRONT Node Gate; not callable; `.az` → `.aziel` → pivot; four real hub duplications and three false sites; AZnet+AZ Browser; ≥49 vault; vault multiply as cold copies; not typed on ICANN DNS), **MIRAGE-GRID-SHIFT-1.0** (MESH-VAULT snapshot+standby; cloak burst; Node Gate is MirageGrid `.az` only), **AIRGAP-1.0** (local vault; no bearer radios; no climb-back; official hubs are not airgap Node Gate). Public-stack auto-heal means lawful REHEAL-1.0 / MESH-REHEAL, not vote-to-fix. **NO-FAN-1.0:** No falsification. No ambiguity. No misleading. Beside NO-LIE / NO-REWRITE. AZ Generator and Node Gate are not Softwares-tab products. Hosted `/v1/mesh/vpn`, `/hop`, `/tunnel` refuse `MESH-STUB`. Assign stays live. Human UI Live Nodes strip polls `GET /v1/mesh`. Product topology is `GET /v1/topology`.

Verify: `curl -sS -A 'Mozilla/5.0' https://miragegrid-download-tracker.vibelock.workers.dev/v1/mesh/status` returns MESH-OK style JSON with node mesh ON (`mesh_node_live: true`, `alt_internet: true`, `packet_path: true`). Cap-7 `public_icann` stays false. Live-node counts are not invented.

Host: https://miragegrid-download-tracker.vibelock.workers.dev

## Human / bot schema (`/stats` and `/count`)

Additive dual-count (Whitestone canary). Classification lives in `src/classify.js`
and response shaping in `src/stats-shape.js`.

Invariant: `views === views_human + views_bot` and
`downloads === downloads_human + downloads_bot`.

Legacy strategy (b): existing KV totals are never reset. Pre-split remainder
is shown as bot on read (`views_bot = views - views_human`). Author: Aziel Eliab only.



Correction 2026-12-17: the published sentences above stay as written. Served behavior is otherwise. Public index names use `.aziel`: AZ.AzielEliab.aziel, AZ.AzielCorpusLibrary.aziel, AZ.Godlock.aziel, and AZ.HeDidntJump.aziel. `AZ.*.AZ` display names are not ICANN doors and do not resolve via DNS. `.az` is Cap-7 mesh-only and never resolves via ICANN DNS. It is not an ICANN registration. Public ICANN reach is the four hub websites azieleliab.com, azielcorpuslibrary.net, godlock.uk, and hedidntjump.com (`hub_site_public_icann: true`). Unscoped `public_icann: true` and `resolves_to_hub: true` are not properties of a `.az` or `AZ.*.AZ` door. Factory site records return `resolves_to_hub: false`, do not stamp `LIVE`, and do not stamp a `.az` suffix. `design_pair_of` keeps the hub design relationship. Published table names `azcorpus.az` and `azlibrary.az` are not the public index; the public names are `azcorpus.aziel` and `azlibrary.aziel`. `GET /v1/mesh/az-generator` serves `first_claim` `www.survivalnetwork.aziel`, `suffix_order` `[".aziel", "pivot"]`, and `tld` `.aziel`, with `resolves_via_icann: false` and `public_icann: false`. Cap-7 mesh claim internals may still use `.az`. Factory cite honesty on the served routes is names-plane, not a LIVE stamp of an ICANN publish.

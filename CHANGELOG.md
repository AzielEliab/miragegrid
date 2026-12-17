# Changelog

## Unreleased

### Cap-7 factory records

Cap-7 is a mesh naming factory, not ICANN. Every `site_record` returns `resolves_to_hub: false`. No Cap-7 or factory record inherits `public_icann: true` or `resolves_to_hub: true` from the hub websites.

`design_pair_of` keeps the design relationship: the hub URL for `azgrid`, `azcloak`, `azvault`, and `azshift`, and null for the three decoys. `mesh_name` is the factory label. Factory rows do not stamp `LIVE` and do not stamp a `.az` suffix. Ping, update, and factory cite copy those same values.

The four hub website rows stay as they are: `azieleliab.com`, `azielcorpuslibrary.net`, `godlock.uk`, and `hedidntjump.com` still describe those sites with `public_icann: true` and `resolves_to_hub: true`.

`packet_forwarding` stays false. Paid registrar stays held. Remain-OFF is untouched. Wording for the hub doors is tamper-evident and hash-linked.

Superseded 2026-12-10: the sentence above is withdrawn. No hash is stored on hub rows. No rewrite key is issued.

## 2026-12-10

Correction. The unreleased note above called hub doors tamper-evident and hash-linked. That overclaimed. No hash is computed or stored on those rows. No rewrite key is issued. The key `immutable_after_hub_down` stays so existing readers do not break. It is a legacy flag name.

Superseded 2026-12-10: the hub-down key named in the sentence above is not emitted. Hub rows use `no_rewrite_after_hub_down`.

Factory rows set `internet_door` to null, with `internet_door_note` saying the row is not an internet door. `public_internet_door` stays false. The hub URL is not copied onto the factory row.

Served factory cite code is `CAP7-FACTORY-CITE`. Names-plane envelopes on `/land`, `/mcp`, `/attest`, `/bridge`, `/v1/shuffle`, and `/cite.json` use `factory_honesty: names-plane`.

2026-12-10, later: the retracted hash-linked sentence in the unreleased paragraph stays as written. This line points at the correction above. Hub rows now use `no_rewrite_after_hub_down` and do not emit `immutable_*`. `outlast_honesty` `factory_honesty` is `names-plane` on `/v1/health` and `/v1/doctor`. The public index suffix is `.aziel`. Cap-7 mesh records stay on the internal mesh suffix and are not ICANN DNS.

2026-12-10, cite: `/cite.json` `hosted_update` and the app Worker README row for `GET /v1/cap7` say names-plane only. That is control-plane names coordination on this Worker. It is not a public ICANN or DNS publish. The factory cite rows for `/cap7/{label}` and `/aznet/cap7/{label}` use the same claim. Superseded 2026-12-10: the unreleased sentence that hub rows carry unscoped `public_icann: true` and `resolves_to_hub: true` is withdrawn. Those flags are `hub_site_public_icann` and `hub_site_resolves_to_hub` on the website URL. `display_name_resolves_via_dns` is false. `/v1/mesh/az-generator` still serves the mesh suffix and `www.survivalnetwork.az`. Those tokens are labeled `resolves_via_icann: false` and `scope: cap7-mesh-only`. The names themselves are unchanged.

## 2026-12-10, public routes

Superseded 2026-12-10: public `/bridge.json`, `/v1/bridge`, and `/v1/aznet` no longer emit `az_domain_public_icann` or `az_domains_public_icann`. Those cites use `hub_site_public_icann` for azieleliab.com, azielcorpuslibrary.net, godlock.uk, and hedidntjump.com only. `internet_reaches` on those cites is `hub-websites`. The public registry default suffix is `.aziel`. `.az` stays internal to the Cap-7 mesh, not a public suffix, and is never resolved via ICANN. Hub-row `LIVE` and reachable flags are `hub_site_honesty` and `hub_site_internet_reachable`. Cite honesty `az_domains` is `names-plane`.

2026-12-10, reach: public routes no longer serve `internet_reaches` `az-domains`. That field is `hub-websites` wherever it describes ICANN reach. A hub-website claim uses `hub_site_public_icann`, `hub_site_internet_reachable`, and `hub_site_honesty`. It does not use status `az-domain` or an unscoped ICANN or LIVE flag. `hub_site_hosts` is only azieleliab.com, azielcorpuslibrary.net, godlock.uk, and hedidntjump.com. `/v1/mesh/az-generator` still serves the mesh suffix, pending Aziel's decision.

2026-12-17: spec pages no longer treat `AZ.*.AZ` doors as `public_icann: true`, `resolves_to_hub: true`, or `honesty: LIVE`. Public index names use `.aziel`. `.az` stays mesh-only inside Cap-7 and is not an ICANN resolution. The whitepaper paragraph is unchanged; a dated correction follows it. This note does not decide the `/v1/mesh/az-generator` cite.

2026-12-17, docs: a correction withdraws a pairing only when the correction itself contains the withdrawal. A later correction does not pardon `AZ.*.AZ` display names, `azcorpus.az` table names, or an ICANN claim written above it. README files are included. Published sentences that still use the old names are left in place.

2026-12-17, restore: published sentences that were rewritten after `4304e9b5` are restored. New withdrawals are appended as dated corrections. The whitepaper correction at the end of that section stays. `/v1/mesh/az-generator` is unchanged.

Correction 2026-12-17: Aziel decided the served `/v1/mesh/az-generator` cite uses `.aziel`. `first_claim` is `www.survivalnetwork.aziel`. `suffix_order` is `[".aziel", "pivot"]`. Those names do not resolve via ICANN DNS and are not an ICANN registration. Cap-7 mesh claim internals may still use `.az`. `/v1/az-generator` stays a refuse.

Correction 2026-12-17: published documentation sentences are restored to the text on main `e0019aff`. The wording for `.aziel` index names, hub-website ICANN reach, and the az-generator cite is appended at the end of each affected doc. Earlier changelog lines are unchanged.

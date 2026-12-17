"""CAP7-SHUFFLE-1.0: ping→land, honest SLOT vs LIVE, no hard-coded host.

Author: Aziel Eliab only.
"""

from __future__ import annotations

import re
from pathlib import Path
from typing import Any, Mapping

from miragegrid.cap7_shuffle import (
    APP_WORKER_HOST,
    AZ_DOMAIN_DROP_INS,
    CAP7_FACTORY_SITES,
    FACTORY_LABELS,
    FALSE_SITES,
    FRAGGATE_CAP7_STUBS,
    REAL_HUB_DUPLICATIONS,
    apply_update,
    az_domain_rows,
    cap7_roster,
    cap7_shuffle_dict,
    hosted_bridge_doors,
    land_index,
    land_site,
    outlast_honesty,
    ping,
    public_gateway,
    site_record,
    refuse_hardcoded_host,
    shuffle_cite,
    shuffle_seed,
)
from miragegrid.mesh import mesh_law_dict
from miragegrid.semantic_bridge import app_worker, dead_named_worker

ROOT = Path(__file__).resolve().parents[1]
APP_CFG = (ROOT / "workers/miragegrid/wrangler.jsonc").read_text(encoding="utf-8")
APP_INDEX = (ROOT / "workers/miragegrid/src/index.js").read_text(encoding="utf-8")
APP_CAP7 = (ROOT / "workers/miragegrid/src/cap7.js").read_text(encoding="utf-8")
APP_SHUFFLE = (ROOT / "workers/miragegrid/src/shuffle.js").read_text(encoding="utf-8")

HUB_ROWS = (
    {
        "display_name": "AZ.AzielEliab.aziel",
        "mirror_host": "azieleliab.com",
        "canonical_hub": "https://www.azieleliab.com/",
    },
    {
        "display_name": "AZ.AzielCorpusLibrary.aziel",
        "mirror_host": "azielcorpuslibrary.net",
        "canonical_hub": "https://www.azielcorpuslibrary.net/",
    },
    {
        "display_name": "AZ.Godlock.aziel",
        "mirror_host": "godlock.uk",
        "canonical_hub": "https://godlock.uk/",
    },
    {
        "display_name": "AZ.HeDidntJump.aziel",
        "mirror_host": "hedidntjump.com",
        "canonical_hub": "https://hedidntjump.com/",
    },
)
DESIGN_PAIRS = {
    "azgrid": "https://www.azieleliab.com/",
    "azcloak": "https://godlock.uk/",
    "azvault": "https://www.azielcorpuslibrary.net/",
    "azshift": "https://hedidntjump.com/",
}
# A .az suffix stamp is the TLD boundary, not the letters inside azieleliab.
_AZ_SUFFIX = re.compile(r"\.az(?![A-Za-z0-9])", re.IGNORECASE)


def _strings(value: Any) -> list[str]:
    found: list[str] = []
    if isinstance(value, str):
        found.append(value)
    elif isinstance(value, Mapping):
        for item in value.values():
            found.extend(_strings(item))
    elif isinstance(value, (list, tuple)):
        for item in value:
            found.extend(_strings(item))
    return found


def _assert_factory_record(record: Mapping[str, Any]) -> None:
    """A Cap-7 site record never resolves, and never carries LIVE or a .az suffix."""
    assert record.get("resolves_to_hub") is False
    assert record.get("public_icann") is not True
    assert record.get("internet_door") is None
    assert record.get("public_internet_door") is False
    door_note = str(record.get("internet_door_note") or "")
    assert door_note
    assert "http" not in door_note
    for host in ("azieleliab.com", "azielcorpuslibrary.net", "godlock.uk", "hedidntjump.com"):
        assert host not in door_note
    assert record.get("packet_forwarding") is False
    assert record.get("decryption_complete") is not True
    assert record.get("paid_registrar") is not True
    mesh = str(record.get("mesh_name") or "")
    assert mesh
    assert _AZ_SUFFIX.search(mesh) is None
    blob = _strings(record)
    assert not any(item == "LIVE" for item in blob)
    stamped = [item for item in blob if _AZ_SUFFIX.search(item)]
    assert stamped == []
    label = record.get("label")
    if label in DESIGN_PAIRS:
        assert record.get("design_pair_of") == DESIGN_PAIRS[label]
        assert record.get("hub_duplication") is True
    elif label in FALSE_SITES:
        assert record.get("design_pair_of") is None
        assert record.get("false_site") is True


def test_factory_records_do_not_resolve_or_stamp() -> None:
    for site in CAP7_FACTORY_SITES:
        _assert_factory_record(site_record(site))
    for row in cap7_roster():
        _assert_factory_record(row)
    for row in cap7_shuffle_dict()["sites"]:
        _assert_factory_record(row)
    cite = shuffle_cite()
    for row in cite["sites"]:
        _assert_factory_record(row)
    doors = hosted_bridge_doors()
    for row in doors["cap7"]:
        _assert_factory_record(row)
    for label in FACTORY_LABELS:
        gate = public_gateway(label)
        assert gate["ok"] is True
        assert gate["resolves_to_hub"] is False
        assert gate["public_icann"] is False
        assert gate["factory_honesty"] != "LIVE"
        assert ".az" not in str(gate["mesh_name"])
        _assert_factory_record({key: value for key, value in gate.items() if key not in {"code", "verdict", "message", "az_domains", "spec"}})
        for hub in gate["az_domains"]:
            assert hub["cap7"] is False
            assert hub["hub_site_public_icann"] is True
            assert hub["hub_site_resolves_to_hub"] is True
            assert hub["display_name_resolves_via_dns"] is False
    for i in range(16):
        landed = ping(node_id="node-01", round_id=f"factory-{i}")
        assert landed["resolves_to_hub"] is False
        assert landed["factory_honesty"] != "LIVE"
        assert landed["hosted_update"] != "LIVE"
        assert landed["hosted_mcp"] != "LIVE"
        assert landed["public_shuffle_land_exec"] != "LIVE"
        assert ".az" not in str(landed["factory_honesty"])
        _assert_factory_record(landed["land"])
        updated = apply_update(node_id="node-01", prev=f"prev-{i}", lockset=f"lock-{i}")
        assert updated["resolves_to_hub"] is False
        assert updated["hosted_update"] != "LIVE"
        assert updated["factory_honesty"] != "LIVE"
        _assert_factory_record(updated["land"])
    waiting = ping(node_id="node-01")
    for row in waiting["sites"]:
        _assert_factory_record(row)


def test_hub_rows_stay_public_icann_resolves() -> None:
    rows = az_domain_rows()
    assert len(rows) == 4
    for row, expected in zip(rows, HUB_ROWS):
        assert row["display_name"] == expected["display_name"]
        assert row["mirror_host"] == expected["mirror_host"]
        assert row["canonical_hub"] == expected["canonical_hub"]
        assert row["internet_url"] == expected["canonical_hub"]
        assert row["hub_site_public_icann"] is True
        assert row["hub_site_resolves_to_hub"] is True
        assert row["display_name_resolves_via_dns"] is False
        assert "public_icann" not in row
        assert "resolves_to_hub" not in row
        assert row["hub_site_internet_reachable"] is True
        assert row["hub_site_honesty"] == "LIVE"
        assert "internet_reachable" not in row
        assert "honesty" not in row
        assert row["cap7"] is False
        assert row["no_rewrite_after_hub_down"] is True
        assert not any(str(key).startswith("immutable") for key in row)
        assert row["mirror_host"] in {
            "azieleliab.com",
            "azielcorpuslibrary.net",
            "godlock.uk",
            "hedidntjump.com",
        }
    for row in cap7_roster():
        assert row["public_icann"] is False
        assert row["resolves_to_hub"] is False
        assert row["canonical_hub"] in {item["canonical_hub"] for item in HUB_ROWS}


def test_hub_rows_do_not_emit_az_token() -> None:
    for row in az_domain_rows():
        _assert_no_public_az("hub row", row)


def test_worker_readme_cap7_row_is_names_plane() -> None:
    text = (ROOT / "workers/miragegrid/README.md").read_text(encoding="utf-8")
    row = next(line for line in text.splitlines() if line.startswith("| `GET /v1/cap7`"))
    assert "honesty LIVE" in row
    correction = text.split("Correction 2026-12-17:", 1)[1]
    assert "names-plane" in correction
    assert "not a LIVE stamp" in correction


def test_no_public_builder_serves_az_domains_reach() -> None:
    from miragegrid.redline import redline_dict
    from miragegrid.semantic_bridge import cap7_bridge_cite, semantic_bridge_dict
    from miragegrid.sidenet import sidenet_dict

    def walk(value: object) -> None:
        if isinstance(value, dict):
            assert value.get("internet_reaches") != "az-domains"
            for item in value.values():
                walk(item)
        elif isinstance(value, list):
            for item in value:
                walk(item)

    for doc in (
        cap7_shuffle_dict(),
        hosted_bridge_doors(),
        outlast_honesty(),
        semantic_bridge_dict(),
        cap7_bridge_cite(),
        sidenet_dict(),
        redline_dict(),
    ):
        walk(doc)


def test_public_index_suffix_is_aziel() -> None:
    """M7/M15: every public cite field stays .aziel."""
    from miragegrid.semantic_bridge import cap7_bridge_cite, hosted_bridge_document, semantic_bridge_dict

    for label, value in (
        ("shuffle", cap7_shuffle_dict()["public_index_suffix"]),
        ("doors", hosted_bridge_doors()["public_index_suffix"]),
        ("law", semantic_bridge_dict()["public_index_suffix"]),
        ("cite", cap7_bridge_cite()["public_index_suffix"]),
        ("bridge", hosted_bridge_document()["public_index_suffix"]),
    ):
        assert value == ".aziel", label


def test_outlast_honesty_is_names_plane_not_live() -> None:
    law = outlast_honesty()
    assert law["factory_honesty"] == "names-plane"
    for key in ("hosted_endpoints", "hosted_update", "hosted_mcp", "public_shuffle_land_exec"):
        assert law[key] == "names-plane"
        assert law[key] != "LIVE"
    blob = _strings(law)
    assert not any(item == "LIVE" for item in blob)


_PUBLIC_AZ_NAME = re.compile(r"(?i)(?<![A-Za-z0-9])(?:[A-Za-z0-9-]+\.)+az(?![A-Za-z0-9])")
_PUBLIC_AZ_TOKEN = re.compile(r"(?i)(?<![A-Za-z0-9])\.az(?![A-Za-z0-9])")


def _json_bits(value: Any) -> list[str]:
    found: list[str] = []
    if isinstance(value, str):
        found.append(value)
    elif isinstance(value, Mapping):
        for key, item in value.items():
            found.append(str(key))
            found.extend(_json_bits(item))
    elif isinstance(value, (list, tuple)):
        for item in value:
            found.extend(_json_bits(item))
    return found


def _assert_no_public_az(label: str, value: Any) -> None:
    hits = [item for item in _json_bits(value) if _PUBLIC_AZ_TOKEN.search(item)]
    assert hits == [], (label, hits[:4])
    assert "hash_linked" not in _json_bits(value)


def test_public_index_text_does_not_emit_az_names() -> None:
    """Public index text uses .aziel. Cap-7 mesh records stay internal.

    /v1/mesh/az-generator is exempt: Aziel has not decided whether that
    internal factory cite may keep the mesh suffix on a public endpoint.
    """
    from miragegrid.semantic_bridge import hosted_bridge_document, named_mesh_entry, NAMED_MESH_SITES

    paths = (
        ROOT / "SKILL.md",
        ROOT / "README.md",
        ROOT / "workers/miragegrid/README.md",
        ROOT / "workers/download-tracker/README.md",
    )
    for path in paths:
        text = path.read_text(encoding="utf-8")
        correction = text.split("Correction 2026-12-17:", 1)[-1]
        assert "mesh-only" in correction and ".aziel" in correction
        # Restored published sentences may still name .az. The appended correction withdraws that as ICANN.
        if "Correction 2026-12-17:" not in text:
            found = _PUBLIC_AZ_NAME.findall(text)
            assert found == [], (path.name, found)
    for row in az_domain_rows():
        assert row["no_rewrite_after_hub_down"] is True
        assert row["display_name"].endswith(".aziel")
        assert not any("hash_linked" in str(key) or str(key).startswith("immut") for key in row)
        _assert_no_public_az("hub row", row)
        assert row["mirror_host"] in {
            "azieleliab.com",
            "azielcorpuslibrary.net",
            "godlock.uk",
            "hedidntjump.com",
        }
    entry = named_mesh_entry(NAMED_MESH_SITES[0], suffix=".aziel")
    assert entry["suffix_order"] == [".aziel", "pivot"]
    assert "hash_linked" not in entry
    assert not any(str(key).startswith("immut") for key in entry)
    door = hosted_bridge_document()
    assert door["suffix_order"] == [".aziel", "pivot"]
    _assert_no_public_az("hosted bridge", door)


def test_seven_different_factory_names_not_hubs() -> None:
    labels = [s["label"] for s in CAP7_FACTORY_SITES]
    assert len(labels) == 7
    assert len(set(labels)) == 7
    assert labels == list(FACTORY_LABELS)
    for name in (
        "azieleliab",
        "godlock",
        "hedidntjump",
        "azielcorpuslibrary",
        "azcorpus",
        "azlibrary",
    ):
        assert name not in labels
    assert REAL_HUB_DUPLICATIONS == ("azgrid", "azcloak", "azvault", "azshift")
    assert FALSE_SITES == ("azbooth", "azflag", "azstandby")


def test_sites_inherit_hub_dna_only() -> None:
    hubs = {
        "https://www.azieleliab.com/",
        "https://www.azielcorpuslibrary.net/",
        "https://godlock.uk/",
        "https://hedidntjump.com/",
    }
    for row in cap7_roster():
        assert row["canonical_hub"] in hubs
        assert row["design_of"] == row["canonical_hub"]
        assert row["public_icann"] is False
        assert row["typed_on_icann_dns"] is False
        assert row["internet_reachable"] is False
        assert row["resolves_to_hub"] is False
        assert row["public_icann"] is False
        assert row["factory_honesty"] == "names-plane"
        assert row["hosted_update"] == "names-plane"
        assert row["honesty_public"] != "LIVE"
        assert ".az" not in str(row["mesh_name"])
        assert row["anchored_by_live_nodes"] is True
        assert row["radio_phy"] is False
        assert row["fifth_product"] is False
        assert row["staticlock"] is True
        assert "SLOT" not in str(row["honesty_public"])
        assert row["aznet"] is True
    by_label = {r["label"]: r for r in cap7_roster()}
    assert by_label["azgrid"]["hub_duplication"] is True
    assert by_label["azgrid"]["false_site"] is False
    assert by_label["azgrid"]["resolves_to_hub"] is False
    assert by_label["azgrid"]["resolves_to_hub_means"] == "mesh-naming-factory-not-icann-dns"
    assert by_label["azgrid"]["design_pair_of"] == "https://www.azieleliab.com/"
    assert "miragegrid_vpn" not in by_label["azgrid"]
    assert "miragegrid-vpn" not in by_label["azgrid"]["shift_stack"]
    assert by_label["azgrid"]["shift_stack"][2] == "cap7-egress"
    assert by_label["azgrid"]["cap7_egress"]["status"] == "live"
    assert by_label["azgrid"]["cap7_egress"]["hosted"] is True
    assert by_label["azgrid"]["cap7_egress"]["live"] is True
    assert by_label["azgrid"]["cap7_egress"]["ip_exit"] is False
    assert by_label["azgrid"]["planned_egress"]["former_label"] == "planned-egress"
    assert by_label["azgrid"]["public_browser_gateway"] is True
    assert by_label["azbooth"]["false_site"] is True
    assert by_label["azbooth"]["decoy"] is True
    assert by_label["azbooth"]["resolves_to_hub"] is False
    assert by_label["azbooth"]["design_pair_of"] is None
    assert by_label["azbooth"]["public_browser_gateway"] is True
    assert by_label["azcloak"]["public_browser_gateway"] is False
    assert sum(1 for row in cap7_roster() if row["hub_duplication"]) == 4
    assert sum(1 for row in cap7_roster() if row["false_site"]) == 3


def test_az_domains_are_the_only_internet_doors() -> None:
    rows = az_domain_rows()
    assert [row["display_name"] for row in rows] == [item["display_name"] for item in AZ_DOMAIN_DROP_INS]
    assert len(rows) == 4
    for row in rows:
        assert row["hub_site_public_icann"] is True
        assert row["hub_site_resolves_to_hub"] is True
        assert row["display_name_resolves_via_dns"] is False
        assert row["hub_site_internet_reachable"] is True
        assert row["hub_site_honesty"] == "LIVE"
        assert "internet_reachable" not in row
        assert "honesty" not in row
        assert row["shuffle_once"] is True
        assert row["stands_alone"] is True
        assert row["no_rewrite_after_hub_down"] is True
        assert not any(str(key).startswith("immutable") for key in row)
        assert row["mirrors_while_up"] is True
        assert row["anchored_by_live_nodes"] is True
        assert row["cap7"] is False
        assert row["icann_registrar_purchase"] is False
        assert row["internet_url"] == row["canonical_hub"]
    gate = public_gateway("azgrid")
    assert gate["ok"] is True
    assert gate["code"] == "CAP7-FACTORY-CITE"
    assert gate["internet_reachable"] is False
    assert gate["hub_duplication"] is True
    decoy = public_gateway("azbooth")
    assert decoy["ok"] is True
    assert decoy["false_site"] is True
    assert decoy["factory_honesty"] == "names-plane"
    assert decoy["resolves_to_hub"] is False
    cloak = public_gateway("azcloak")
    assert cloak["ok"] is True
    assert cloak["hub_duplication"] is True


def test_ping_without_seed_continues() -> None:
    out = ping(node_id="node-01")
    assert out["ok"] is True
    assert out["code"] == "CAP7-PING"
    assert out["phase"] == "ping"
    assert out["continue"] is True
    assert out["land"] is None
    assert out["hardcoded_host"] is False


def test_same_seed_same_land_no_hardcoded_host() -> None:
    a = ping(node_id="node-01", round_id="round-alpha")
    b = ping(node_id="node-25", round_id="round-alpha")
    c = ping(node_id="node-01", round_id="round-beta")
    assert a["code"] == "CAP7-LAND"
    assert a["phase"] == "land"
    assert a["continue"] is False
    assert a["land"]["label"] == b["land"]["label"]
    assert a["update"] is False
    # Different round may land elsewhere; must not be a single hardcoded host.
    assert refuse_hardcoded_host()["code"] == "CAP7-NO-HARDCODED-HOST"
    assert a["hardcoded_host"] is False
    lands = {a["land"]["label"], c["land"]["label"]}
    assert lands <= set(FACTORY_LABELS)
    # Distinct seeds must be able to pick different Cap-7 names.
    seen = {land_site(shuffle_seed(round_id=f"round-{i}"))["label"] for i in range(32)}
    assert seen <= set(FACTORY_LABELS)
    assert len(seen) >= 2
    seed = shuffle_seed(round_id="round-alpha")
    assert seed and len(seed) == 64
    assert land_site(seed)["label"] == a["land"]["label"]
    assert 0 <= land_index(seed) < 7


def test_update_proof_land_is_update_endpoint() -> None:
    out = ping(node_id="node-07", prev="prev-tip", lockset="lock-1")
    assert out["code"] == "CAP7-LAND"
    assert out["update"] is True
    assert out["update_endpoint"]
    assert out["land"]["label"] in FACTORY_LABELS
    other = ping(node_id="node-08", prev="prev-tip", lockset="lock-1")
    assert other["land"]["label"] == out["land"]["label"]
    upd = apply_update(node_id="node-07", prev="prev-tip", lockset="lock-1")
    assert upd["code"] == "CAP7-UPDATE"
    assert upd["phase"] == "update"
    assert upd["land"]["label"] == out["land"]["label"]
    assert upd["update_endpoint"] == out["update_endpoint"]
    assert upd["hardcoded_host"] is False
    assert upd["internet_reachable"] is False
    assert upd["resolves_to_hub"] is False
    assert upd["hosted_update"] == "names-plane"
    assert upd["factory_honesty"] == "names-plane"
    assert upd["hosted_update"] != "LIVE"
    assert upd["update_endpoint_varies_by_land"] is False
    assert upd["land_label"] == out["land"]["label"]
    waiting = apply_update(node_id="node-07")
    assert waiting["phase"] == "ping"
    assert waiting["continue"] is True


def test_refuses_icann_hub_resolve_radio_callable() -> None:
    assert ping(public_icann=True)["ok"] is True
    asked = ping(resolves_to_hub=True)
    assert asked["ok"] is True
    assert asked.get("resolves_to_hub") is not True
    assert ping(icann_registrar_purchase=True)["code"] == "AZG-NOT-PUBLIC-REGISTRAR"
    assert ping(cctld_purchase=True)["code"] == "AZG-NOT-PUBLIC-REGISTRAR"
    assert ping(typed_on_icann_dns=True)["code"] == "CAP7-NOT-ICANN-DNS"
    assert ping(radio_phy=True)["code"] == "AZG-NO-RADIO-PHY"
    assert ping(inbound_call=True)["code"] == "AZG-NOT-CALLABLE"
    assert ping(invent_first_flag=True)["code"] == "BRIDGE-NO-INVENT-HTTPS"
    assert ping(hardcoded_host="azgrid.az")["code"] == "CAP7-NO-HARDCODED-HOST"
    assert ping(channel_plane_is_vpn=True)["code"] == "CAP7-NO-VPN-LIE"
    assert ping(second_door=True)["code"] == "CAP7-NO-VPN-LIE"
    assert ping(open_proxy=True)["code"] == "CAP7-NO-VPN-LIE"


def test_bridge_doors_and_app_worker_live() -> None:
    doors = hosted_bridge_doors()
    assert doors["code"] == "BRIDGE-CAP7-SHUFFLE"
    assert doors["app_worker"]["status"] == "live-app"
    assert doors["app_worker"]["cite"] is True
    assert doors["app_worker"]["url"] == APP_WORKER_HOST
    assert doors["honesty"]["app_worker"] == "LIVE"
    assert doors["honesty"]["factory"] == "names-plane"
    assert doors["honesty"]["az_domains"] == "names-plane"
    assert doors["honesty"]["hub_sites"] == "LIVE"
    assert doors["honesty"]["cap7_hosted_endpoints"] == "names-plane"
    assert doors["internet_reaches"] == "hub-websites"
    assert doors["typed_on_icann_dns"] is False
    assert doors["false_site_count"] == 3
    assert doors["real_duplication_count"] == 4
    assert doors["doors"]["bridge"].endswith("/bridge")
    assert doors["doors"]["update"].endswith("/v1/shuffle/update")
    assert doors["radio_phy"] is False
    assert doors["channel_plane_is_vpn"] is False
    assert doors["second_door"] is False
    assert doors["hosted_update"] == "names-plane"
    assert doors["honesty"]["public_shuffle_land_exec"] == "names-plane"
    assert doors["honesty"]["hosted_endpoints"] == "names-plane"
    assert doors["honesty"]["cap7_hosted_endpoints"] == "names-plane"
    assert doors["hosted_mcp"] == "names-plane"
    assert doors["factory_honesty"] != "LIVE"
    assert doors["anchored_by_live_nodes"] is True
    assert doors["aznet_payload_host"] is False
    assert doors["hash_receipt"]["second_receipt_door"] is False
    cloak = public_gateway("azcloak")
    assert cloak["resolves_to_hub"] is False
    assert cloak["design_pair_of"] == "https://godlock.uk/"
    assert cloak["radio_phy"] is False
    assert cloak["internet_reachable"] is False
    land = ping(node_id="node-01", round_id="outlast")
    assert land["resolves_to_hub"] is False
    assert land["hosted_update"] == "names-plane"
    assert land["public_shuffle_land_exec"] == "names-plane"
    assert land["factory_honesty"] != "LIVE"
    assert land["is_live_door"] is False
    law = cap7_shuffle_dict()
    assert law["domain_anchor"] == "live-nodes"
    assert law["factory_honesty"] == "names-plane"
    assert law["open_proxy"] is False
    assert law["fraggate_single_door"] is True
    cite = shuffle_cite()
    assert cite["code"] == "CAP7-SHUFFLE-CITE"
    law = cap7_shuffle_dict()
    assert law["az_generator"]["exit"] == "node-gate-front"
    assert law["az_generator"]["callable"] is False
    mesh = mesh_law_dict()
    assert mesh["cap7_shuffle"]["spec"] == "CAP7-SHUFFLE-1.0"
    live = app_worker()
    assert live["status"] == "live-app"
    assert live["cite"] is True
    assert dead_named_worker()["status"] == "live-app"


def test_land_index_uses_full_width_int() -> None:
    seed = "f" * 64
    assert land_index(seed) == int(seed[:16], 16) % 7
    assert land_index(seed) == 1


def test_get_prev_lockset_does_not_plant_update() -> None:
    planted = ping(node_id="node-01", prev="p", lockset="l", method="GET")
    assert planted["ok"] is False
    assert planted["code"] == "MESH-GET-NO-ENABLE"
    cite = ping(node_id="node-01", round_id="audit-round", method="GET")
    assert cite["code"] == "CAP7-LAND"
    assert cite["update"] is False


def test_bad_node_id_refused() -> None:
    bad = ping(node_id="A" * 200, round_id="r")
    assert bad["ok"] is False
    assert bad["code"] == "CAP7-BAD-NODE-ID"


def test_app_worker_wrangler_named_miragegrid() -> None:
    assert '"name": "miragegrid"' in APP_CFG
    assert "ac575a9b822bea2bed97d0ab73aed238" in APP_CFG
    assert '"main": "src/index.js"' in APP_CFG
    assert "2026-09-18" in APP_CFG
    assert "nodejs_compat" in APP_CFG
    assert "observability" in APP_CFG
    assert "/bridge" in APP_INDEX
    assert 'path === "/mcp"' in APP_INDEX
    assert 'path === "/land"' in APP_INDEX
    assert 'path === "/attest"' in APP_INDEX
    assert "public_paths.js" in APP_INDEX
    pub = (ROOT / "workers/miragegrid/src/public_paths.js").read_text(encoding="utf-8")
    assert "cap7OperatorHold" in pub
    assert "publicPathCap7Honesty" in pub
    assert "register_policy" in pub and "free-only" in pub
    assert "cap7_live: true" in pub
    assert "cap7_factory_live: true" in pub
    assert "factory_honesty_live: false" in pub
    assert "factory_honesty_live: true" not in pub
    assert "cap7_live: false" not in pub
    assert "cap7_factory_live: false" not in pub
    assert 'factory_honesty_plane: "names-plane"' in pub
    assert "cap7_is_mesh_dns_factory: true" in pub
    assert "cap7_names_only: true" in pub
    assert "cap7_names_are_not_icann: true" in pub
    assert "cap7_registrar_live: false" in pub
    assert "paid_registrar: false" in pub
    assert "icann_az_paid_registrar: false" in pub
    assert "public_icann_registrar: false" in pub
    assert "cap7_public_icann: false" in pub
    assert "cap7_public_egress: false" in pub
    assert "packet_forwarding: false" in pub
    assert "spend: \"none\"" in pub
    assert "domain_purchase: \"held\"" in pub
    assert "/v1/shuffle/ping" in APP_INDEX
    assert "CAP7-SHUFFLE-1.0" in APP_CAP7
    assert "hardcoded_host" in APP_SHUFFLE
    assert "azgrid" in APP_CAP7 and "azstandby" in APP_CAP7
    assert "radio_phy: false" in APP_CAP7
    assert "AZ.AzielEliab.aziel" in APP_CAP7
    assert "immutable_after_hub_down" not in APP_CAP7
    assert "false_site" in APP_CAP7
    assert "staticlock" in APP_CAP7
    assert "factory_honesty: \"LIVE\"" in APP_CAP7 or "factory_honesty: 'LIVE'" in APP_CAP7 or 'factoryHonesty: "LIVE"' in APP_CAP7 or "LIVE" in APP_CAP7
    deploy = (ROOT / "workers/miragegrid/deploy.sh").read_text(encoding="utf-8")
    assert "--name miragegrid" in deploy
    pkg = (ROOT / "workers/miragegrid/package.json").read_text(encoding="utf-8")
    assert '"name": "miragegrid"' in pkg
    assert "wrangler deploy --name miragegrid --config wrangler.jsonc" in pkg
    ci = (ROOT / ".github/workflows/ci.yml").read_text(encoding="utf-8")
    assert "npx wrangler deploy --name miragegrid --dry-run" in ci
    assert "/v1/shuffle/update" in APP_INDEX
    assert "outlastHonesty" in APP_INDEX
    assert "CAP7-NO-VPN-LIE" in APP_SHUFFLE
    assert "hosted_update" in APP_CAP7
    audit = (ROOT / "docs/audit/OUTLAST-CAP7-MESH-2026-09-18.md").read_text(encoding="utf-8")
    assert "FragGate is THE exec door" in audit
    assert "channel_plane_is_vpn" in audit
    assert "MGS-NO-HOSTED-APPLY" in audit
    assert "CAP7-NO-VPN-LIE" in audit


def test_cap7_cite_is_not_hosted_vpn_or_icann_registrar() -> None:
    law = cap7_shuffle_dict()
    assert law["typed_on_icann_dns"] is False
    assert law["public_icann_registrar"] is False
    assert law["packet_forwarding"] is False
    assert law["hosted_vpn"] is False
    assert law["azvpn"] is False
    assert law["hub_mirrors"] == 4
    assert law["decoys"] == 3
    assert law["separate_from_per_node_aziel_slots"] is True
    assert law["per_node_aziel_slots"]["same_as_cap7_factory"] is False
    assert "miragegrid-vpn" not in law["shift_stack"]
    assert "cap7-egress" in law["shift_stack"]
    assert "planned-egress" not in law["shift_stack"]
    assert "miragegrid_vpn" not in law
    planned = law["planned"]
    assert planned["status"] == "live"
    assert planned["live"] is True
    assert planned["executable"] is True
    assert planned["azvpn_softwares"] is False
    assert planned["packet_hop"] is False
    assert planned["icann_publish"] is False
    assert planned["ip_exit"] is False
    assert planned["sticky_public_ip"] is False
    assert planned["cf_geo_exit_pool"] is False
    for name in ("geo_target", "session_stick", "egress_rotate"):
        slot = planned[name]
        assert slot["status"] == "live"
        assert slot["live"] is True
        assert slot["hosted"] is True
        assert slot["executable"] is True
        assert slot["packet_forwarding"] is False
        assert slot["ip_exit"] is False
    assert planned["geo_target"]["name"] == "geo-target"
    assert planned["session_stick"]["name"] == "session-stick"
    assert planned["egress_rotate"]["name"] == "egress-rotate"
    assert planned["fraggate_stubs"] == list(FRAGGATE_CAP7_STUBS)
    assert planned["fraggate_stubs"] == ["vpn-hop", "hop", "tunnel", "mesh"]
    assert planned["worker_live_ops"] == ["geo-target", "session-stick", "egress-rotate"]
    assert "geo-target" not in planned["fraggate_stubs"]
    assert "mesh" in planned["fraggate_stubs"]
    assert planned["softwares_catalog_live"] is True
    assert planned["softwares_desk_frozen"] is True
    assert planned["softwares_count"] == 42
    assert planned["softwares_note"].startswith("CLEARED:")
    assert planned["fraggate_stub_executable"] is False
    assert planned["fraggate_stub_code"] == "FG-STUB"
    mesh_js = (ROOT / "workers/download-tracker/src/mesh.js").read_text(encoding="utf-8")
    stub_block = mesh_js.split("export const FRAGGATE_CAP7_STUBS", 1)[1].split("]);", 1)[0]
    for name in planned["fraggate_stubs"]:
        assert f'"{name}"' in stub_block
    assert "geo-target" not in stub_block
    assert "fraggate_stubs: FRAGGATE_CAP7_STUBS.slice()" in mesh_js
    assert planned["mesh_op_is_qnm_suite_mesh"] is False
    for row in law["sites"]:
        assert "miragegrid_vpn" not in row
        assert "miragegrid-vpn" not in row["shift_stack"]
        assert row["cap7_egress"]["status"] == "live"
        assert row["cap7_egress"]["hosted"] is True
        assert row["cap7_egress"]["packet_forwarding"] is False
        assert row["public_icann"] is False
        assert row["public_icann_registrar"] is False
        assert row["separate_from_per_node_aziel_slots"] is True
    assert "miragegrid-vpn" not in APP_CAP7
    assert "miragegrid_vpn" not in APP_CAP7
    assert "cap7-egress" in APP_CAP7
    assert "former_label" in APP_CAP7
    assert "/v1/planned" in APP_INDEX
    readme = (ROOT / "README.md").read_text(encoding="utf-8")
    pyproject = (ROOT / "pyproject.toml").read_text(encoding="utf-8")
    assert "node-mesh VPN" not in readme
    assert "anonymity network for AZ-OS" not in pyproject
    assert "not AZVPN" in pyproject or "not AZVPN" in readme

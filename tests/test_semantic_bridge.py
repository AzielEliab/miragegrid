"""SEMANTIC-BRIDGE-1.0 honesty: empty vs claimed, no hub resolve, not ICANN.

Author: Aziel Eliab only.
"""

from __future__ import annotations

import hashlib
from pathlib import Path

from miragegrid.az_generator import MeshDnsZone, PUBLIC_HOST_PAIR
from miragegrid.mesh import mesh_law_dict
from miragegrid.semantic_bridge import (
    CORPUS_HUB,
    CROSS_NETWORK_SURVIVAL,
    DESIGN_HUBS,
    FIRST_CLAIM_NAME,
    PERSON_ID,
    PREFERRED_PUBLIC_PAIR,
    SEMANTIC_BRIDGE_SPEC,
    build_bridge_registry,
    cap7_bridge_cite,
    design_pack_sha256,
    hosted_bridge_document,
    refuse_azg_icann_publish,
    refuse_fifth_product,
    refuse_hub_resolution,
    refuse_invent_first_flag_https,
    refuse_need_canonical_hub,
    refuse_need_tip,
    refuse_public_dns_claim,
    semantic_bridge_dict,
)


ROOT = Path(__file__).resolve().parents[1]
TIP = hashlib.sha256(b"mesh-tip-survival").hexdigest()
PACK = hashlib.sha256(b"design-pack-azieleliab").hexdigest()


def _assert_mesh_entry_law(row: dict) -> None:
    assert row["canonical_hub"] in {
        "https://www.azieleliab.com/",
        "https://www.azielcorpuslibrary.net/",
        "https://godlock.uk/",
        "https://hedidntjump.com/",
    }
    assert row["tip"] and len(row["tip"]) == 64
    assert row["tip"] == row["tip_sha256"]
    assert row["public_icann"] is False
    assert row["name_may_change"] is True
    assert row["fifth_product"] is False
    assert row["person"]["@id"] == PERSON_ID
    assert row["resolves_to_hub"] is False


def test_law_stamp_public_icann_false_and_person() -> None:
    law = semantic_bridge_dict()
    assert law["spec"] == SEMANTIC_BRIDGE_SPEC
    assert law["public_icann"] is False
    assert law["resolves_to_hub"] is False
    assert law["name_may_change"] is True
    assert law["first_flag"] == "www.survivalnetwork.aziel"
    assert law["public_index_suffix"] == ".aziel"
    assert law["suffix_order"] == [".aziel", "pivot"]
    assert law["public_host_pair"] == PUBLIC_HOST_PAIR
    assert law["preferred_public_pair"] == list(PREFERRED_PUBLIC_PAIR)
    assert law["fifth_product"] is False
    assert law["person"]["@id"] == PERSON_ID
    assert law["cross_network_survival"] == CROSS_NETWORK_SURVIVAL
    assert law["growth"] == "Growth-ON"
    assert law["reexpand"] == "archive-not-index"
    cite = cap7_bridge_cite()
    assert cite["public_icann"] is False
    assert cite["resolves_to_hub"] is False
    assert cite["design_of"]["azcorpus"] == CORPUS_HUB
    assert cite["design_of"]["azlibrary"] == CORPUS_HUB
    assert all(row["design_of"] and row["resolves_to_hub"] is False for row in cite["designs"])
    assert cite["cite"].endswith("/v1/mesh/az-generator")
    assert cite["access"]["aznet"] is True
    assert cite["access"]["azbrowser"] is True
    mesh = mesh_law_dict()
    assert mesh["semantic_bridge"]["spec"] == SEMANTIC_BRIDGE_SPEC
    assert mesh["semantic_bridge"]["public_icann"] is False


def test_public_registry_has_no_az_domain_icann_key() -> None:
    import re

    from miragegrid.sidenet import sidenet_dict

    bad = re.compile(r"^az_domains?_public_icann$")

    def walk(value):
        if isinstance(value, dict):
            for key, item in value.items():
                assert bad.match(str(key)) is None, key
                walk(item)
        elif isinstance(value, list):
            for item in value:
                walk(item)

    door = build_bridge_registry([])
    assert door["internet_reaches"] == "hub-websites"
    assert "azcorpus.az" not in door["names"]
    assert "azcorpus.aziel" in door["names"]
    walk(door)
    walk(hosted_bridge_document())
    walk(sidenet_dict())
    shown = build_bridge_registry(
        [{"name": "az.azieleliab.az", "design_of": "https://www.azieleliab.com/"}]
    )
    label = shown["names"]["az.azieleliab.az"]
    assert label["public_icann"] is False
    assert label["icann"] is False
    assert label["honesty"] != "LIVE"


def test_empty_cap7_is_slot_empty_list() -> None:
    empty = build_bridge_registry([])
    assert empty["ok"] is True
    assert empty["code"] == "BRIDGE-EMPTY"
    assert empty["honesty"] == "empty-cap-7"
    assert empty["slots"] == []
    assert empty["claimed"] == 0
    assert empty["invented_first_flag_https"] is False
    assert empty["public_icann"] is False
    assert FIRST_CLAIM_NAME not in empty["names"]
    assert "azcorpus.aziel" in empty["names"]
    assert "azlibrary.aziel" in empty["names"]
    assert "azcorpus.az" not in empty["names"]
    corpus = empty["names"]["azcorpus.aziel"]
    library = empty["names"]["azlibrary.aziel"]
    assert corpus["status"] == "named-mesh-site"
    assert corpus["public_icann"] is False
    assert corpus["download_open"] is True
    assert corpus["upload_auth"] == "none"
    assert corpus["canonical_hub"] == CORPUS_HUB
    assert corpus["design_of"] == CORPUS_HUB
    assert corpus["resolves_to_hub"] is False
    assert corpus["fifth_product"] is False
    assert corpus["name_may_change"] is True
    assert corpus["tip"] == design_pack_sha256("azcorpus")
    assert corpus["tip"] == corpus["tip_sha256"]
    _assert_mesh_entry_law(corpus)
    _assert_mesh_entry_law(library)
    assert corpus["design_pack"]["url"].endswith("/design-packs/azcorpus.json")
    assert corpus["design_pack"]["sha256"] == design_pack_sha256("azcorpus")
    assert library["upload_auth"] == "token"
    assert library["upload_plane"] == "plane-a"
    assert library["download_open"] is True
    assert library["canonical_hub"] == CORPUS_HUB
    assert library["fifth_product"] is False
    assert "https-gateway" not in {corpus["status"], library["status"]}
    hosted = hosted_bridge_document()
    assert hosted["claimed"] == 0
    assert hosted["slots"] == []
    assert hosted["code"] == "BRIDGE-EMPTY"
    assert set(hosted["names"]) == {"azcorpus.aziel", "azlibrary.aziel"}
    assert FIRST_CLAIM_NAME not in hosted["names"]
    assert hosted["design_packs"]["azcorpus"]["sha256"] == design_pack_sha256("azcorpus")
    assert hosted["design_packs"]["azlibrary"]["sha256"] == design_pack_sha256("azlibrary")


def test_inventing_first_flag_https_refuses() -> None:
    fake = build_bridge_registry([], invent_first_flag=True)
    assert fake["ok"] is False
    assert fake["code"] == "BRIDGE-NO-INVENT-HTTPS"
    assert refuse_invent_first_flag_https()["code"] == "BRIDGE-NO-INVENT-HTTPS"
    unhosted_https = build_bridge_registry(
        [
            {
                "name": FIRST_CLAIM_NAME,
                "public_host": True,
                "status": "https-gateway",
                "tip_sha256": TIP,
                "design_of": "https://www.azieleliab.com/",
            }
        ]
    )
    # public pair without a real gateway URL is claimed-unhosted, not live HTTPS
    assert unhosted_https["ok"] is True
    row = unhosted_https["names"][FIRST_CLAIM_NAME]
    assert row["status"] == "claimed-unhosted"
    assert "public_gateway_url" not in row
    assert row["icann"] is False
    assert row["resolves_to_hub"] is False
    _assert_mesh_entry_law(row)
    assert build_bridge_registry([{"name": "orphan.az", "tip_sha256": TIP}])["code"] == "BRIDGE-NEED-CANONICAL-HUB"
    assert build_bridge_registry(
        [{"name": "orphan.az", "design_of": "https://godlock.uk/"}]
    )["code"] == "BRIDGE-NEED-TIP"
    assert build_bridge_registry(
        [
            {
                "name": "orphan.az",
                "tip_sha256": TIP,
                "design_of": "https://godlock.uk/",
                "fifth_product": True,
            }
        ]
    )["code"] == "BRIDGE-NO-FIFTH-PRODUCT"
    assert refuse_need_canonical_hub()["code"] == "BRIDGE-NEED-CANONICAL-HUB"
    assert refuse_need_tip()["code"] == "BRIDGE-NEED-TIP"
    assert refuse_fifth_product()["code"] == "BRIDGE-NO-FIFTH-PRODUCT"


def test_claimed_names_listed_honestly_with_design_provenance() -> None:
    claimed = build_bridge_registry(
        [
            {
                "name": "www.survivalnetwork.az",
                "public_host": True,
                "public_gateway_url": "https://gateway.example.workers.dev/sn",
                "tip_sha256": TIP,
                "design_pack_sha256": PACK,
                "design_of": "https://www.azieleliab.com/",
                "access": "https-gateway",
            },
            {
                "name": "mesh-only-three.az",
                "public_host": False,
                "tip_hash": hashlib.sha256(b"mesh-only").hexdigest(),
                "design_of": "godlock.uk",
                "access": "azbrowser",
            },
        ]
    )
    assert claimed["ok"] is True
    assert claimed["code"] == "BRIDGE-OK"
    assert claimed["honesty"] == "claimed"
    assert claimed["claimed"] == 2
    first = claimed["names"]["www.survivalnetwork.az"]
    assert first["status"] == "https-gateway"
    assert first["tip_sha256"] == TIP
    assert first["design_pack_sha256"] == PACK
    assert first["public_gateway_url"] == "https://gateway.example.workers.dev/sn"
    assert first["access"] == "https-gateway"
    assert first["icann"] is False
    assert first["design_of"] == "https://www.azieleliab.com/"
    assert first["canonical_hub"] == "https://www.azieleliab.com/"
    assert first["resolves_to_hub"] is False
    assert first["name_may_change"] is True
    assert first["tip"] == TIP
    _assert_mesh_entry_law(first)
    mesh = claimed["names"]["mesh-only-three.az"]
    assert mesh["status"] == "mesh-only"
    assert mesh["access"] == "azbrowser"
    assert mesh["design_of"] == "https://godlock.uk/"
    assert mesh["canonical_hub"] == "https://godlock.uk/"
    assert "public_gateway_url" not in mesh
    assert mesh["resolves_to_hub"] is False
    _assert_mesh_entry_law(mesh)
    for row in claimed["names"].values():
        _assert_mesh_entry_law(row)


def test_refuse_hub_resolution_and_icann_publish() -> None:
    assert refuse_public_dns_claim()["code"] == "BRIDGE-NO-PUBLIC-DNS"
    assert refuse_azg_icann_publish()["code"] == "BRIDGE-NO-ICANN-PUBLISH"
    assert refuse_hub_resolution()["code"] == "BRIDGE-NO-HUB-RESOLVE"
    doors = build_bridge_registry([], public_icann=True)
    assert doors["ok"] is True
    assert doors["internet_reaches"] == "hub-websites"
    assert doors["hub_site_public_icann"] is True
    assert "az_domain_public_icann" not in doors
    assert doors["cap7_typed_on_icann_dns"] is False
    assert build_bridge_registry([], icann_publish=True)["code"] == "BRIDGE-NO-ICANN-PUBLISH"
    assert build_bridge_registry([], cctld_purchase=True)["code"] == "BRIDGE-NO-ICANN-PUBLISH"
    allowed = build_bridge_registry([], resolve_to_hub=True)
    assert allowed["ok"] is True
    assert allowed["resolves_to_hub"] is True
    cname = build_bridge_registry(
        [
            {
                "name": "www.survivalnetwork.az",
                "public_gateway_url": "https://www.azieleliab.com/",
                "public_host": True,
                "tip_sha256": TIP,
            }
        ]
    )
    assert cname["ok"] is True
    paired = cname["names"]["www.survivalnetwork.az"]
    assert paired["resolves_to_hub"] is True
    assert paired["internet_reachable"] is False
    assert paired["canonical_hub"] == "https://www.azieleliab.com/"
    flag = build_bridge_registry(
        [{"name": "azgrid.az", "public_icann": True, "design_of": "https://godlock.uk/", "tip_sha256": TIP}]
    )
    assert flag["code"] == "CAP7-NOT-ICANN-DNS"
    hub_name = build_bridge_registry([{"name": "azieleliab.com"}])
    assert hub_name["ok"] is True
    assert hub_name["names"]["azieleliab.com"]["status"] == "hub-website"
    assert hub_name["names"]["azieleliab.com"]["hub_site_public_icann"] is True
    assert hub_name["names"]["azieleliab.com"]["hub_site_internet_reachable"] is True
    assert hub_name["names"]["azieleliab.com"]["public_icann"] is False
    assert hub_name["names"]["azieleliab.com"]["icann"] is False
    assert hub_name["names"]["azieleliab.com"]["honesty"] != "LIVE"
    assert hub_name["names"]["azieleliab.com"]["cap7"] is False


def test_zone_bridge_registry_does_not_map_to_hubs() -> None:
    zone = MeshDnsZone("node-03")
    zone.publish(
        name="www.survivalnetwork.az",
        tip_hash=TIP,
        design_of="https://www.azielcorpuslibrary.net/",
        design_pack_sha256=PACK,
        public_gateway_url="https://pair.example.workers.dev/a",
    )
    zone.publish(
        name="mesh-only-three.az",
        tip_hash=hashlib.sha256(b"m3").hexdigest(),
        design_of="https://godlock.uk/",
    )
    doc = zone.bridge_registry()
    assert doc["ok"] is True
    assert doc["public_icann"] is False
    assert "www.survivalnetwork.az" in doc["names"]
    first = doc["names"]["www.survivalnetwork.az"]
    assert first["resolves_to_hub"] is False
    assert first["design_of"] == "https://www.azielcorpuslibrary.net/"
    assert first["canonical_hub"] == "https://www.azielcorpuslibrary.net/"
    assert first["tip"] == TIP
    assert first["public_gateway_url"].startswith("https://pair.example.workers.dev/")
    assert first["public_gateway_url"] != "https://www.azielcorpuslibrary.net/"
    _assert_mesh_entry_law(first)
    _assert_mesh_entry_law(doc["names"]["mesh-only-three.az"])
    labels = {row["label"] for row in DESIGN_HUBS}
    assert labels == {"azieleliab", "azielcorpuslibrary", "godlock", "hedidntjump"}
    assert "azcorpus.aziel" in doc["names"]
    assert doc["names"]["azcorpus.aziel"]["fifth_product"] is False
    assert doc["fifth_product"] is False


def test_preferred_pair_bumps_generic_public_hosts() -> None:
    zone = MeshDnsZone("node-pref")
    zone.publish(name="a.az")
    zone.publish(name="b.az")
    assert zone.public_hosts() == ["a.az", "b.az"]
    zone.publish(
        name="azcorpus.az",
        tip_hash=TIP,
        design_of=CORPUS_HUB,
        public_gateway_url="https://pair.example.workers.dev/corpus",
    )
    assert "azcorpus.az" in zone.public_hosts()
    assert len(zone.public_hosts()) == PUBLIC_HOST_PAIR
    zone.publish(
        name="azlibrary.az",
        tip_hash=PACK,
        design_of=CORPUS_HUB,
        public_gateway_url="https://pair.example.workers.dev/library",
    )
    assert set(zone.public_hosts()) == {"azcorpus.az", "azlibrary.az"}
    preferred = MeshDnsZone("node-pref-first")
    preferred.publish(name="azcorpus.az")
    preferred.publish(name="azlibrary.az")
    assert preferred.public_hosts() == ["azcorpus.az", "azlibrary.az"]
    doc = preferred.bridge_registry()
    assert doc["claimed"] == 2
    assert doc["names"]["azcorpus.az"]["upload_auth"] == "none"
    assert doc["names"]["azlibrary.az"]["upload_auth"] == "token"
    assert doc["names"]["azcorpus.az"]["canonical_hub"] == CORPUS_HUB


def test_docs_do_not_pair_az_doors_with_icann_flags() -> None:
    """AZ.*.AZ, a lowercase .az display, or a .az door plus an ICANN claim fails outside a withdrawing correction.

    The pardon is the correction in the same section that names the claim.
    A later unrelated correction does not pardon it. README files and SKILL.md
    are included. No git history is required.
    """
    import re

    display = re.compile(r"AZ\.[A-Za-z0-9]+\.AZ\b")
    lower_display = re.compile(r"\baz\.[a-z0-9]+\.az\b")
    table_name = re.compile(r"(?<![\w.])az(?:corpus|library)\.az(?!iel)\b")
    door = re.compile(r"AZ\.[A-Za-z0-9]+\.AZ\b|AZ[- ]domain|(?<![\w.])\.az(?!iel)\b|\baz\.[a-z0-9]+\.az\b", re.I)
    flag = re.compile(
        r"(?<!hub_site_)public_icann:\s*`?true`?|(?<!hub_site_)resolves_to_hub:\s*`?true`?|honesty:\s*`?LIVE`?",
        re.I,
    )
    negation = re.compile(r"\b(withdrawn|never|not)\b", re.I)

    def spans(lines: list[str]) -> list[tuple[int, int]]:
        found: list[tuple[int, int]] = []
        index = 0
        while index < len(lines):
            if lines[index].startswith("Correction 2026-12-17"):
                start = index
                index += 1
                while index < len(lines) and lines[index].strip():
                    index += 1
                found.append((start, index))
            else:
                index += 1
        return found

    def inside(index: int, blocks: list[tuple[int, int]]) -> bool:
        return any(start <= index < end for start, end in blocks)

    def paragraph(lines: list[str], index: int) -> tuple[int, int]:
        start = index
        while start > 0 and lines[start - 1].strip():
            start -= 1
        end = index
        while end + 1 < len(lines) and lines[end + 1].strip():
            end += 1
        return start, end

    def section_end(lines: list[str], index: int) -> int:
        for cursor in range(index + 1, len(lines)):
            if lines[cursor].startswith("#"):
                return cursor
        return len(lines)

    def corrections_after(index: int, blocks: list[tuple[int, int]], limit: int) -> list[str]:
        texts: list[str] = []
        for start, end in blocks:
            if index < start < limit:
                texts.append("\n".join(lines[start:end]))
        return texts

    def withdraws_name(block: str, token: str) -> bool:
        named = token in block or "AZ.*.AZ" in block or "az.*.az" in block
        return named and negation.search(block) is not None and "mesh-only" in block

    def withdraws_pairing(block: str) -> bool:
        return negation.search(block) is not None and flag.search(block) is not None and (
            "mesh-only" in block or "AZ-domain" in block or ".az" in block
        )

    paths = sorted((ROOT / "docs").rglob("*.md"))
    paths.extend(sorted(ROOT.rglob("README.md")))
    skill = ROOT / "SKILL.md"
    if skill.exists():
        paths.append(skill)
    for path in paths:
        rel = path.relative_to(ROOT).as_posix()
        lines = path.read_text(encoding="utf-8").splitlines()
        blocks = spans(lines)
        for start, end in blocks:
            block = "\n".join(lines[start:end])
            if door.search(block) and flag.search(block) and negation.search(block) is None:
                raise AssertionError((rel, start + 1, "correction restates a positive AZ-domain ICANN claim"))
            for line in lines[start:end]:
                if re.search(r"AZ[- ]domain", line, re.I) and re.search(
                    r"(?<!hub_site_)public_icann:\s*`?true`?", line, re.I
                ):
                    if negation.search(line) is None:
                        raise AssertionError((rel, start + 1, "correction restates a positive AZ-domain ICANN claim", line.strip()))
        seen_paragraphs: set[int] = set()
        for index, line in enumerate(lines):
            if inside(index, blocks):
                continue
            limit = section_end(lines, index)
            later = corrections_after(index, blocks, limit)
            if display.search(line) or lower_display.search(line):
                token = display.search(line).group(0) if display.search(line) else lower_display.search(line).group(0)
                assert any(withdraws_name(block, token) for block in later), (rel, index + 1, line.strip())
            if table_name.search(line):
                token = table_name.search(line).group(0)
                assert any(withdraws_name(block, token) for block in later), (rel, index + 1, line.strip())
            if door.search(line) and flag.search(line):
                assert any(withdraws_pairing(block) for block in later), (rel, index + 1, line.strip())
            start, _end = paragraph(lines, index)
            if start in seen_paragraphs:
                continue
            seen_paragraphs.add(start)
            chunk = [lines[i] for i in range(start, _end + 1) if not inside(i, blocks)]
            if any(door.search(bit) for bit in chunk) and any(flag.search(bit) for bit in chunk):
                assert any(withdraws_pairing(block) for block in corrections_after(start, blocks, section_end(lines, start))), (
                    rel,
                    start + 1,
                    "pairing split across lines",
                )


def test_docs_and_worker_surfaces_exist() -> None:
    law = (ROOT / "docs" / "SEMANTIC-BRIDGE-1.0.md").read_text(encoding="utf-8")
    assert "SEMANTIC-BRIDGE-1.0" in law
    assert "public_icann" in law
    assert "resolves_to_hub" in law
    assert "design_of" in law
    assert "canonical_hub" in law
    assert "azcorpus" in law
    assert "azlibrary" in law
    assert "design-packs" in law
    assert "fifth public product" in law or "fifth product" in law
    assert "relocatable" in law
    assert "https://www.azieleliab.com/" in law
    assert "https://hedidntjump.com/" in law
    assert "Growth-ON" in law
    assert "CROSS-NETWORK-SURVIVAL" in law
    assert "Visible 15:20 identity-lock HTML" in law
    assert "opens azieleliab.com" in law
    home = (ROOT / "workers" / "download-tracker" / "src" / "homepage.js").read_text(encoding="utf-8")
    assert "15:20" not in home
    js = (ROOT / "workers" / "download-tracker" / "src" / "bridge.js").read_text(encoding="utf-8")
    assert "SEMANTIC-BRIDGE-1.0" in js
    assert "resolves_to_hub: false" in js
    index = (ROOT / "workers" / "download-tracker" / "src" / "index.js").read_text(encoding="utf-8")
    assert "/llms.txt" in index
    assert "/ai.txt" in index
    assert "/v1/bridge" in index
    assert "design-packs" in index
    toml = (ROOT / "workers" / "download-tracker" / "wrangler.toml").read_text(encoding="utf-8")
    assert "/llms.txt" in toml
    assert "/bridge.json" in toml
    assert "/design-packs" in toml

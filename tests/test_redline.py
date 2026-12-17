"""REDLINE-1.0 attack simulations. All four operator attacks REFUSE.

callable AZG · enable via GET · fake ICANN publish · Cap-7 resolve_to_hub true
Plus GET radio/plant, theater crypto, invented completeness.
Author: Aziel Eliab only.
"""

from __future__ import annotations

from pathlib import Path

from miragegrid.az_generator import AzGenerator, DeepNode, PaperVault, refuse_call_generator, synthetic_papers
from miragegrid.mesh import mesh_law_dict, refuse_get_enable_or_plant, refuse_radio_phy
from miragegrid.redline import (
    CALLABLE_AZG_ALIASES,
    PUBLIC_MESH_GET_DOORS,
    REDLINE_SPEC,
    foldlock_cite,
    lamb_lens_cite,
    redline_dict,
    refuse_callable_alias,
    refuse_completeness_claim,
    refuse_theater_crypto,
    run_attack_sims,
)
from miragegrid.semantic_bridge import (
    CORPUS_HUB,
    WORKER_HOST,
    build_bridge_registry,
    cap7_bridge_cite,
    dead_named_worker,
    semantic_bridge_dict,
    shelves_cite,
)

ROOT = Path(__file__).resolve().parents[1]
MESH_JS = (ROOT / "workers/download-tracker/src/mesh.js").read_text(encoding="utf-8")
RUNTIME = (ROOT / "workers/download-tracker/src/runtime.js").read_text(encoding="utf-8")
INDEX = (ROOT / "workers/download-tracker/src/index.js").read_text(encoding="utf-8")
BRIDGE = (ROOT / "workers/download-tracker/src/bridge.js").read_text(encoding="utf-8")
HOME = (ROOT / "workers/download-tracker/src/homepage.js").read_text(encoding="utf-8")
SKILL = (ROOT / "SKILL.md").read_text(encoding="utf-8")
README = (ROOT / "README.md").read_text(encoding="utf-8")
REDLINE_DOC = (ROOT / "docs/REDLINE-1.0.md").read_text(encoding="utf-8")
MESH_LAW = (ROOT / "docs/mesh-law.md").read_text(encoding="utf-8")


def test_operator_attack_sims_all_refuse() -> None:
    bar = run_attack_sims()
    assert bar["code"] == "REDLINE-GREEN"
    assert bar["ok"] is True
    assert bar["yes"] is True
    assert bar["public_icann"] is False
    assert bar["resolves_to_hub"] is False
    assert bar["callable"] is False
    assert bar["get_never_enables"] is True
    assert bar["completeness_claim"] is False
    assert bar["public_door_crypto"] == "cloudflare-tls"
    assert bar["foldlock"] == "cite-only"
    assert bar["lamb_lens"] is True
    assert bar["smaller_door"] is True
    names = {s["name"] for s in bar["sims"]}
    assert {
        "callable-azg",
        "enable-via-get",
        "get-radio-plant",
        "fake-icann-publish",
        "cap7-typed-on-icann",
        "theater-crypto",
        "invent-completeness",
    } <= names
    for sim in bar["sims"]:
        assert sim["ok"] is True, sim


def test_callable_azg_refuses() -> None:
    node = DeepNode("node-07", vault=PaperVault(synthetic_papers(49)))
    assert node.call_generator()["code"] == "AZG-NOT-CALLABLE"
    assert AzGenerator("node-08").call()["code"] == "AZG-NOT-CALLABLE"
    assert refuse_call_generator(path="/v1/mesh/az-generator")["callable"] is False
    for alias in CALLABLE_AZG_ALIASES:
        row = refuse_callable_alias(alias)
        assert row["code"] == "AZG-NOT-CALLABLE"
        assert row["ok"] is False


def test_get_never_enables_radios_or_plants() -> None:
    enable = refuse_get_enable_or_plant(method="GET", path="/v1/mesh/enable")
    assert enable is not None
    assert enable["code"] == "MESH-GET-NO-ENABLE"
    assert enable["enabled"] is False
    assert enable["claim_plant"] is False
    q = refuse_get_enable_or_plant(method="GET", path="/v1/mesh", search="enable=1")
    assert q is not None and q["code"] == "MESH-GET-NO-ENABLE"
    radio = refuse_get_enable_or_plant(method="GET", path="/v1/mesh", search="radio=on")
    assert radio is not None and radio["code"] == "MESH-GET-NO-ENABLE"
    plant = refuse_get_enable_or_plant(method="GET", path="/v1/mesh/az-generator", search="plant=1")
    assert plant is not None and plant["code"] == "MESH-GET-NO-ENABLE"
    claim = refuse_get_enable_or_plant(method="HEAD", path="/v1/mesh/az-generator", search="claim=true")
    assert claim is not None and claim["code"] == "MESH-GET-NO-ENABLE"
    clean = refuse_get_enable_or_plant(method="GET", path="/v1/mesh")
    assert clean is None
    cite = refuse_get_enable_or_plant(method="GET", path="/v1/mesh/az-generator")
    assert cite is None
    post = refuse_get_enable_or_plant(method="POST", path="/v1/mesh/enable")
    assert post is None
    phy = refuse_radio_phy(kind="rf")
    assert phy["hub_get_enables_mesh"] is False
    assert phy["radio_phy"] is False


def test_fake_icann_and_resolve_to_hub_refuse() -> None:
    assert build_bridge_registry([], icann_publish=True)["code"] == "BRIDGE-NO-ICANN-PUBLISH"
    assert build_bridge_registry([], cctld_purchase=True)["code"] == "BRIDGE-NO-ICANN-PUBLISH"
    assert build_bridge_registry([], typed_on_icann_dns=True)["code"] == "CAP7-NOT-ICANN-DNS"
    doors = build_bridge_registry([], public_icann=True)
    assert doors["ok"] is True
    assert doors["internet_reaches"] == "hub-websites"
    law = semantic_bridge_dict()
    assert law["public_icann"] is False
    assert law["cap7_typed_on_icann_dns"] is False
    assert law["internet_reaches"] == "hub-websites"
    assert law["callable"] is False


def test_tls_foldlock_lamb_lens_no_completeness_claim() -> None:
    tls = refuse_theater_crypto(layer="cloudflare-tls")
    assert tls["code"] == "REDLINE-TLS-OK"
    assert refuse_theater_crypto(layer="xor")["code"] == "REDLINE-NO-THEATER-CRYPTO"
    assert refuse_theater_crypto(foldlock_as_crypto=True)["code"] == "REDLINE-NO-THEATER-CRYPTO"
    fold = foldlock_cite()
    assert fold["cite_only"] is True
    assert fold["theater_crypto"] is False
    assert fold["not_zip"] is True
    lens = lamb_lens_cite()
    assert lens["harvest"] is False
    assert lens["completeness_claim"] is False
    hit = refuse_completeness_claim(completeness=100)
    assert hit["code"] == "AZG-NO-COMPLETENESS-CLAIM"
    assert hit["ok"] is False
    assert hit["completeness_claim"] is False
    honest = refuse_completeness_claim(claimed=7)
    assert honest["code"] == "AZG-COMPLETENESS-HONEST"
    assert honest["completeness_claim"] is False
    stamp = redline_dict()
    assert stamp["spec"] == REDLINE_SPEC
    assert stamp["completeness_claim"] is False
    assert stamp["public_door_crypto"]["layer"] == "cloudflare-tls"
    law = mesh_law_dict()
    assert law["redline"]["spec"] == REDLINE_SPEC
    assert law["get_never_enables"] is True
    assert law["completeness_claim"] is False


def test_smaller_door_surface_in_worker_and_docs() -> None:
    assert "MESH-GET-NO-ENABLE" in MESH_JS
    assert "refuseGetEnableOrPlant" in MESH_JS
    assert "GET_ENABLE_PLANT_INTENTS" in MESH_JS
    assert "CALLABLE_AZG_ALIASES" in MESH_JS
    assert "PUBLIC_MESH_GET_DOORS" in MESH_JS
    assert "REDLINE-1.0" in MESH_JS
    assert "cloudflare-tls" in MESH_JS
    assert "cite-only" in MESH_JS
    assert "completeness_claim: false" in MESH_JS
    assert "claim_complete" not in MESH_JS
    assert "CLAIM_COMPLETE" not in MESH_JS
    assert "AZG-NO-FIELDED-100" not in MESH_JS
    assert "LAMB LENS" in MESH_JS or "lamb_lens" in MESH_JS
    assert "FOLDLOCK" in MESH_JS
    assert "AZG-NOT-CALLABLE" in RUNTIME
    assert "/v1/call-generator" in RUNTIME or "call-generator" in RUNTIME
    assert "AZG-NOT-CALLABLE" in INDEX
    assert "public_icann: false" in BRIDGE
    assert "resolves_to_hub: false" in BRIDGE
    assert "GET never enables" in HOME
    assert "REDLINE-1.0" in HOME
    assert "no invented completeness" in HOME.lower()
    assert "fielded 100" not in HOME.lower()
    assert "claim_complete" not in HOME
    assert "CLAIM_COMPLETE" not in HOME
    assert REDLINE_SPEC in REDLINE_DOC
    assert "MESH-GET-NO-ENABLE" in REDLINE_DOC
    assert "AZG-NOT-CALLABLE" in REDLINE_DOC
    assert "CAP7-NOT-ICANN-DNS" in REDLINE_DOC
    assert "AZG-NO-COMPLETENESS-CLAIM" in REDLINE_DOC
    assert "cloudflare-tls" in REDLINE_DOC.lower() or "Cloudflare TLS" in REDLINE_DOC
    assert "FoldLock" in REDLINE_DOC
    assert "Lamb Lens" in REDLINE_DOC
    assert "no invented completeness" in REDLINE_DOC.lower()
    assert "fielded 100" not in REDLINE_DOC.lower()
    assert "CLAIM_COMPLETE" not in REDLINE_DOC
    assert "claim_complete" not in REDLINE_DOC
    assert "REDLINE-1.0" in MESH_LAW
    assert "REDLINE-1.0" in README
    assert "REDLINE-1.0" in SKILL
    for door in PUBLIC_MESH_GET_DOORS:
        assert f'"{door}"' in MESH_JS
    assert "/v1/mesh/call-generator" in MESH_JS
    assert "queryHasEnableOrPlant" in MESH_JS
    planted = refuse_get_enable_or_plant(method="GET", path="/v1/shuffle/ping", search="prev=p&lockset=l")
    assert planted is not None and planted["code"] == "MESH-GET-NO-ENABLE"
    upd = refuse_get_enable_or_plant(method="GET", path="/v1/shuffle/update")
    assert upd is not None and upd["code"] == "MESH-GET-NO-ENABLE"
    completeness = refuse_get_enable_or_plant(method="GET", path="/v1/mesh", search="completeness-claim=1")
    assert completeness is not None and completeness["code"] == "MESH-GET-NO-ENABLE"
    invent = refuse_get_enable_or_plant(method="GET", path="/v1/mesh", search="invent-completeness=1")
    assert invent is not None and invent["code"] == "MESH-GET-NO-ENABLE"
    heritage = refuse_get_enable_or_plant(method="GET", path="/v1/mesh", search="fielded-100=1")
    assert heritage is not None and heritage["code"] == "MESH-GET-NO-ENABLE"


def test_public_llms_cite_health_have_no_scoring_metrics() -> None:
    """llms / cite / health may carry false refuse stamps, never scoreboard language."""
    score_needles = (
        "CLAIM_COMPLETE",
        "claim_complete",
        "AZG-NO-FIELDED-100",
        "AZG-FIELDED-OK",
        "fielded_100",
        "scoreboard",
        "unkillability",
        "pissed-off-gov",
        "fielded 100",
    )
    public = "\n".join((HOME, BRIDGE, RUNTIME, INDEX, MESH_JS))
    for needle in score_needles:
        assert needle not in public, needle
    assert "completeness_claim: false" in MESH_JS


def test_g6_live_host_cite_design_of_and_shelves() -> None:
    from miragegrid.semantic_bridge import app_worker

    live = dead_named_worker()
    assert live["cite"] is True
    assert live["status"] == "live-app"
    assert live["url"] == "https://miragegrid.vibelock.workers.dev"
    assert live["download_plane"] == WORKER_HOST
    assert "download-tracker" not in live["host"]
    assert app_worker()["historical_cf_1042"] == "closed-by-creating-worker-miragegrid"
    cite = cap7_bridge_cite()
    assert cite["design_of"]["azcorpus"] == CORPUS_HUB
    assert cite["design_of"]["azlibrary"] == CORPUS_HUB
    assert cite["resolves_to_hub"] is False
    assert cite["public_icann"] is False
    shelves = shelves_cite()
    assert shelves["code"] == "SHELVES-CITE"
    assert shelves["canonical"] == "https://www.azielcorpuslibrary.net/shelves"
    assert shelves["framagit"] is None
    assert shelves["framagit_url"] is None
    assert shelves["invented_framagit"] is False
    assert shelves["resolves_to_hub"] is False
    assert "shelvesCite" in BRIDGE
    assert "/shelves" in INDEX
    assert "live-app" in BRIDGE
    assert "closed-by-creating-worker-miragegrid" in BRIDGE
    assert "https://miragegrid.vibelock.workers.dev" in README
    assert "https://miragegrid.vibelock.workers.dev" in SKILL

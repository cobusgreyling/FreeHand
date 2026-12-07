"""Fork tests: ink convenience wrappers and demo packaging."""
from __future__ import annotations

import subprocess
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]


def test_ink_js_ships_next_to_pen_and_is_listed_in_index():
    web = ROOT / "src" / "freehand" / "web"
    assert (web / "ink.js").is_file()
    assert (web / "pen.js").is_file()
    index = (web / "index.html").read_text()
    assert 'src="/pen.js"' in index
    assert 'src="/ink.js"' in index
    assert index.index("/pen.js") < index.index("/ink.js")


def test_demo_vendors_match_web_sources():
    assert (ROOT / "demo" / "pen.js").read_bytes() == (ROOT / "src/freehand/web/pen.js").read_bytes()
    assert (ROOT / "demo" / "ink.js").read_bytes() == (ROOT / "src/freehand/web/ink.js").read_bytes()
    assert (ROOT / "demo" / "index.html").is_file()
    assert (ROOT / "demo" / "showcase.js").is_file()
    assert (ROOT / "demo" / "showcase.css").is_file()
    assert (ROOT / "demo" / "mark.svg").is_file()
    assert not (ROOT / "demo" / "app.js").exists()


def test_node_ink_api_suite_passes():
    script = ROOT / "tests" / "test_ink_api.js"
    run = subprocess.run(["node", str(script)], capture_output=True, text=True, check=False)
    assert run.returncode == 0, run.stdout + run.stderr
    assert "ok" in run.stdout

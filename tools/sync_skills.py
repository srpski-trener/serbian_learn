#!/usr/bin/env python3
"""Copy skills/<name>/SKILL.md (the source) to the folders where agent tools look for skills:
.claude/skills/ (Claude Code) and .agent/skills/ (Google Antigravity). Edit only skills/, then run:

    python3 tools/sync_skills.py
"""
import shutil
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
for target in (".claude/skills", ".agent/skills"):
    t = ROOT / target
    if t.exists():
        shutil.rmtree(t)
    shutil.copytree(ROOT / "skills", t)
    print("synced", target)

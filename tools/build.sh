#!/bin/sh
# Remake site/index.html from the Dec 24 preview. Run from the repo root: sh tools/build.sh
set -e
python3 tools/catalog_edits.py original/index.html site/index.html
python3 tools/motion_edits.py site/index.html site/index.html

#!/usr/bin/env bash
# Arma la skill autocontenida para Claude (dist/tutor-discursos.skill).
# El procedimiento sale de .claude/ y el conocimiento, aplanado, del vault.
set -euo pipefail
cd "$(dirname "$0")/.."
SRC=.claude
OUT=dist/tutor-discursos
sin_frontmatter() { awk 'BEGIN{n=0} /^---$/ && n<2 {n++; next} n>=2 {print}' "$1"; }

npm run --silent build:cli
rm -rf dist && mkdir -p "$OUT/scripts"
npm run --silent build:vault
node dist/.vault.mjs revisar
# Desde el vault: ensenanza.md, once-pasos.md, en-el-lugar-del-otro.md, ejemplos.md, escenas.md, referencia.md
node dist/.vault.mjs skill "$OUT"
cp "$SRC/skills/tutor-discursos/SKILL.md" "$OUT/"
cp "$SRC/skills/tutor-discursos/scripts/marco.mjs" "$OUT/scripts/"
sin_frontmatter "$SRC/skills/marco-discursos/SKILL.md" > "$OUT/marco.md"
sin_frontmatter "$SRC/skills/escena-tribunal/SKILL.md" > "$OUT/escena.md"
sin_frontmatter "$SRC/agents/segunda-lectura.md" > "$OUT/segunda-lectura.md"
sin_frontmatter "$SRC/agents/fiscal.md" > "$OUT/fiscal.md"
(cd dist && zip -qr tutor-discursos.skill tutor-discursos)
echo "dist/tutor-discursos.skill"

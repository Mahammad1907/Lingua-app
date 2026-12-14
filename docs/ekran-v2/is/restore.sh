#!/usr/bin/env bash
# Restores the V2 work folder (scratchpad) from the repo, e.g. in a fresh container.
# Usage: bash docs/ekran-v2/is/restore.sh   (run from the Lingua-app repo root)
set -euo pipefail
S="${S:-/tmp/claude-0/s/003599019786/scratchpad}"
I=docs/ekran-v2/is
mkdir -p "$S/audit" "$S/v2/out" "$S/v2/map/out" "$S/v2/map/in" "$S/v2/mock"
node scripts/audit-tasks.cjs "$S/audit" >/dev/null
cp $I/inventory.md "$S/"
cp $I/context.md $I/synth_result.json $I/judges.json $I/designs.json $I/design_*.json $I/wf_docs.js $I/wf_designers.js $I/wf_judge_synth.js "$S/v2/"
cp docs/ekran-v2/YENI_EKRANLAR_KATALOQU_V2.md docs/ekran-v2/EKRAN_MEXANIKALARI_VE_REJIMLER.md "$S/v2/out/"
for f in docs/ekran-v2/*.md; do case "$f" in *00_*|*01_*|*YENILIKLER*|*KATALOQU_V2*|*MEXANIKALARI*) ;; *) cp "$f" "$S/v2/out/";; esac; done
cp $I/map/*.cjs $I/map/*.js $I/map/*.md "$S/v2/map/"
cp $I/map/out/*.json "$S/v2/map/out/" 2>/dev/null || true
cp $I/maketler/* "$S/v2/mock/"
if [ "$S" != "/tmp/claude-0/s/003599019786/scratchpad" ]; then
  grep -rl "/tmp/claude-0/s/003599019786/scratchpad" "$S" | xargs sed -i "s#/tmp/claude-0/s/003599019786/scratchpad#$S#g"
fi
(cd "$S/v2/map" && node chunks.cjs | tail -1)
echo "restored to $S; mapped chunks: $(ls "$S/v2/map/out" | wc -l)"

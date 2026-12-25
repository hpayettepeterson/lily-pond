#!/bin/bash
# tools/beaver.sh "<query>" <name> <route> <seconds>   one picture of the beaver
cd "$(dirname "$0")/.."
P='(()=>{const b=pond.life.W.beaver;return [b.m,+b.t.toFixed(1),b.pos.toArray().map(x=>+x.toFixed(2)),+b.yaw.toFixed(2),+b.pitch.toFixed(2)]})()'
node tools/shot.mjs "$1&season=summer&weather=sun&hour=14" "out/bv-$2.png" --w ${W:-1200} --h ${H:-750} --run "pond.life.W.beaver.call('$3')" --sim "$4" --print "$P" 2>&1 | head -20

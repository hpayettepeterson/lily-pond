#!/bin/bash
# Contact sheet of all fish in clear water
cd "$(dirname "$0")/.."; for s in bass wperch sunfish; do l=.5; z=-.62; [ $s = sunfish ] && z=-.68; node tools/shot.mjs "clear=1&model=$s&len=$l&z=$z&$1" out/m-$s.png --w 1100 --h 620 & done; wait

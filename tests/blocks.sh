#!/bin/zsh
# Tests the Clubhouse blocks (#/exchange/clubhouse) in headless Chrome, with throwaway profiles, so no one's saved
# answers are touched.
#
#   tests/blocks.sh            the scenarios, then the random stress test with seeds 1 77 4242
#   tests/blocks.sh 9 31337    the scenarios, then the stress test with these seeds
#
# Needs Google Chrome and python3. Set CHROME to use another Chrome, PORT to serve on another port (default 8799).
# Screenshots of each scenario are left in a temporary folder whose path is printed at the end.
# Exits 1 if anything fails.

cd "${0:A:h}/.." || exit 1
CH="${CHROME:-/Applications/Google Chrome.app/Contents/MacOS/Google Chrome}"
PORT="${PORT:-8799}"
[[ -x "$CH" ]] || { echo "Chrome not found at $CH (set CHROME)"; exit 1; }
TMP=$(mktemp -d -t sandbox-blocks)
python3 -m http.server "$PORT" --bind 127.0.0.1 >/dev/null 2>&1 & SERVER=$!
trap 'kill $SERVER 2>/dev/null; rm -f _tb.html _bt.js; rm -rf "$TMP"/profile-*' EXIT
for n in {1..50}; do curl -s -o /dev/null "http://127.0.0.1:$PORT/" && break; sleep 0.1; done
FAIL=0

# the text of <pre id="R"> in the page Chrome ends on
result() { python3 -c "import sys,re,html;d=sys.stdin.read();m=re.search(r'<pre id=\"R\"[^>]*>(.*?)</pre>',d,re.S);print(html.unescape(m.group(1)) if m else '{\"none\":1}')"; }
dom() { "$CH" --headless=new --disable-gpu --window-size=1000,1250 --virtual-time-budget=$1 --user-data-dir="$TMP/profile-$RANDOM$RANDOM" --dump-dom "http://127.0.0.1:$PORT/_tb.html$2" 2>/dev/null | result; }

# ---------- scenarios ----------
# mk <ms to wait before reporting> <js to run once the page is up>: writes _tb.html, a copy of the site that opens on the clubhouse
mk() {
  { echo '<script>window.requestAnimationFrame=cb=>setTimeout(()=>cb(performance.now()),16);window.__e=[];addEventListener("error",e=>__e.push(e.message));location.hash="#/exchange/clubhouse";</script>'
    cat index.html
    echo "<script>setTimeout(()=>{$2;setTimeout(()=>{const q=s=>document.querySelector(s);const p=document.createElement('pre');p.id='R';p.style.display='none';p.textContent=JSON.stringify({e:__e,lit:document.querySelectorAll('.bh-chip.on').length,club:q('.bh-svg').classList.contains('club'),sop:q('.bk-sign')&&getComputedStyle(q('.bk-sign')).opacity});document.body.append(p);q('.blockhouse').scrollIntoView()},$1)},1500)</script>"
  } > _tb.html; }
# run <name> <expected club state>: reports, checks, and takes a screenshot
run() {
  local r=$(dom 45000)
  local ok=$(print -r -- "$r" | python3 -c "import sys,json;r=json.load(sys.stdin);print('ok' if 'none' not in r and not r['e'] and r['club']==('$2'=='true') else 'FAIL')")
  print -r -- "$ok  $1  $r"; [[ $ok == ok ]] || FAIL=1
  "$CH" --headless=new --disable-gpu --hide-scrollbars --window-size=1000,1250 --virtual-time-budget=45000 --user-data-dir="$TMP/profile-$RANDOM$RANDOM" --screenshot="$TMP/$1.png" "http://127.0.0.1:$PORT/_tb.html" >/dev/null 2>&1
}
DRAG="const s=document.querySelector('.bh-svg');const mv=(i,fx,fy,tx,ty)=>{const b=document.querySelector('.bk[data-i=\"'+i+'\"]'),m=s.getScreenCTM(),P=(x,y)=>({clientX:m.a*x+m.e,clientY:m.d*y+m.f,bubbles:true,button:0,pointerId:1});b.dispatchEvent(new PointerEvent('pointerdown',P(fx,fy)));s.dispatchEvent(new PointerEvent('pointermove',P(tx,ty)));s.dispatchEvent(new PointerEvent('pointerup',P(tx,ty)))};"

echo "Scenarios (screenshots in $TMP):"
mk 5000 "document.querySelector('[data-bh=knock]').click()"; run pile false   # knocked into a pile
mk 30000 "const c=k=>document.querySelector('[data-bh='+k+']').click();c('sample');setTimeout(()=>c('back'),12000);setTimeout(()=>c('sample'),14000)"; run again true   # built, taken apart, built again
mk 11000 "${DRAG}mv(10,650,262,356,262);setTimeout(()=>mv(4,600,262,304,262),2500);setTimeout(()=>mv(9,600,310,310,200),5000);setTimeout(()=>mv(7,650,340,333,120),7500)"; run hands false   # set down by hand, slightly off, to line up
mk 9000 "document.querySelector('[data-bh=sample]').click();setTimeout(()=>document.querySelector('[data-bh=back]').click(),8500)"; run blocks false   # interrupted mid-build

# ---------- stress ----------
python3 tests/stress.py || exit 1
echo "Stress test (60 random bursts per seed; held, busy, overlap, float and hidden should all be 0):"
(( $# )) || set -- 1 77 4242
for s in "$@"; do
  r=$(dom 900000 "?seed=$s")
  ok=$(print -r -- "$r" | python3 -c "import sys,json;r=json.load(sys.stdin);print('ok' if 'none' not in r and not r['e'] and not any(r[k] for k in ('held','busy','overlap','float','hidden')) else 'FAIL')")
  print -r -- "$ok  seed $s  $r"; [[ $ok == ok ]] || FAIL=1
done

(( FAIL )) && { echo "Something failed."; exit 1; }
echo "All passed."

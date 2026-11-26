// Run: node scripts/agency-embed/build.mjs
// Copies the Pattern A v2 agency page into public/agency-a/ for embedding under the site header.
import fs from 'fs'
import path from 'path'
import { fileURLToPath } from 'url'
const HERE = path.dirname(fileURLToPath(import.meta.url))
const SRC = path.join(HERE, 'src')
const OUT = path.join(HERE, '../../public/agency-a')
fs.mkdirSync(path.join(OUT, 'img'), { recursive: true })
for (const f of fs.readdirSync(path.join(SRC, 'img'))) fs.copyFileSync(path.join(SRC, 'img', f), path.join(OUT, 'img', f))

let s = fs.readFileSync(path.join(SRC, 'afterPB.html'), 'utf8')
const cut = (re, label) => { const n = s.length; s = s.replace(re, ''); if (s.length === n) throw new Error('nothing removed: ' + label) }
// the site header, footer and sticky button replace the page's own
cut(/<header class="nav" id="nav">[\s\S]*?<\/header>/, 'nav')
cut(/<a class="m-cta" id="mCta"[\s\S]*?<\/a>/, 'm-cta')
cut(/<footer>[\s\S]*?<\/footer>/, 'footer')
// no Facebook anywhere on the site
s = s.replace(/'Facebook','[^']+',/g, '').replace("Facebook:'#1877F2',", '')
if (/facebook/i.test(s)) throw new Error('Facebook still present')
// its scroll handler expects the removed nav
{
  const a = "const onS=()=>nav.classList.toggle("
  if (!s.includes(a)) throw new Error('nav handler not found')
  s = s.replace(a, "const onS=()=>nav&&nav.classList.toggle(")
}

const bridge = `
<style>
html,body{overflow:hidden!important}
/* under the site header: no room needed for the page's own nav, a small gap above the first card */
main{padding-top:var(--frame)}
#top.hero.canvas{padding-top:var(--pad)!important}
.canvas:not(.shorts){padding-top:clamp(28px,3.6vw,48px)!important;padding-bottom:clamp(28px,3.6vw,48px)!important}
.hero-top{margin-bottom:32px!important;align-items:center!important}
/* calmer type so sections are shorter */
.hero .h-xl{font-size:clamp(38px,4.4vw,66px)!important}
.hero-usp{font-size:clamp(22px,2vw,30px)!important}
.hero-usp span{font-size:clamp(24px,2.2vw,32px)!important}
.h-lg{font-size:clamp(30px,3.4vw,50px)!important}
</style>
<script>
(function(){
  // Embedded under the site header: report height to the parent page and let it do the scrolling.
  var P = window.parent; if (P === window) return;
  var last = 0;
  function post(){ var h = document.documentElement.scrollHeight; if (Math.abs(h - last) > 2) { last = h; P.postMessage({ agencyH: h }, location.origin) } }
  new ResizeObserver(post).observe(document.body); addEventListener('load', post); setInterval(function(){ last = 0; post() }, 1200); post();
  function goTo(sel){ var t = sel && document.querySelector(sel); if (t) P.postMessage({ agencyTo: t.getBoundingClientRect().top + scrollY }, location.origin) }
  document.addEventListener('click', function(e){
    var a = e.target.closest && e.target.closest('a[href^="#"]'); if (!a) return;
    var sel = a.getAttribute('href'); if (sel.length < 2) return;
    e.preventDefault(); goTo(sel);
  });
  addEventListener('message', function(e){ if (e.origin === location.origin && e.data && e.data.agencyFind) goTo(e.data.agencyFind) });
})();
</script>
`
s = s.replace(/<\/body>/i, bridge + '</body>')
fs.writeFileSync(path.join(OUT, 'index.html'), s)
console.log('ok', s.length)

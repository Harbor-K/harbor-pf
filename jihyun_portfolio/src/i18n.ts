// 한국어 버전 (Nov 25, 2026 — Harbor: "한국어 버전이라 이름 김지현, 로고 Jihyun, 폰트는 Pretendard, 번역은 자연스럽게").
//
// 1) Type: Pretendard everywhere (replaces Roboto). Handwritten notes keep their Latin hand (Caveat / Kalam) and set
//    Korean in Nanum Pen Script. Korean line breaks by word (word-break: keep-all), so words never split mid-word.
// 2) Copy: the pages still hold their English copy in code; the Korean lives in ko/*.ts (English → Korean). Right after
//    React puts text on the page (before the browser paints it), every text node and every alt / aria-label / title /
//    placeholder whose English matches a key is swapped for its Korean. Text React changes later (sliders, tabs, menus)
//    is swapped again the same way. Matching ignores spacing and curly vs straight quotes.
//    → To change a Korean line, edit it in ko/*.ts. If an English line in a page file is changed, its key here must
//      change too, or that line shows in English.
//    Hero titles that animate word by word (main page, About, Trust Bank's problem statement) are written in Korean in
//    their own files, since Korean word order differs.
// 3) Kept in English (Nov 26, Harbor): anything inside an element marked data-no-ko is never swapped — the whole site
//    header (Projects, About me, Resume, the Projects menu and the phone menu) and the footer's "Back to top".
// 4) Links (Dec 15, Harbor: "대시보드 보기 누르면 한국어 버전으로"): links to the GameCove prototype (game-cove.vercel.app)
//    open it in Korean — the prototype reads ?lang=ko (its own Setting > Language). Covers "대시보드 보기" and
//    "Live prototype" on the GameCove page.
// 5) Images and videos (Dec 15, Harbor: "영어로 된 이미지·영상도 한국어로"): every <img> / <video> src or poster listed in
//    ko/media.ts is swapped for its Korean copy, the same way as the copy. GameCove's Final design tour also moves its lit
//    box (.g-spot) where a Korean screen puts that area somewhere else (KO_SPOT).
import { KO_COMMON } from './ko/common'
import { KO_TB } from './ko/trustbank'
import { KO_GC } from './ko/gamecove'
import { KO_UT } from './ko/utrada'
import { KO_ETO } from './ko/eto'
import { KO_MEDIA, KO_SPOT } from './ko/media'

const FONT_CSS = `
html, body, button, input, select, textarea,
body *:not([style*="Caveat"]):not([style*="Kalam"]):not([style*="Lato"]),
body *::before, body *::after, body *::placeholder {
  font-family: "Pretendard Variable", Pretendard, -apple-system, BlinkMacSystemFont, system-ui, "Apple SD Gothic Neo", "Noto Sans KR", sans-serif !important;
}
body [style*="Caveat"] { font-family: "Caveat", "Nanum Pen Script", cursive !important; }
body [style*="Kalam"] { font-family: "Kalam", "Nanum Pen Script", cursive !important; }
html[lang="ko"] body { word-break: keep-all; overflow-wrap: break-word; }
.hb.gc .gc4 .emp-vis:has(> img[src*="emp-3b"])::before { content: "공동 리서처"; font-family: "Nanum Pen Script", "Caveat", cursive !important; font-size: 34px; }
@media (max-width: 600px) { .hb.gc .gc4 .emp-vis:has(> img[src*="emp-3b"])::before { font-size: 24px; } }
`

const fold = (s: string) => s.replace(/[‘’]/g, "'").replace(/[“”]/g, '"').replace(/ /g, ' ').replace(/\s+/g, ' ').trim()
const MAP = new Map<string, string>()
;[KO_COMMON, KO_TB, KO_GC, KO_UT, KO_ETO].forEach(d => Object.entries(d).forEach(([k, v]) => MAP.set(fold(k), v)))

const ATTRS = ['alt', 'aria-label', 'title', 'placeholder']
const SKIP = new Set(['STYLE', 'SCRIPT', 'NOSCRIPT', 'TEXTAREA'])
const LATIN = /[A-Za-z]/
// elements (and everything inside them) that stay in English
const NO_KO = '[data-no-ko]'
// sites whose links open in Korean with ?lang=ko
const KO_LINK_HOSTS = ['game-cove.vercel.app']

function tHref(el: Element) {
  if (el.tagName !== 'A') return
  const raw = el.getAttribute('href')
  if (!raw || !/^https?:/.test(raw)) return
  try {
    const u = new URL(raw)
    if (!KO_LINK_HOSTS.includes(u.hostname) || u.searchParams.get('lang') === 'ko') return
    u.searchParams.set('lang', 'ko')
    el.setAttribute('href', u.toString())
  } catch { /* not a URL: leave it */ }
}

const MEDIA_ATTRS = ['src', 'poster']
function tMedia(el: Element) {
  for (const a of MEDIA_ATTRS) {
    const raw = el.getAttribute(a)
    if (!raw) continue
    const v = KO_MEDIA[raw]
    if (v && v !== raw) el.setAttribute(a, v)
  }
}

// GameCove tour: React writes the lit box as % of the 1440×900 screen; move it if the Korean screen differs
const spotSeen = new WeakSet<Element>()
function fixSpot(el: HTMLElement) {
  const s = el.style
  const px = (v: string, of: number) => Math.round((parseFloat(v) / 100) * of)
  const key = [px(s.left, 1440), px(s.top, 900), px(s.width, 1440), px(s.height, 900)].join(',')
  const r = KO_SPOT[key]
  if (!r) return
  const pc = (v: number, of: number) => `${(v / of) * 100}%`
  s.left = pc(r[0], 1440); s.top = pc(r[1], 900); s.width = pc(r[2], 1440); s.height = pc(r[3], 900)
}
function tSpot(el: Element) {
  if (!el.classList.contains('g-spot') || spotSeen.has(el)) return
  spotSeen.add(el)
  fixSpot(el as HTMLElement)
  new MutationObserver(() => fixSpot(el as HTMLElement)).observe(el, { attributes: true, attributeFilter: ['style'] })
}

function tText(n: Text) {
  const raw = n.nodeValue
  if (!raw || !LATIN.test(raw)) return
  const p = n.parentNode as Element | null
  if (p && SKIP.has(p.nodeName)) return
  if (p && typeof p.closest === 'function' && p.closest(NO_KO)) return
  const v = MAP.get(fold(raw))
  if (v === undefined) return
  const lead = raw.match(/^\s*/)![0]
  const trail = raw.match(/\s*$/)![0]
  const next = lead + v + trail
  if (next !== raw) n.nodeValue = next
}
function tAttrs(el: Element) {
  tHref(el)
  tMedia(el)
  tSpot(el)
  if (el.closest(NO_KO)) return
  for (const a of ATTRS) {
    const raw = el.getAttribute(a)
    if (!raw || !LATIN.test(raw)) continue
    const v = MAP.get(fold(raw))
    if (v !== undefined && v !== raw) el.setAttribute(a, v)
  }
}
function walk(root: Node) {
  if (root.nodeType === 3) { tText(root as Text); return }
  if (root.nodeType !== 1) return
  if (SKIP.has(root.nodeName)) return
  if ((root as Element).closest(NO_KO)) return
  tAttrs(root as Element)
  const w = document.createTreeWalker(root, NodeFilter.SHOW_ELEMENT | NodeFilter.SHOW_TEXT)
  let n = w.nextNode()
  while (n) {
    if (n.nodeType === 3) tText(n as Text)
    else if (!SKIP.has(n.nodeName)) tAttrs(n as Element)
    n = w.nextNode()
  }
}

if (typeof window !== 'undefined' && !(window as any).__hbKo) {
  ;(window as any).__hbKo = true
  document.documentElement.lang = 'ko'
  const head = document.head
  const link = (href: string) => { const l = document.createElement('link'); l.rel = 'stylesheet'; l.href = href; head.appendChild(l) }
  link('https://cdn.jsdelivr.net/gh/orioncactus/pretendard@v1.3.9/dist/web/variable/pretendardvariable-dynamic-subset.min.css')
  link('https://fonts.googleapis.com/css2?family=Nanum+Pen+Script&display=swap')
  const st = document.createElement('style'); st.setAttribute('data-ko', ''); st.textContent = FONT_CSS; head.appendChild(st)
  // keep this style last so it wins over the page styles added later
  const keepLast = () => { if (head.lastElementChild !== st) head.appendChild(st) }

  const mo = new MutationObserver(list => {
    for (const m of list) {
      if (m.type === 'characterData') tText(m.target as Text)
      else if (m.type === 'attributes') tAttrs(m.target as Element)
      else m.addedNodes.forEach(walk)
    }
  })
  mo.observe(document.documentElement, { subtree: true, childList: true, characterData: true, attributes: true, attributeFilter: [...ATTRS, ...MEDIA_ATTRS, 'href'] })
  walk(document.body || document.documentElement)
  new MutationObserver(keepLast).observe(head, { childList: true })
}

export {}

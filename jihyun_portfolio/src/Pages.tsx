import React, { useEffect, useRef, useState } from 'react'
import { CSS } from './portfolio'
import { SiteHeader, VoiceAssistant } from './App'

// About me page — Harbor's Figma "About · Kinfolk style · default (11/10)" (44기 김지현 4차 PF; latest frame 645:316),
// on a 1440 grid inside a 1920 frame, page #FAFAF9:
// 1. Hero (657:971) — 56px under the header: "Designer now, / once a painter" (64/72, -2%; the first line
//    #0F0F0F, the second #8C8C8C) with the pitch (18/24, -2%, #595959) 24px under it; 64px; the 432×504 photo (her two
//    self-portraits behind an easel, 2x from Figma); 104px; "My story ↓" alone; 32px.
//    Intro: the photo eases in from 110% to 100% over 9s with a dark layer lifting off it and drifts with the scroll;
//    the title rises in word by word from 0.3s; the pitch comes in at 1s; "My story" fades in at 0.7s.
// 2. Band (613:14784) — 952 tall, sticky-wall photo under a shade, WHAT I DO / GLOBAL MINDSET caption row.
// 3. Life beyond work (645:367) — pinned; the page's scroll slides the six photo cards sideways.
// 4. 일하는 방식 (Dec 15, Harbor: "영문판처럼 바꿔줘, 대신 글씨가 조금 커야 돼") — the same section as the English site's
//    "How I work" (Figma 1151:536 hover list): the six words in one column, left-aligned 248px into the 1440 column,
//    32px apart. Korean words are short (2–4 syllables), so they are set one step larger than the English 64/72:
//    72/80, -2% (56/64 under 1100px, 40/48 on phones). Pointing at a word keeps it #0F0F0F and fades the others to
//    #BDBDBA. Hover = Codrops' Rapid Image Hover Menu, as on the English site: the word's clip (256×320) sits behind the
//    word, its centre follows the pointer (lerp 0.08), tilts (up to 60°) and brightens (up to 4×) with sideways speed,
//    and slides in from the side the pointer came from (0.2s, sine out). Each row's hover area spans the whole column.
//    The words rise in one after another the first time the section comes into view (1.2s, expo out, 0.06s apart).
//    Touch screens: no clip. Reduced motion: no rise, and the clip sits under the pointer without sliding or tilting.
// Then the site footer (index.tsx).
//
// Sections 1→2 (Kinfolk): the band sits pinned behind the hero and the hero scrolls up over it like a curtain.
// Photos and clips: Harbor-K/harbor-pf assets/about/v3.
// 한국어 버전 (Nov 25): every line on this page is in Korean (Pretendard, set in i18n.ts).

const SANS = '"Helvetica Neue", Helvetica, Arial, sans-serif'
const SERIF = '"Newsreader", Georgia, "Times New Roman", serif'
const MONO = '"Geist Mono", ui-monospace, SFMono-Regular, Menlo, monospace'
const V3 = 'https://raw.githubusercontent.com/Harbor-K/harbor-pf/main/assets/about/v3/'
// the photo drifts inside its frame: the image layer is 10% taller than the frame and moves down by 0.06× the scroll,
// never past the extra 10%
const PARALLAX = 0.06
// Life beyond work: the section's Figma height (128 + 80 + 40 + 456 + 128)
const LIFE_H = 832

const AB_CSS = `
.hb.abk { background: #FAFAF9; }
.hb .abk-wrap { width: min(1440px, calc(100% - 64px)); margin: 0 auto; }

/* ---- sections 1 + 2: the band pins behind the hero (Kinfolk) ---- */
.hb .abk-stack { position: relative; }
.hb .abk-band { position: sticky; top: calc(100vh - 952px); margin-top: min(0px, calc(100vh - 952px)); z-index: 0; height: 952px; overflow: hidden;
  display: flex; flex-direction: column; justify-content: flex-end; padding: 64px 0; background: #1a1716; color: #FAFAFA; }
.hb .abk-band > img { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; display: block; }
.hb .abk-band::after { content: ""; position: absolute; inset: 0; pointer-events: none;
  background: linear-gradient(180deg, rgba(10,8,8,0) 40%, rgba(10,8,8,.72) 100%); }
.hb .abk-hero { position: relative; z-index: 1; margin-top: calc(-952px - min(0px, calc(100vh - 952px))); height: calc(100vh - 50px); min-height: 840px;
  padding-top: 120px; background: #FAFAF9; display: flex; flex-direction: column; align-items: center; gap: 64px; }
.hb .abk-spacer { height: 952px; }

.hb .abk-head { display: flex; flex-direction: column; align-items: center; gap: 24px; text-align: center; }
.hb .abk-h1 { margin: 0; font-family: ${SERIF}; font-size: 64px; font-weight: 400; line-height: 72px; letter-spacing: -0.02em;
  color: #0F0F0F; text-align: center; }
.hb .abk-h1 .ln { display: block; font-family: inherit; }
.hb .abk-h1 .ln.mute { color: #8C8C8C; }
.hb .abk-h1 .w { display: inline-block; font-family: inherit; opacity: 0; transform: translateY(10px);
  animation: abk-word .7s cubic-bezier(.22,1,.36,1) var(--wd, 0s) forwards; }
@keyframes abk-word { to { opacity: 1; transform: none; } }
.hb .abk-pitch { margin: 0; font-family: ${SANS}; font-size: 18px; font-weight: 400; line-height: 24px; letter-spacing: -0.02em; color: #595959; text-align: center;
  opacity: 0; transform: translateY(2px); animation: abk-q .5s cubic-bezier(.22,1,.36,1) 1s forwards; }
@keyframes abk-q { to { opacity: 1; transform: none; } }
.hb .abk-pitch span { display: block; font-family: inherit; }
.hb .abk-fig { margin: 0; display: flex; flex-direction: column; align-items: center; gap: 104px; }
.hb .abk-ph { position: relative; display: block; height: clamp(280px, calc(100vh - 610px), 504px); width: auto; aspect-ratio: 432 / 504;
  overflow: hidden; background: #ECECEA; }
.hb .abk-ph-bg { position: absolute; left: 0; right: 0; top: -10%; height: 110%; will-change: transform; }
.hb .abk-ph-bg img { display: block; width: 100%; height: 100%; object-fit: cover; animation: abk-kb 9s cubic-bezier(.2,.7,.2,1) both; }
@keyframes abk-kb { from { transform: scale(1.1); } to { transform: scale(1); } }
.hb .abk-ph-intro { position: absolute; inset: 0; pointer-events: none; background: #000; opacity: 0; animation: abk-lift 1.2s ease-out both; }
@keyframes abk-lift { from { opacity: .45; } to { opacity: 0; } }
.hb .abk-links { display: flex; align-items: center; }
.hb .abk-links a { opacity: 0; animation: abk-fade .4s ease-out .7s forwards;
  font-family: ${SANS}; font-size: 16px; font-weight: 400; line-height: 24px; white-space: nowrap; color: #0F0F0F; text-decoration: none; transition: color .2s ease; }
@keyframes abk-fade { to { opacity: 1; } }
.hb .abk-links a:hover { color: #595959; }
.hb .abk-links a:focus-visible { outline: 2px solid #0F0F0F; outline-offset: 3px; }
.hb .abk-links .ar { font-family: ${MONO}; }

.hb .abk-caprow { position: relative; z-index: 1; display: flex; justify-content: space-between; align-items: flex-end; gap: 40px; }
.hb .abk-cap, .hb .abk-mind { display: flex; flex-direction: column; gap: 16px; }
.hb .abk-eye { margin: 0; font-family: ${SANS}; font-size: 16px; font-weight: 400; line-height: 24px; letter-spacing: .04em; color: rgba(250,250,250,.64); }
.hb .abk-cap .lines { display: flex; flex-direction: column; }
.hb .abk-cap .ln { margin: 0; font-family: ${SERIF}; font-size: 32px; font-weight: 400; line-height: 40px; letter-spacing: -0.01em; color: #FAFAFA; }
.hb .abk-mind { flex: none; width: 336px; }
.hb .abk-mind ul { margin: 0; padding: 0; list-style: none; display: flex; flex-direction: column; }
.hb .abk-mind li { margin: 0; font-family: ${SANS}; font-size: 16px; font-weight: 400; line-height: 24px; color: #FAFAFA; }

/* ---- 3. Life beyond work: pinned, the page's scroll slides the row sideways ---- */
.hb .abk-life { position: relative; overflow-x: clip; }
.hb .abk-life-pin { display: flex; flex-direction: column; justify-content: center; height: ${LIFE_H}px; overflow-x: clip; }
.hb .abk-life.pinned .abk-life-pin { position: sticky; top: max(64px, calc((100vh - ${LIFE_H}px) / 2)); }
.hb .abk-life-head { padding-bottom: 24px; }
.hb .abk-h2 { margin: 0; font-family: ${SERIF}; font-size: 48px; font-weight: 400; line-height: 56px; letter-spacing: -0.02em; color: #0F0F0F; }
.hb .abk-cards { display: flex; gap: 24px; margin-top: 40px; will-change: transform; }
.hb .abk-life:not(.pinned) .abk-cards { overflow-x: auto; scrollbar-width: none; margin-right: calc(-1 * max(32px, (100vw - 1440px) / 2)); }
.hb .abk-life:not(.pinned) .abk-cards::-webkit-scrollbar { display: none; }
.hb .abk-card { flex: none; width: 288px; margin: 0; display: flex; flex-direction: column; gap: 16px; }
.hb .abk-card img { display: block; width: 288px; height: 360px; object-fit: cover; background: #ECECEA; }
.hb .abk-card figcaption { display: flex; flex-direction: column; gap: 8px; }
.hb .abk-card .lb, .hb .abk-card .tx { margin: 0; font-family: ${SANS}; font-size: 16px; font-weight: 400; line-height: 24px; }
.hb .abk-card .lb { color: #595959; }
.hb .abk-card .tx { color: #0F0F0F; }

/* ---- 4. 일하는 방식 (the English site's How I work; hover from Codrops' Rapid Image Hover Menu) ---- */
.hb .abk-topics { padding: 208px 0 144px; overflow-x: clip; }
.hb .hiw-list { margin: 0 auto; padding: 0; list-style: none; display: flex; flex-direction: column; }
.hb .hiw-item { position: relative; z-index: 1; margin: 0; padding: 16px 0 16px min(248px, 17.25%); }
.hb .hiw-text { display: block; width: max-content; overflow: hidden; }
.hb .hiw-inner { display: block; font-family: ${SERIF}; font-size: 72px; font-weight: 500; line-height: 80px; letter-spacing: -0.02em;
  white-space: nowrap; color: #0F0F0F; cursor: default; transition: transform 1.2s cubic-bezier(.16,1,.3,1) var(--d, 0s), color .3s ease; }
.hb .hiw-list.pre .hiw-inner { transform: translateY(100%); }
.hb .hiw-list.hov .hiw-inner { color: #BDBDBA; }
.hb .hiw-list.hov .hiw-item.on .hiw-inner { color: #0F0F0F; }
.hb .hiw-reveal { position: absolute; z-index: -1; top: 0; left: 0; width: 256px; height: 320px; pointer-events: none; opacity: 0; }
.hb .hiw-reveal-in, .hb .hiw-reveal-img { position: relative; width: 100%; height: 100%; }
.hb .hiw-reveal-in { overflow: hidden; }
.hb .hiw-reveal video { display: block; width: 100%; height: 100%; object-fit: cover; background: #ECECEA; }

@media (max-width: 1100px) {
  .hb .hiw-inner { font-size: 56px; line-height: 64px; }
  .hb .abk-caprow { flex-direction: column; align-items: flex-start; }
  .hb .abk-cap .ln { font-size: 24px; line-height: 32px; }
}
@media (max-width: 760px) {
  .hb .abk-wrap { width: calc(100% - 32px); }
  .hb .abk-band { position: relative; top: 0; margin-top: 0; height: 640px; padding: 32px 0; }
  .hb .abk-hero { margin-top: 0; height: auto; min-height: 0; padding: 104px 16px 64px; gap: 40px; }
  .hb .abk-stack { display: flex; flex-direction: column-reverse; }
  .hb .abk-spacer { display: none; }
  .hb .abk-h1 { font-size: 44px; line-height: 52px; }
  .hb .abk-fig { gap: 40px; }
  .hb .abk-ph { width: min(432px, calc(100vw - 32px)); height: auto; }
  .hb .abk-mind { width: 100%; }
  .hb .abk-life-pin { height: auto; padding: 80px 0; }
  .hb .abk-h2 { font-size: 36px; line-height: 44px; }
  .hb .abk-life:not(.pinned) .abk-cards { margin-right: -16px; }
  .hb .abk-card { width: 240px; }
  .hb .abk-card img { width: 240px; height: 300px; }
  .hb .abk-topics { padding: 152px 0 88px; }
  .hb .hiw-item { padding: 8px 0; }
  .hb .hiw-inner { font-size: 40px; line-height: 48px; }
}
`

// 한국어 버전 (Nov 25): the About copy is in Korean here
const TITLE_1 = '지금은 디자이너,'
const TITLE_2 = '한때는 화가'

// Figma 645:367
const LIFE = [
  { src: 'life-01-seoul.jpg', label: '01 · 서울, 한국', line: '한국에서 나고 자랐습니다. 해외에서는 Harbor라는 이름을 씁니다.', alt: '서울 광화문 앞에서 두 팔을 든 김지현' },
  { src: 'life-02-sydney.jpg', label: '02 · 시드니, 호주', line: '첫 해외 생활, 세상이 넓어진 곳입니다.', alt: '오페라하우스를 뒤로 하고 시드니 하버에 선 김지현' },
  { src: 'life-03-london.jpg', label: '03 · 런던, 영국', line: '영국에 사는 동안 주말마다 여행을 다녔습니다.', alt: '제인 오스틴 꽃 장식 앞의 김지현' },
  { src: 'life-04-drawing.jpg', label: '04 · 드로잉', line: '영국에서 뱅크시 작품을 만난 날은 하루가 즐거웠습니다. 지금도 눈에 보이는 것을 스케치합니다.', alt: '나무와 뱅크시 그림을 그린 크레용 스케치를 실제 거리 앞에 들어 보인 모습' },
  { src: 'life-05-tea.jpg', label: '05 · 차 애호가', line: '제일 좋아하는 차는 언제나 요크셔 티입니다.', alt: '애프터눈 티를 즐기는 김지현' },
  { src: 'life-06-reading.jpg', label: '06 · 독서', line: 'AI, UX, 디자인 심리학에 관한 책을 늘 읽습니다.', alt: '존 야블론스키의 책 『Laws of UX』 표지' },
]

// Figma 623:14946 topics. src = the clip's first frame (poster); video = Harbor's clip
type Topic = { t: string; src: string; video?: string }
const TOPICS: Topic[] = [
  { t: '사람 중심', src: 'topic-human-centered-poster.jpg', video: 'topic-human-centered.mp4' },
  { t: '관찰', src: 'topic-observation-poster.jpg', video: 'topic-observation.mp4' },
  { t: '명확함', src: 'topic-clarity-poster.jpg', video: 'topic-clarity.mp4' },
  { t: '접근성', src: 'topic-accessibility-poster.jpg', video: 'topic-accessibility.mp4' },
  { t: '근거 기반', src: 'topic-evidence-based-poster.jpg', video: 'topic-evidence-based.mp4' },
  { t: '반복 개선', src: 'topic-iteration-poster.jpg', video: 'topic-iteration.mp4' },
]

// words that rise in one after another (the main hero's timing)
function Words({ text, start, step = 0.07 }: { text: string; start: number; step?: number }) {
  const ws = text.split(' ')
  return (
    <>
      {ws.map((w, i) => (
        <React.Fragment key={i}>
          {i > 0 && ' '}
          <span className="w" style={{ '--wd': `${(start + i * step).toFixed(2)}s` } as React.CSSProperties}>{w}</span>
        </React.Fragment>
      ))}
    </>
  )
}

// Life beyond work: while the section is pinned, the page's vertical scroll moves the row of cards to the left.
function LifeBeyondWork() {
  const sec = useRef<HTMLElement>(null)
  const pin = useRef<HTMLDivElement>(null)
  const row = useRef<HTMLDivElement>(null)
  const [travel, setTravel] = useState(0)

  useEffect(() => {
    const measure = () => {
      const r = row.current
      if (!r) return
      const still = innerWidth <= 760 || matchMedia('(prefers-reduced-motion: reduce)').matches
      if (still) { setTravel(0); return }
      const left = r.parentElement ? r.parentElement.getBoundingClientRect().left : 0
      const content = Array.from(r.children).reduce((w, c, i) => w + (c as HTMLElement).offsetWidth + (i ? 24 : 0), 0)
      const view = document.documentElement.clientWidth - 2 * left
      setTravel(Math.max(0, Math.round(content - view)))
    }
    measure()
    addEventListener('resize', measure)
    return () => removeEventListener('resize', measure)
  }, [])

  useEffect(() => {
    const r = row.current
    if (!r) return
    if (!travel) { r.style.transform = ''; return }
    let raf = 0
    const update = () => {
      raf = 0
      const s = sec.current, p = pin.current
      if (!s || !p) return
      const stickTop = parseFloat(getComputedStyle(p).top) || 0
      const t = Math.min(1, Math.max(0, (stickTop - s.getBoundingClientRect().top) / travel))
      r.style.transform = `translate3d(${-t * travel}px, 0, 0)`
    }
    const on = () => { if (!raf) raf = requestAnimationFrame(update) }
    update()
    addEventListener('scroll', on, { passive: true })
    addEventListener('resize', on)
    return () => { removeEventListener('scroll', on); removeEventListener('resize', on); if (raf) cancelAnimationFrame(raf) }
  }, [travel])

  return (
    <section className={'abk-life' + (travel ? ' pinned' : '')} ref={sec} aria-labelledby="abk-life"
      style={travel ? { height: LIFE_H + travel } : undefined}>
      <div className="abk-life-pin" ref={pin}>
        <div className="abk-wrap">
          <div className="abk-life-head"><h2 className="abk-h2" id="abk-life">일 밖의 일상</h2></div>
          <div className="abk-cards" ref={row}>
            {LIFE.map(c => (
              <figure className="abk-card" key={c.src}>
                <img src={V3 + c.src} alt={c.alt} loading="lazy" />
                <figcaption>
                  <p className="lb">{c.label}</p>
                  <p className="tx">{c.line}</p>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

// 일하는 방식 — the hover from Codrops' Rapid Image Hover Menu (menuItem.js / menu.js / utils.js), without GSAP;
// the same code as the English site's How I work
const lerp = (a: number, b: number, n: number) => (1 - n) * a + n * b
const clamp = (v: number, lo: number, hi: number) => (v <= lo ? lo : v >= hi ? hi : v)
const mapRange = (x: number, a: number, b: number, c: number, d: number) => (x - a) * (d - c) / (b - a) + c
const SINE_OUT = 'cubic-bezier(.61,1,.88,1)' // GSAP's Sine.easeOut
const EASE_AMT = 0.08 // the demo's interpolation amount for every property

type Prop = { previous: number; current: number }
type Hov = {
  mouse: { x: number; y: number }; cache: { x: number; y: number }; dir: { x: number; y: number }
  active: number; first: boolean; raf: number
  tx: Prop; ty: Prop; rotation: Prop; brightness: Prop
}

function Topics() {
  const list = useRef<HTMLUListElement>(null)
  const items = useRef<(HTMLLIElement | null)[]>([])
  const [on, setOn] = useState<number | null>(null)
  const [risen, setRisen] = useState(false)
  const st = useRef<Hov>({
    mouse: { x: 0, y: 0 }, cache: { x: 0, y: 0 }, dir: { x: 0, y: 0 }, active: -1, first: true, raf: 0,
    tx: { previous: 0, current: 0 }, ty: { previous: 0, current: 0 },
    rotation: { previous: 0, current: 0 }, brightness: { previous: 1, current: 1 },
  })
  const still = () => matchMedia('(prefers-reduced-motion: reduce)').matches
  const canFollow = () => matchMedia('(hover: hover) and (pointer: fine)').matches

  useEffect(() => {
    const move = (e: MouseEvent) => { st.current.mouse = { x: e.clientX, y: e.clientY } }
    addEventListener('mousemove', move)
    return () => { removeEventListener('mousemove', move); cancelAnimationFrame(st.current.raf) }
  }, [])

  // the words rise in the first time the list comes into view
  useEffect(() => {
    const el = list.current
    if (!el || still() || typeof IntersectionObserver === 'undefined') { setRisen(true); return }
    const io = new IntersectionObserver(es => { if (es.some(e => e.isIntersecting)) { setRisen(true); io.disconnect() } }, { threshold: 0.2 })
    io.observe(el)
    return () => io.disconnect()
  }, [])

  const parts = (i: number) => {
    const li = items.current[i]
    const reveal = li?.querySelector<HTMLElement>('.hiw-reveal') || null
    const inner = li?.querySelector<HTMLElement>('.hiw-reveal-in') || null
    const img = li?.querySelector<HTMLElement>('.hiw-reveal-img') || null
    const video = li?.querySelector<HTMLVideoElement>('video') || null
    return { li, reveal, inner, img, video }
  }
  const slide = (el: HTMLElement, from: string | null, to: string) => {
    const start = from ?? getComputedStyle(el).transform
    el.getAnimations().forEach(a => a.cancel())
    return el.animate([{ transform: start === 'none' ? 'translateX(0)' : start }, { transform: to }],
      { duration: 200, easing: SINE_OUT, fill: 'forwards' })
  }

  const showImage = (i: number) => {
    const { li, reveal, inner, img, video } = parts(i)
    if (!li || !reveal || !inner || !img) return
    reveal.style.opacity = '1'
    li.style.zIndex = String(TOPICS.length)
    if (video) { if (!still()) { video.currentTime = 0; video.play().catch(() => {}) } }
    if (still()) { inner.getAnimations().forEach(a => a.cancel()); img.getAnimations().forEach(a => a.cancel()); return }
    const left = st.current.dir.x < 0
    slide(inner, left ? 'translateX(-100%)' : 'translateX(100%)', 'translateX(0%)')
    slide(img, left ? 'translateX(100%)' : 'translateX(-100%)', 'translateX(0%)')
  }
  const hideImage = (i: number) => {
    const { li, reveal, inner, img, video } = parts(i)
    if (!li || !reveal || !inner || !img) return
    li.style.zIndex = '1'
    const done = () => { reveal.style.opacity = '0'; video?.pause() }
    if (still()) { done(); return }
    const left = st.current.dir.x < 0
    slide(inner, null, left ? 'translateX(100%)' : 'translateX(-100%)')
    slide(img, null, left ? 'translateX(-100%)' : 'translateX(100%)').onfinish = done
  }

  const render = () => {
    const s = st.current
    s.raf = 0
    const { li, reveal } = parts(s.active)
    if (!li || !reveal) return
    const el = li.getBoundingClientRect()
    const mouseDistanceX = clamp(Math.abs(s.cache.x - s.mouse.x), 0, 100)
    s.dir = { x: s.cache.x - s.mouse.x, y: s.cache.y - s.mouse.y }
    s.cache = { x: s.mouse.x, y: s.mouse.y }
    const calm = s.first || still()
    s.tx.current = Math.abs(s.mouse.x - el.left) - reveal.offsetWidth / 2
    s.ty.current = Math.abs(s.mouse.y - el.top) - reveal.offsetHeight / 2
    s.rotation.current = calm ? 0 : mapRange(mouseDistanceX, 0, 100, 0, s.dir.x < 0 ? 60 : -60)
    s.brightness.current = calm ? 1 : mapRange(mouseDistanceX, 0, 100, 1, 4)
    for (const k of ['tx', 'ty', 'rotation', 'brightness'] as const) {
      const p = s[k]
      p.previous = calm ? p.current : lerp(p.previous, p.current, EASE_AMT)
    }
    reveal.style.transform = `translate3d(${s.tx.previous}px, ${s.ty.previous}px, 0) rotate(${s.rotation.previous}deg)`
    reveal.style.filter = `brightness(${s.brightness.previous})`
    s.first = false
    s.raf = requestAnimationFrame(render)
  }

  const enter = (i: number, e: React.MouseEvent) => {
    setOn(i)
    if (!canFollow()) return
    const s = st.current
    s.mouse = { x: e.clientX, y: e.clientY }
    if (s.raf) { cancelAnimationFrame(s.raf); s.raf = 0 }
    s.active = i
    showImage(i)
    s.first = true
    s.raf = requestAnimationFrame(render)
  }
  const leave = (i: number) => {
    setOn(cur => (cur === i ? null : cur))
    if (!canFollow()) return
    const s = st.current
    if (s.active === i && s.raf) { cancelAnimationFrame(s.raf); s.raf = 0 }
    hideImage(i)
  }

  return (
    <section className="abk-topics" aria-label="일하는 방식">
      <ul ref={list} className={'hiw-list abk-wrap' + (risen ? '' : ' pre') + (on !== null ? ' hov' : '')}>
        {TOPICS.map((p, i) => (
          <li key={p.t} ref={el => { items.current[i] = el }} className={'hiw-item' + (on === i ? ' on' : '')}
            onMouseEnter={e => enter(i, e)} onMouseLeave={() => leave(i)}>
            <span className="hiw-text"><span className="hiw-inner" style={{ '--d': `${(i * 0.06).toFixed(2)}s` } as React.CSSProperties}>{p.t}</span></span>
            <div className="hiw-reveal" aria-hidden="true">
              <div className="hiw-reveal-in">
                <div className="hiw-reveal-img">
                  <video src={V3 + p.video} poster={V3 + p.src} muted loop playsInline preload="auto" />
                </div>
              </div>
            </div>
          </li>
        ))}
      </ul>
    </section>
  )
}

export function AboutPage() {
  const hero = useRef<HTMLElement>(null)
  const phBg = useRef<HTMLDivElement>(null)
  useEffect(() => { TOPICS.forEach(p => { const i = new Image(); i.src = V3 + p.src }) }, [])
  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return
    let raf = 0
    const onScroll = () => {
      cancelAnimationFrame(raf)
      raf = requestAnimationFrame(() => {
        const el = phBg.current
        if (!el || !el.parentElement) return
        const max = el.offsetHeight - el.parentElement.offsetHeight
        el.style.transform = `translate3d(0, ${Math.min(scrollY * PARALLAX, max)}px, 0)`
      })
    }
    onScroll()
    addEventListener('scroll', onScroll, { passive: true })
    addEventListener('resize', onScroll)
    return () => { removeEventListener('scroll', onScroll); removeEventListener('resize', onScroll); cancelAnimationFrame(raf) }
  }, [])
  const toStory = (e: React.MouseEvent) => {
    e.preventDefault()
    const h = hero.current
    if (!h) return
    const top = h.getBoundingClientRect().bottom + window.scrollY - 64
    window.scrollTo({ top, behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' })
  }
  const t2Start = 0.3 + TITLE_1.split(' ').length * 0.07
  return (
    <div className="hb abk" id="top">
      <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Geist+Mono:wght@400&display=swap" />
      <style>{CSS + AB_CSS}</style>
      <SiteHeader current="about" />
      <main className="abk-main">
        <div className="abk-stack">
          <section className="abk-band" id="my-story" aria-label="하는 일">
            <img src={V3 + 'band-sticky-wall-v2.jpg'} alt="리서치 벽에 붙은 포스트잇을 정리하는 김지현" />
            <div className="abk-caprow abk-wrap">
              <div className="abk-cap">
                <p className="abk-eye">하는 일</p>
                <div className="lines">
                  <p className="ln">3년 넘게 핀테크 제품을 처음부터 끝까지 디자인했습니다.</p>
                  <p className="ln">사용자 리서치부터 디자인 시스템, 출시하고 검증한 UI까지.</p>
                </div>
              </div>
              <div className="abk-mind">
                <p className="abk-eye">글로벌 경험</p>
                <ul>
                  <li>호주와 영국에서 생활하며 일했습니다</li>
                  <li>시드니 ETO Markets에서 글로벌 핀테크</li>
                  <li>최대 11개 언어로 서비스한 제품</li>
                </ul>
              </div>
            </div>
          </section>
          <section className="abk-hero" ref={hero} aria-labelledby="abk-title">
            <div className="abk-head">
              <h1 className="abk-h1" id="abk-title" aria-label={`${TITLE_1} ${TITLE_2}`}>
                <span className="ln" aria-hidden="true"><Words text={TITLE_1} start={0.3} /></span>
                <span className="ln mute" aria-hidden="true"><Words text={TITLE_2} start={t2Start} /></span>
              </h1>
              <p className="abk-pitch">
                <span>순수미술에서 AI 네이티브 프로덕트 디자인까지</span>
                <span>예술을 사랑하지만, 누구나 쓸 수 있는 것을 만들고 싶었습니다.</span>
              </p>
            </div>
            <figure className="abk-fig">
              <div className="abk-ph">
                <div className="abk-ph-bg" ref={phBg}>
                  <img src={V3 + 'hero-portraits-2x.jpg'} alt="작업실 나무 이젤 뒤에 놓인 김지현의 유화 자화상 두 점" />
                </div>
                <div className="abk-ph-intro" aria-hidden="true" />
              </div>
              <figcaption className="abk-links">
                <a href="#my-story" onClick={toStory}>제 이야기 <span className="ar" aria-hidden="true">↓</span></a>
              </figcaption>
            </figure>
          </section>
          <div className="abk-spacer" aria-hidden="true" />
        </div>
        <LifeBeyondWork />
        <Topics />
      </main>
      <VoiceAssistant />
    </div>
  )
}

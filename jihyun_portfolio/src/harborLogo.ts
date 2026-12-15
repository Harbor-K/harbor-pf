// Harbor's logo (v88) — Figma node 569:10674, 78×19: the Harbor mark + the wordmark, with the type outlined so it
// is the same artwork on every device. Mark and wordmark take the text colour (`currentColor`). The mark's mask in the
// export only clipped empty space, so it is left out (no duplicate ids when the header and footer logos are on the same page).
// v110–v111: the wordmark was Roboto Medium 16px, its cap-height centre on the mark's centre.
// v113 (Harbor: "make the icon come alive and spin on hover, something fun"): the mark is its own group (.hb-mark,
//   turning about its own centre), and pointing at the header or footer logo (.hd-logo / .ft-logo) spins it —
//   • pointer in (or keyboard focus): one full turn with a pop (it swells to 120% half-way, overshoots a little and
//     springs back), then, while the pointer stays, a quarter-turn "tick" with a small bounce about every second, like
//     a windmill catching the wind;
//   • pointer out: the turn in progress finishes, then it stops. The mark has four-fold symmetry and every move ends on a
//     quarter turn, so it always comes to rest looking exactly like the logo — no snap back.
//   One listener on the document handles both logos (and any later copy), so the header and footer need no changes.
//   Reduced motion: no spin.
// - HEADER_LOGO_SVG: 78×19 (site header).
// - FOOTER_LOGO_SVG: the same artwork at 40px tall, 164×40 (site footer).

const MARK = 'M7.89058 1.87012C5.84371 1.87012 4.15958 3.43784 3.94934 5.44957C1.95779 5.66156 0.406351 7.36411 0.40625 9.43265C0.406389 11.5011 1.95784 13.2031 3.94934 13.4151C4.15938 15.4271 5.84356 16.9952 7.89058 16.9952C9.93767 16.9951 11.6219 15.427 11.8318 13.4151C13.823 13.2028 15.3748 11.5009 15.3749 9.43265C15.3748 7.36437 13.8231 5.6619 11.8318 5.44957C11.6217 3.43789 9.93754 1.87021 7.89058 1.87012ZM7.89058 2.76466C9.45003 2.76475 10.7377 3.93663 10.9401 5.45608C9.68537 5.60628 8.61211 6.34957 7.99819 7.40011C8.32069 7.41344 8.62293 7.50477 8.88803 7.65531C9.3572 6.9759 10.0862 6.4935 10.9311 6.35973C10.7988 7.21371 10.3217 7.95064 9.64961 8.42485C9.79866 8.69285 9.88905 8.99852 9.90218 9.32458C10.9418 8.70418 11.6769 7.61884 11.8254 6.35062C13.3294 6.55519 14.4896 7.85691 14.4896 9.43265C14.4895 11.0086 13.3291 12.3098 11.8247 12.514C11.6759 11.245 10.9404 10.1588 9.8996 9.53879C9.87902 9.86105 9.78177 10.1616 9.6283 10.4248C10.3115 10.8984 10.7971 11.6418 10.9311 12.5042C10.0715 12.3682 9.33219 11.8714 8.86415 11.1735C8.59747 11.3202 8.29397 11.406 7.97114 11.4151C8.57992 12.4915 9.66584 13.2554 10.9401 13.4079C10.7381 14.9279 9.45036 16.1005 7.89058 16.1007C6.33077 16.1007 5.04318 14.9279 4.84107 13.4079C6.11574 13.2551 7.20276 12.4909 7.81134 11.4138C7.49234 11.3972 7.19438 11.303 6.93252 11.152C6.46511 11.8614 5.71847 12.3666 4.85009 12.5042C4.98642 11.627 5.4866 10.8735 6.18833 10.4014C6.03872 10.1366 5.94633 9.83479 5.92996 9.51212C4.86367 10.127 4.10764 11.2256 3.95643 12.514C2.45181 12.3101 1.29168 11.0088 1.29154 9.43265C1.29164 7.85664 2.45143 6.55487 3.95578 6.35062C4.10672 7.63871 4.86294 8.73671 5.92867 9.35192C5.93746 9.02532 6.02178 8.71805 6.16707 8.44831C5.47645 7.97524 4.98472 7.22844 4.85009 6.35973C5.70374 6.49509 6.43986 6.98604 6.9087 7.67678C7.16918 7.52177 7.46661 7.42344 7.78561 7.40271C7.17188 6.35048 6.09645 5.60646 4.84043 5.45608C5.04296 3.93663 6.33111 2.76466 7.89058 2.76466Z'

// 한국어 버전 (Nov 25, Harbor: "로고 Harbor → Jihyun"): the wordmark reads "Jihyun" in Pretendard Medium 16px (the Korean
// site's typeface), outlined with HarfBuzz kerning. Its J starts where the H started (x 20.672) and its cap-height centre
// sits on the mark's centre (9.433), the same rules as before; it ends at x 67.0, inside the 78×19 box.
const WORD = 'M25.766 3.777V11.792C25.766 13.089 25.156 13.777 24.078 13.777C23.094 13.777 22.391 13.199 22.375 12.245H20.672C20.672 14.167 22.11 15.245 24.031 15.245C26.11 15.245 27.485 13.98 27.485 11.792V3.777ZM29.641 15.089H31.313V6.605H29.641ZM30.485 5.292C31.047 5.292 31.531 4.855 31.531 4.308C31.531 3.761 31.047 3.324 30.485 3.324C29.906 3.324 29.422 3.761 29.422 4.308C29.422 4.855 29.906 5.292 30.485 5.292ZM35.016 10.058C35.016 8.699 35.875 7.933 37.047 7.933C38.172 7.933 38.844 8.652 38.844 9.902V15.089H40.516V9.699C40.516 7.574 39.359 6.495 37.609 6.495C36.281 6.495 35.5 7.074 35.094 7.995H34.984V3.777H33.344V15.089H35.016ZM43.25 18.277C44.641 18.277 45.516 17.558 46 16.214L49.5 6.605H47.703L45.563 13.183H45.469L43.328 6.605H41.547L44.656 15.199L44.453 15.761C44.063 16.824 43.625 16.87 43.109 16.87C42.875 16.87 42.547 16.855 42.359 16.839V18.23C42.578 18.261 42.906 18.277 43.25 18.277ZM56.25 11.558C56.25 13.011 55.172 13.683 54.25 13.683C53.234 13.683 52.531 12.949 52.531 11.792V6.605H50.859V11.995C50.859 14.105 52.016 15.199 53.656 15.199C54.922 15.199 55.797 14.527 56.188 13.62H56.281V15.089H57.906V6.605H56.25ZM61.609 10.058C61.609 8.699 62.438 7.933 63.578 7.933C64.703 7.933 65.375 8.667 65.375 9.902V15.089H67.031V9.699C67.031 7.589 65.891 6.495 64.141 6.495C62.875 6.495 62.047 7.089 61.641 7.995H61.547V6.605H59.938V15.089H61.609Z'
const WORD_DY = 0 // 한국어 버전: the Jihyun word is already placed (see the note above)

const logo = (w: number, h: number) =>
  `<svg width="${w}" height="${h}" viewBox="0 0 78 19" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" focusable="false" style="overflow:visible"><g class="hb-mark" style="transform-box:fill-box;transform-origin:center"><path d="${MARK}" fill="currentColor"/></g><path d="${WORD}" transform="translate(0 ${WORD_DY})" fill="currentColor"/></svg>`

export const HEADER_LOGO_SVG = logo(78, 19)
export const FOOTER_LOGO_SVG = logo(164, 40)

/* ---------- hover spin (v113) ---------- */
// turning: a turn is playing; timer: waiting for the next tick
type Spin = { on: boolean; turning: boolean; timer: number; angle: number }
const spins = new WeakMap<Element, Spin>()
const SPRING = 'cubic-bezier(.34,1.56,.64,1)' // overshoots a little, then settles
const FIRST_MS = 900  // the first full turn
const TICK_MS = 560   // each quarter-turn tick while the pointer stays
const REST_MS = 420   // pause between ticks
const LOGOS = '.hd-logo, .ft-logo'

function turn(g: SVGGElement, s: Spin, first: boolean) {
  s.timer = 0
  if (!s.on) return
  s.turning = true
  const from = s.angle
  const by = first ? 360 : 90
  const pop = first ? 1.2 : 1.1
  const a = g.animate([
    { transform: `rotate(${from}deg) scale(1)` },
    { transform: `rotate(${from + by * 0.55}deg) scale(${pop})`, offset: 0.5 },
    { transform: `rotate(${from + by}deg) scale(1)` },
  ], { duration: first ? FIRST_MS : TICK_MS, easing: SPRING })
  a.onfinish = () => {
    s.turning = false
    s.angle = (from + by) % 360
    g.style.transform = s.angle ? `rotate(${s.angle}deg)` : ''
    if (s.on) s.timer = window.setTimeout(() => turn(g, s, false), REST_MS)
  }
}

function start(el: Element) {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return
  const g = el.querySelector<SVGGElement>('.hb-mark')
  if (!g || typeof g.animate !== 'function') return
  let s = spins.get(g)
  if (!s) { s = { on: false, turning: false, timer: 0, angle: 0 }; spins.set(g, s) }
  s.on = true
  // already turning or waiting for its next tick: just keep going
  if (!s.turning && !s.timer) turn(g, s, true)
}

function stop(el: Element) {
  const g = el.querySelector('.hb-mark')
  const s = g && spins.get(g)
  if (!s) return
  s.on = false
  // resting between ticks: stop now; mid-turn: the turn finishes (on a quarter turn), then it stops
  if (s.timer) { window.clearTimeout(s.timer); s.timer = 0 }
}

// one set of listeners on the document for every logo on the page
const logoOf = (t: EventTarget | null) => (t instanceof Element ? t.closest(LOGOS) : null)
if (typeof document !== 'undefined' && !(window as any).__hbLogoSpin) {
  ;(window as any).__hbLogoSpin = true
  document.addEventListener('mouseover', e => {
    const a = logoOf(e.target)
    if (a && !a.contains(e.relatedTarget as Node | null)) start(a)
  })
  document.addEventListener('mouseout', e => {
    const a = logoOf(e.target)
    if (a && !a.contains(e.relatedTarget as Node | null)) stop(a)
  })
  document.addEventListener('focusin', e => { const a = logoOf(e.target); if (a) start(a) })
  document.addEventListener('focusout', e => { const a = logoOf(e.target); if (a) stop(a) })
}

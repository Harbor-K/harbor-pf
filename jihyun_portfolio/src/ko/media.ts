// 한국어 버전 — images and videos (Dec 15, 2026, Harbor: "영어로 된 이미지·영상 한국어로 바꿔줘"). See i18n.ts, part 5.
// The pages still point at the English files in code; i18n.ts swaps each src / poster below for its Korean copy before
// the page paints. Korean files: Harbor-K/harbor-pf assets/gamecove/ko/ (and trust-bank/ko/).
// Stage names (EMPATHIZE … TEST, ITERATE), brand and game names stay in English inside the pictures.
const V5 = 'https://raw.githubusercontent.com/Harbor-K/harbor-pf/main/assets/gamecove/v5/'
const V6 = 'https://raw.githubusercontent.com/Harbor-K/harbor-pf/main/assets/gamecove/v6/'
const FIN = 'https://raw.githubusercontent.com/Harbor-K/landing_page/main/gamecove/assets/v4/final/'
const GC = 'https://raw.githubusercontent.com/Harbor-K/harbor-pf/main/assets/gamecove/ko/'

export const KO_MEDIA: Record<string, string> = {
  // GameCove · Process: the ITERATE note reads "고치고 다시 테스트"
  [V5 + 'process-2.webp']: GC + 'process.webp',
  // Empathize: the team's original Korean analysis boards, Korean pills; interview panel in Korean
  [V5 + 'emp-1.webp']: GC + 'emp-1.webp',
  [V5 + 'emp-2.webp']: GC + 'emp-2.webp',
  [V5 + 'emp-3b.webp']: GC + 'emp-3b.webp',
  // Define: Lucas's 6 panels — Korean titles, speech bubbles and screen text (same drawing; 61% stays in place for the ring)
  [V5 + 'story.webp']: GC + 'story.webp',
  // Ideate: Harbor's original Korean lo-fi drawings instead of the English redraws
  ...Object.fromEntries([1, 2, 3, 4, 5, 6, 7, 8].map(n => [V5 + `sketch-en-${n}.webp`, V5 + `sketch-${n}.webp`])),
  // Final design tour: the same screens captured from the prototype in Korean (?lang=ko), 1440×900 at 1.5x.
  // The agent's answer is the English answer in Korean (the local capture had no AI key).
  [FIN + 'map.webp']: GC + 'final-map.webp',
  [FIN + 'ask.webp']: GC + 'final-ask.webp',
  [FIN + 'goal.webp']: GC + 'final-goal.webp',
  [FIN + 'agent.webp']: GC + 'final-agent.webp',
  [V5 + 'retention.webp']: GC + 'final-retention.webp',
  // Test · Iterate: the three task screens and the As is / To be pair
  [V6 + 'task1.jpg']: GC + 'task1.jpg',
  [V6 + 'task2.jpg']: GC + 'task2.jpg',
  [V6 + 'task3.jpg']: GC + 'task3.jpg',
  [V6 + 'after.jpg']: GC + 'after.jpg',
}

// Final design tour: the lit box on the screen ([x, y, width, height] on the 1440×900 screen). Korean screens put a few
// areas in a slightly different place, so the box moves with them. Key = the English box from GameCoveV4.tsx TOUR.
export const KO_SPOT: Record<string, [number, number, number, number]> = {
  '1022,477,405,284': [1022, 433, 405, 282], // A·B: "어느 쪽이 종료 지점인가요?" card
  '636,390,566,143': [785, 390, 415, 143], // B·A: the three suggested goals
  '235,160,1182,734': [214, 232, 1212, 668], // B·B: Day 1 retention + date cohort table
}

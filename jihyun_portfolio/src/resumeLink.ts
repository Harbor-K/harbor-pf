// Harbor's CV. The header's Resume button and the footer's 이력서 link both read this, so a new CV only needs the PDF
// address put back here.
// Dec 15, 2026 (Harbor: "레주메 파일 바꿀 거니까 일단 텅 비게, 아예 파일 없이"): no file for now. RESUME_URL is empty, so the
// buttons stay on the page but download nothing. To turn it back on, set RESUME_URL to the new PDF's address, e.g.
// 'https://raw.githubusercontent.com/Harbor-K/harbor-pf/main/assets/resume/<file>.pdf' (the previous one was
// assets/resume/Harbor_Kim_Resume.pdf).
// When there is a file: the click fetches it and saves it as RESUME_FILE; if that fails it falls back to the file's own
// address. Cmd/Ctrl/Shift-click keeps the browser's own behaviour.
export const RESUME_URL = ''
export const RESUME_FILE = 'Harbor_Kim_Resume.pdf'

type ClickLike = { preventDefault(): void; metaKey?: boolean; ctrlKey?: boolean; shiftKey?: boolean; altKey?: boolean }

export function downloadResume(e: ClickLike) {
  if (!RESUME_URL) { e.preventDefault(); return } // no file yet: do nothing
  if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return
  e.preventDefault()
  fetch(RESUME_URL)
    .then(r => { if (!r.ok) throw new Error(String(r.status)); return r.blob() })
    .then(b => {
      const url = URL.createObjectURL(new Blob([b], { type: 'application/pdf' }))
      const a = document.createElement('a')
      a.href = url
      a.download = RESUME_FILE
      a.style.display = 'none'
      document.body.appendChild(a)
      a.click()
      a.remove()
      window.setTimeout(() => URL.revokeObjectURL(url), 10000)
    })
    .catch(() => { window.location.href = RESUME_URL })
}

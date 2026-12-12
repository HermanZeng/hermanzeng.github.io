const theme = document.querySelector('#theme')
const zh = document.documentElement.lang === 'zh-Hans'
function mode(dark) {
  document.body.classList.toggle('dark', dark)
  theme.setAttribute('aria-pressed', dark)
  theme.textContent = zh ? (dark ? '浅色模式' : '深色模式') : (dark ? 'Light mode' : 'Dark mode')
}
try { mode(localStorage.dark === 'true') } catch {}
theme.onclick = () => {
  mode(!document.body.classList.contains('dark'))
  try { localStorage.dark = document.body.classList.contains('dark') } catch {}
}

const notes = [...document.querySelectorAll('details')]
const links = document.querySelectorAll('.language')
const opened = new URLSearchParams(location.search).get('notes') || ''
notes.forEach((note, i) => {
  if (opened.includes(String(i))) note.open = true
  note.addEventListener('toggle', syncLinks)
})
function syncLinks() {
  const state = notes.map((note, i) => note.open ? i : '').join('')
  links.forEach(link => {
    const url = new URL(link.href)
    url.search = state ? '?notes=' + state : ''
    url.hash = link.closest('footer') ? 'education' : location.hash
    link.href = url.href
  })
}
window.addEventListener('hashchange', syncLinks)
syncLinks()

const find = <T extends HTMLElement = HTMLElement>(selector: string, root: ParentNode = document) =>
  root.querySelector<T>(selector)!
const all = <T extends HTMLElement = HTMLElement>(selector: string, root: ParentNode = document) =>
  Array.from(root.querySelectorAll<T>(selector))
const reduced = matchMedia('(prefers-reduced-motion: reduce)')
const finePointer = matchMedia('(hover: hover) and (pointer: fine)')

const rootEl = document.documentElement
const header = find('#header')
const menu = find('#site-menu')
const menuToggle = find<HTMLButtonElement>('.menu-toggle')
const themeToggle = find<HTMLButtonElement>('#theme-toggle')
const themeMeta = document.querySelector<HTMLMetaElement>('#meta-theme-color')
const sections = all('main > section, #contact')
const navLinks = all<HTMLAnchorElement>('.navigation a, .talk')

// Theme switcher (Deep Obsidian Dark <-> Soft Slate Light)
function syncThemeButton() {
  const isLight = rootEl.dataset.theme === 'light'
  themeToggle.setAttribute('aria-label', isLight ? 'Switch to dark mode' : 'Switch to light mode')
  themeToggle.setAttribute('aria-pressed', String(isLight))
}
syncThemeButton()
themeToggle.addEventListener('click', () => {
  const next = rootEl.dataset.theme === 'light' ? 'dark' : 'light'
  rootEl.dataset.theme = next
  if (themeMeta) themeMeta.content = next === 'light' ? '#e8edf6' : '#080d1a'
  try {
    localStorage.setItem('om-theme', next)
  } catch {}
  syncThemeButton()
  window.dispatchEvent(new CustomEvent('om-theme-change', { detail: next }))
})

// Mobile navigation
function openMenu(open: boolean) {
  menuToggle.setAttribute('aria-expanded', String(open))
  menu.classList.toggle('open', open)
}
menuToggle.hidden = false
menuToggle.addEventListener('click', () => {
  const opening = !menu.classList.contains('open')
  openMenu(opening)
  if (opening) find('a', menu).focus({ preventScroll: true })
})
for (const link of all('a', header)) link.addEventListener('click', () => openMenu(false))
document.addEventListener('click', e => {
  if (!header.contains(e.target as Node)) openMenu(false)
})
header.addEventListener('focusout', e => {
  if (!header.contains(e.relatedTarget as Node | null)) openMenu(false)
})
document.addEventListener('keydown', e => {
  if (e.key === 'Escape' && menu.classList.contains('open')) {
    openMenu(false)
    menuToggle.focus()
  }
})
matchMedia('(max-width:900px)').addEventListener('change', () => openMenu(false))

// Zero-layout-thrash IntersectionObserver section tracking (no ResizeObserver or scroll polling!)
function setActiveNav(id: string) {
  for (const link of navLinks) {
    if (link.hash === '#' + id) link.setAttribute('aria-current', 'location')
    else link.removeAttribute('aria-current')
  }
}
if ('IntersectionObserver' in window) {
  const visible = new Set<string>()
  const spy = new IntersectionObserver(
    entries => {
      for (const entry of entries) {
        if (entry.isIntersecting) visible.add(entry.target.id)
        else visible.delete(entry.target.id)
      }
      for (const s of sections) {
        if (visible.has(s.id)) {
          setActiveNav(s.id)
          break
        }
      }
    },
    { rootMargin: '-22% 0px -55% 0px', threshold: 0 },
  )
  for (const s of sections) spy.observe(s)
}

// Live Aswan clock inside portrait monolith bezel
const clock = find<HTMLTimeElement>('#clock')
const format = new Intl.DateTimeFormat('en-US', {
  timeZone: 'Africa/Cairo',
  hour: '2-digit',
  minute: '2-digit',
  hour12: true,
})
let timeId: number
function syncClock() {
  clearTimeout(timeId)
  rootEl.classList.toggle('paused', document.hidden)
  if (document.hidden) return
  const now = new Date()
  clock.textContent = format.format(now)
  clock.dateTime = now.toISOString()
  timeId = window.setTimeout(syncClock, 60_010 - (now.valueOf() % 60_000))
}
syncClock()
document.addEventListener('visibilitychange', syncClock)

// Lightweight compositor-only scroll reveal
if (!reduced.matches && 'IntersectionObserver' in window) {
  const reveal = new IntersectionObserver(
    entries => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue
        entry.target.classList.replace('waiting', 'visible')
        reveal.unobserve(entry.target)
      }
    },
    { rootMargin: '0px 0px 36px 0px' },
  )
  for (const el of all('[data-reveal]')) {
    if (el.getBoundingClientRect().top <= innerHeight) continue
    el.classList.add('waiting')
    reveal.observe(el)
  }
}

// Zero-Reflow 120FPS Interactive Capabilities Console (Hover OR Click, 0ms layout cost!)
const consoleEl = document.querySelector<HTMLElement>('[data-console]')
if (consoleEl) {
  const tabs = all<HTMLButtonElement>('.console-tab', consoleEl)
  const stages = all<HTMLElement>('.console-stage', consoleEl)
  let currentTab = 0

  function activateCapability(next: number, focusTab = false) {
    if (next === currentTab && tabs[next].classList.contains('is-active')) return
    currentTab = next
    consoleEl!.style.setProperty('--active', String(next))
    for (const [i, tab] of tabs.entries()) {
      const active = i === next
      tab.classList.toggle('is-active', active)
      tab.setAttribute('aria-selected', String(active))
      tab.tabIndex = active ? 0 : -1
      if (active && focusTab) tab.focus({ preventScroll: true })
    }
    for (const [i, stage] of stages.entries()) {
      stage.classList.toggle('is-active', i === next)
    }
  }

  for (const [idx, tab] of tabs.entries()) {
    // Instant GPU switch on mouse hover — zero layout shift, zero cursor jumping!
    tab.addEventListener('pointerenter', e => {
      if (!finePointer.matches || e.pointerType === 'touch') return
      activateCapability(idx)
    })
    tab.addEventListener('click', () => {
      activateCapability(idx)
    })
    tab.addEventListener('keydown', e => {
      if (e.key === 'ArrowDown' || e.key === 'ArrowRight') {
        e.preventDefault()
        activateCapability((currentTab + 1) % tabs.length, true)
      } else if (e.key === 'ArrowUp' || e.key === 'ArrowLeft') {
        e.preventDefault()
        activateCapability((currentTab - 1 + tabs.length) % tabs.length, true)
      }
    })
  }
}

// Copy email helper
const copy = find<HTMLButtonElement>('.copy-email')
const status = find('span', copy)
let copyId: number
copy.hidden = false
copy.addEventListener('click', async () => {
  clearTimeout(copyId)
  try {
    await navigator.clipboard.writeText(copy.dataset.email!)
    status.textContent = copy.dataset.done!
    copy.classList.add('copied')
  } catch {
    const range = document.createRange()
    range.selectNodeContents(find('.email'))
    window.getSelection()?.removeAllRanges()
    window.getSelection()?.addRange(range)
    status.textContent = copy.dataset.failed!
  }
  copyId = window.setTimeout(() => {
    status.textContent = ''
    copy.classList.remove('copied')
  }, 2400)
})

// Accessible modal dialogs for projects & certificates
function useDialog(link: HTMLAnchorElement, dialog: HTMLDialogElement, onOpen: () => void) {
  if (!dialog.showModal) return
  link.setAttribute('aria-haspopup', 'dialog')
  link.setAttribute('aria-controls', dialog.id)
  link.addEventListener('click', event => {
    if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey || event.button !== 0) return
    event.preventDefault()
    onOpen()
    dialog.showModal()
    const scroll = dialog.querySelector('.dialog-scroll')
    if (scroll) scroll.scrollTop = 0
  })
}

function wireDialog(dialog: HTMLDialogElement, move: (step: number) => void) {
  find('.close-dialog', dialog).addEventListener('click', () => dialog.close())
  let startedOutside = false
  function outside(e: MouseEvent) {
    const rect = dialog.getBoundingClientRect()
    return e.clientX < rect.left || e.clientX > rect.right || e.clientY < rect.top || e.clientY > rect.bottom
  }
  dialog.addEventListener('pointerdown', e => {
    startedOutside = outside(e)
  })
  dialog.addEventListener('click', e => {
    if (startedOutside && outside(e)) dialog.close()
  })
  dialog.addEventListener('keydown', e => {
    if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') {
      e.preventDefault()
      move(e.key === 'ArrowRight' ? 1 : -1)
    }
  })
  for (const button of all('[data-step]', dialog)) {
    button.addEventListener('click', () => move(Number(button.dataset.step)))
  }
}

for (const link of all<HTMLAnchorElement>('.project-link')) {
  const dialog = find<HTMLDialogElement>('#project-' + link.dataset.project)
  const slides = all('figure', dialog)
  const caption = find('.gallery-caption span', dialog)
  let current = 0
  function showImage(index: number) {
    current = (index + slides.length) % slides.length
    for (const [i, slide] of slides.entries()) slide.hidden = i !== current
    const img = find<HTMLImageElement>('img', slides[current])
    if (!img.src) img.src = img.dataset.src!
    caption.textContent = img.alt
  }
  useDialog(link, dialog, () => showImage(0))
  wireDialog(dialog, step => showImage(current + step))
}

const certs = all<HTMLAnchorElement>('.credential')
const certDialog = find<HTMLDialogElement>('#cert-dialog')
let currentCert = 0
function displayCert(index: number) {
  currentCert = (index + certs.length) % certs.length
  const cert = certs[currentCert]
  const image = find<HTMLImageElement>('img', certDialog)
  const title = find('.cert-card-title', cert).textContent || ''
  const issuer = find('.cert-issuer', cert).textContent || ''
  find('#certificate-title').textContent = title
  image.alt = `${title} — ${issuer}`
  image.src = cert.href
  find<HTMLAnchorElement>('a', certDialog).href = cert.href
  find('.cert-footer span').textContent = `${currentCert + 1} / ${certs.length}`
}
for (const [i, link] of certs.entries()) useDialog(link, certDialog, () => displayCert(i))
wireDialog(certDialog, step => displayCert(currentCert + step))

export {}

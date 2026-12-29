// Grounded static portrait monolith — zero mouse-follow wobble, lazy on-demand ASCII matrix.
const figure = document.querySelector<HTMLElement>('.portrait-monolith')!
const photo = figure.querySelector<HTMLImageElement>('#portrait')!
const canvas = figure.querySelector<HTMLCanvasElement>('#ascii')!
const toggle = figure.querySelector<HTMLButtonElement>('.ascii-switch')!
let finished = false

function drawAscii() {
  const columns = 132
  const rows = 112
  const sample = document.createElement('canvas')
  sample.width = columns
  sample.height = rows
  const source = sample.getContext('2d')
  const paint = canvas.getContext('2d')
  if (!source || !paint) return false
  paint.clearRect(0, 0, canvas.width, canvas.height)
  source.drawImage(photo, 0, 0, columns, rows)
  const pixels = source.getImageData(0, 0, columns, rows).data
  const stepX = canvas.width / columns
  const stepY = canvas.height / rows
  const glyphs = ' .:;-+=x*#W@'
  const isLight = document.documentElement.dataset.theme === 'light'
  paint.font = 'bold 15px monospace'
  paint.textBaseline = 'middle'
  paint.textAlign = 'center'

  for (let row = 0; row < rows; row++) {
    for (let col = 0; col < columns; col++) {
      const start = (row * columns + col) * 4
      const r = pixels[start]
      const g = pixels[start + 1]
      const b = pixels[start + 2]
      if (pixels[start + 3] < 40) continue
      const isBlue = b - r > 68
      const luma = Math.min(1, (r + g + b) / 700)

      if (isBlue) {
        const bit = (row * 71 + col * 37 + col * row) % 5 > 1 ? '1' : '0'
        paint.fillStyle = isLight ? '#2147d6' : '#5e8eff'
        paint.fillText(bit, (col + 0.5) * stepX, (row + 0.5) * stepY)
      } else if (isLight) {
        const ink = 1 - Math.sqrt(luma) * 0.78
        const idx = Math.max(1, Math.min(glyphs.length - 1, Math.round(ink * (glyphs.length - 1))))
        const shade = Math.round(16 + (1 - ink) * 88)
        paint.fillStyle = `rgb(${shade} ${shade + 8} ${Math.min(155, shade + 28)})`
        paint.fillText(glyphs[idx], (col + 0.5) * stepX, (row + 0.5) * stepY)
      } else {
        const idx = Math.round(Math.sqrt(luma) * (glyphs.length - 1))
        const shade = Math.round(82 + 173 * Math.sqrt(luma))
        paint.fillStyle = `rgb(${shade} ${shade} ${Math.min(255, shade + 14)})`
        paint.fillText(glyphs[idx], (col + 0.5) * stepX, (row + 0.5) * stepY)
      }
    }
  }
  return true
}

async function enableAscii() {
  try {
    await photo.decode()
  } catch {
    return
  }
  toggle.hidden = false
  toggle.addEventListener('click', () => {
    if (!finished) finished = drawAscii()
    if (!finished) {
      toggle.hidden = true
      return
    }
    const enabled = figure.classList.toggle('is-ascii')
    toggle.setAttribute('aria-pressed', String(enabled))
  })
}
void enableAscii()

window.addEventListener('om-theme-change', () => {
  if (finished) drawAscii()
})

export {}

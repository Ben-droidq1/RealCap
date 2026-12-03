import { formatDateTime, pct } from './format.js'

const WIDTH = 1200
const HEIGHT = 675
const SCALE = 2

function roundRect(ctx, x, y, width, height, radius) {
  ctx.beginPath()
  ctx.roundRect(x, y, width, height, radius)
}

/**
 * Draw the share card with the Canvas API. Canvas keeps the export reliable
 * (no off-screen DOM, no cross-origin font embedding) and still uses the data
 * and loaded Inter face.
 */
export async function downloadShareCard({ sectors, snapshot }) {
  await document.fonts.ready
  try {
    await document.fonts.load('600 64px Inter')
    await document.fonts.load('600 18px Inter')
    await document.fonts.load('700 16px Inter')
  } catch {
    /* fall back to the system sans face */
  }

  const canvas = document.createElement('canvas')
  canvas.width = WIDTH * SCALE
  canvas.height = HEIGHT * SCALE
  const ctx = canvas.getContext('2d')
  if (!ctx) throw new Error('Canvas is not available')

  ctx.scale(SCALE, SCALE)
  ctx.textBaseline = 'middle'

  // Background + soft teal glow.
  ctx.fillStyle = '#0e1116'
  ctx.fillRect(0, 0, WIDTH, HEIGHT)
  const glow = ctx.createRadialGradient(150, 0, 0, 150, 0, 620)
  glow.addColorStop(0, 'rgba(61, 220, 192, 0.13)')
  glow.addColorStop(1, 'rgba(61, 220, 192, 0)')
  ctx.fillStyle = glow
  ctx.fillRect(0, 0, WIDTH, HEIGHT)

  // Brand: 3x3 dot mark + wordmark.
  ctx.fillStyle = '#3ddcc0'
  for (let row = 0; row < 3; row += 1) {
    for (let col = 0; col < 3; col += 1) {
      ctx.beginPath()
      ctx.arc(66 + col * 8, 58 + row * 8, 2.1, 0, Math.PI * 2)
      ctx.fill()
    }
  }
  ctx.fillStyle = '#e6eaf0'
  ctx.font = '700 16px Inter, system-ui, sans-serif'
  if ('letterSpacing' in ctx) ctx.letterSpacing = '2.4px'
  ctx.fillText('REALCAP', 96, 66)
  if ('letterSpacing' in ctx) ctx.letterSpacing = '0px'

  ctx.fillStyle = '#9aa4b2'
  ctx.font = '400 14px Inter, system-ui, sans-serif'
  ctx.textAlign = 'right'
  ctx.fillText('realcap.xyz', WIDTH - 64, 66)
  ctx.textAlign = 'left'

  // Eyebrow + headline.
  ctx.fillStyle = '#3ddcc0'
  ctx.font = '600 12px Inter, system-ui, sans-serif'
  if ('letterSpacing' in ctx) ctx.letterSpacing = '2.6px'
  ctx.fillText('SOLANA SECTOR LIQUIDITY TRACKER', 64, 160)
  if ('letterSpacing' in ctx) ctx.letterSpacing = '0px'

  ctx.fillStyle = '#e6eaf0'
  ctx.font = '600 64px Inter, system-ui, sans-serif'
  ctx.fillText('Market cap is paper.', 64, 228)
  ctx.fillText('Liquidity is real.', 64, 300)

  // One bar per sector, sorted by backing ratio.
  const rows = sectors.slice(0, 6)
  const barX = 200
  const barW = 820
  const pctX = WIDTH - 64
  rows.forEach((sector, index) => {
    const y = 376 + index * 38
    const ratio = Math.max(sector.backing_ratio ?? 0, 0)

    ctx.fillStyle = '#e6eaf0'
    ctx.font = '600 18px Inter, system-ui, sans-serif'
    ctx.fillText(sector.name, 64, y + 8)

    ctx.fillStyle = '#2a323d'
    roundRect(ctx, barX, y, barW, 14, 7)
    ctx.fill()

    ctx.fillStyle = '#3ddcc0'
    roundRect(ctx, barX, y, Math.max(barW * ratio, 3), 14, 7)
    ctx.fill()

    ctx.fillStyle = '#3ddcc0'
    ctx.font = '600 18px Inter, system-ui, sans-serif'
    ctx.textAlign = 'right'
    ctx.fillText(pct(ratio), pctX, y + 8)
    ctx.textAlign = 'left'
  })

  // Footer rule, snapshot line and the sample tag.
  ctx.strokeStyle = '#232a33'
  ctx.lineWidth = 1
  ctx.beginPath()
  ctx.moveTo(64, 618)
  ctx.lineTo(WIDTH - 64, 618)
  ctx.stroke()

  ctx.fillStyle = '#9aa4b2'
  ctx.font = '400 13px Inter, system-ui, sans-serif'
  ctx.fillText(`${formatDateTime(snapshot?.generated_at)} · Solana pools only`, 64, 646)

  if (snapshot?.is_placeholder) {
    const label = 'SAMPLE DATA'
    ctx.font = '700 11px Inter, system-ui, sans-serif'
    if ('letterSpacing' in ctx) ctx.letterSpacing = '1.4px'
    const textWidth = ctx.measureText(label).width
    const pillW = textWidth + 22
    const pillH = 26
    const pillX = WIDTH - 64 - pillW
    const pillY = 633

    ctx.strokeStyle = 'rgba(61, 220, 192, 0.4)'
    roundRect(ctx, pillX, pillY, pillW, pillH, 13)
    ctx.stroke()

    ctx.fillStyle = '#3ddcc0'
    ctx.textAlign = 'center'
    ctx.fillText(label, pillX + pillW / 2, pillY + pillH / 2 + 0.5)
    ctx.textAlign = 'left'
    if ('letterSpacing' in ctx) ctx.letterSpacing = '0px'
  }

  const blob = await new Promise((resolve, reject) => {
    canvas.toBlob((result) => {
      if (result) resolve(result)
      else reject(new Error('Could not render the share card'))
    }, 'image/png')
  })

  const url = URL.createObjectURL(blob)
  const link = document.createElement('a')
  link.href = url
  link.download = `realcap-${String(snapshot?.generated_at ?? 'snapshot').slice(0, 10)}.png`
  document.body.appendChild(link)
  link.click()
  link.remove()
  window.setTimeout(() => URL.revokeObjectURL(url), 1500)
}

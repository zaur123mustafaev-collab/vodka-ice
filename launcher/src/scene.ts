import { tx } from './render'

// Play's picture: a bottle frozen into a block of ice (`public/brand/ice.webp`).
// Around New Year it snows and a string of lights hangs over the page.

/** From 15 December to 14 January. */
export function winterHoliday(now = new Date()): boolean {
  return (now.getMonth() === 11 && now.getDate() >= 15) || (now.getMonth() === 0 && now.getDate() <= 14)
}

/** Fixed positions, so that redrawing the page does not make the snow jump. */
function snow(): string {
  return Array.from({ length: 34 }, (_, i) => {
    const spread = (step: number) => (i * step) % 1
    const size = 2 + Math.round(spread(0.733) * 4)
    return `<i style="left:${(spread(0.618) * 100).toFixed(1)}%;width:${size}px;height:${size}px;` +
      `animation-duration:${(9 + spread(0.377) * 11).toFixed(1)}s;animation-delay:-${(spread(0.291) * 20).toFixed(1)}s"></i>`
  }).join('')
}

function lights(): string {
  const bulbs = Array.from({ length: 13 }, (_, i) => {
    const x = 30 + i * 80
    const sag = 16 + 20 * Math.sin(((i % 4) / 4) * Math.PI)
    return `<circle class="bulb b${i % 4}" cx="${x}" cy="${(sag + 8).toFixed(1)}" r="5"/>`
  }).join('')
  return `<svg class="lights" viewBox="0 0 1020 60" preserveAspectRatio="xMidYMin slice"><path d="M-10 12Q110 62 190 14Q270 62 350 14Q430 62 510 14Q590 62 670 14Q750 62 830 14Q910 62 1030 12"/>${bulbs}</svg>`
}

export function scene(): string {
  const holiday = winterHoliday()
  return `<div class="scene" aria-hidden="true">
    <img class="scene-ice" src="/brand/ice.webp" alt="" draggable="false">
    ${holiday ? `<div class="snow">${snow()}</div>${lights()}<span class="wish">${tx('Happy New Year!')}</span>` : ''}
  </div>`
}

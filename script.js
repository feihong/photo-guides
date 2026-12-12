import { SVG } from 'https://esm.sh/@svgdotjs/svg.js'

const margin = 10
const width = (33 + 2 * margin) * 10
const height = (48 + 2 * margin) * 10

const top = 5 // top of head should be 5 from the top
const faceWidths = [15, 22] // faces should be between 15 and 22

const draw =
  SVG()
    .addTo('#chinese-visa')
    .size(width, height)
    .viewbox(0, 0, 33 + 2 * margin, 48 + 2 * margin)
draw.style().words(`
rect, line {
    fill: none;
    stroke: #ffff88;
    stroke-width: 0.1;
  }
  .soft {
    stroke-dasharray: 0.5 0.2;
  }
`)

draw.rect(33, 48).move(margin, margin).attr({ style: 'stroke-width: 0.2;'})

// horizontal lines
const ys = [
  margin + top,
  margin + top + 33, // top of head to chin can be at most 33
]
ys.forEach(y => draw.line(0, y, width, y));

// vertical lines
faceWidths.forEach((w, i) => {
  const d = (33 - w) / 2
  const xs = [margin + d, margin + 33 - d]

  xs.forEach(x => draw.line(x, 0, x, height).addClass(i == 0 ? 'soft' : undefined))
})

const btn = document.getElementById('visa-btn')
btn.addEventListener('click', () => {
  const svg = document.querySelector('#chinese-visa svg')

  const serializer = new XMLSerializer()
  let source = serializer.serializeToString(svg)
  const blob = new Blob([source], { type: 'image/svg+xml;charset=utf-8' })
  const blobUrl = URL.createObjectURL(blob)

  const link = document.createElement('a')
  link.href = blobUrl
  link.download = 'chinese-visa-photo-guide.svg'
  document.body.appendChild(link)
  link.click()
  document.body.removeChild(link)

  setTimeout(() => URL.revokeObjectURL(blobUrl), 1000)
})

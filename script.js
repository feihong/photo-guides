import { SVG } from 'https://esm.sh/@svgdotjs/svg.js'

function drawVisaPhotoGuide() {
  const margin = 10
  const width = (33 + 2 * margin) * 10
  const height = (48 + 2 * margin) * 10

  const top = 5 // top of head should be 5 from the top
  const faceWidths = [15, 22] // faces should be between 15 and 22
  const color = 'blue' // color of guide lines

  const host = document.querySelector('#visa div')
  const shadow = host.attachShadow({ mode: 'open' })

  const draw =
    SVG()
      .addTo(shadow)
      .size(width, height)
      .viewbox(0, 0, 33 + 2 * margin, 48 + 2 * margin)

  draw.style().words(`
  rect, line {
      fill: none;
      stroke: ${color};
      stroke-width: 0.1;
    }
    .soft {
      stroke-dasharray: 0.5 0.2;
    }
  `)

  draw.rect(33, 48).move(margin, margin).attr({ style: 'stroke-width: 0.2;' })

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
}

function drawWalgreensPhotoGuide() {
  const width = 6 * 25.4
  const height = 4 * 25.4
  const color = '#999'

  const hgap = (width - 33 * 4) / 5
  const vgap = (height - 48 * 2) / 3

  const host = document.querySelector('#walgreens div')
  const shadow = host.attachShadow({ mode: 'open' })

  const draw =
    SVG()
      .addTo(shadow)
      .size(width * 4, height * 4)
      .viewbox(0, 0, width, height)

  draw.style().words(`
    rect {
      fill: none;
      stroke: ${color};
      stroke-width: 0.2;
    }
    .photo {
      stroke-dasharray: 1 1;
    }
  `)

  draw.rect(width, height)

  for (let x = 0; x < 4; x++) {
    for (let y = 0; y < 2; y++) {
      draw.rect(33, 48)
        .addClass('photo')
        .move((x + 1) * hgap + x * 33, (y + 1) * vgap + y * 48)
    }
  }
}

function enableDownloadButton(selector, fileName) {
  const parent = document.querySelector(selector)
  const btn = parent.querySelector('button')

  btn.addEventListener('click', () => {
    const svg = parent.querySelector('svg')

    const serializer = new XMLSerializer()
    let source = serializer.serializeToString(svg)
    const blob = new Blob([source], { type: 'image/svg+xml;charset=utf-8' })
    const blobUrl = URL.createObjectURL(blob)

    const link = document.createElement('a')
    link.href = blobUrl
    link.download = fileName
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)

    setTimeout(() => URL.revokeObjectURL(blobUrl), 1000)
  })
}

drawVisaPhotoGuide()
enableDownloadButton('#visa', 'chinese-visa-photo-guide.svg')

drawWalgreensPhotoGuide()
enableDownloadButton('#walgreens', 'walgreens-4x6-photo-guide.svg')

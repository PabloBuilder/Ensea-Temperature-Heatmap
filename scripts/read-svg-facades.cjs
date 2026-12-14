// Extract only exact outline contacts from the actual application floor drawings.
const { buildSync } = require('esbuild')
const { writeFileSync } = require('node:fs')
const Module = require('node:module')

function edges(path) {
  const tokens = path.match(/[A-Za-z]|-?\d+(?:\.\d+)?/g) ?? []
  const result = []
  let x, y, startX, startY
  const add = (nx, ny) => {
    if (x !== nx || y !== ny) {
      if (x !== nx && y !== ny) throw new Error('Non-orthogonal segment')
      result.push({ x, y, nx, ny })
    }
    x = nx; y = ny
  }
  for (let i = 0; i < tokens.length;) {
    const op = tokens[i++]
    if (op === 'M') { x = startX = Number(tokens[i++]); y = startY = Number(tokens[i++]) }
    else if (op === 'H') add(Number(tokens[i++]), y)
    else if (op === 'V') add(x, Number(tokens[i++]))
    else if (op === 'Z') add(startX, startY)
    else throw new Error(`Unsupported outline command: ${op}`)
  }
  return result
}

const overlap = (a, b, c, d) => Math.max(0, Math.min(Math.max(a, b), Math.max(c, d)) - Math.max(Math.min(a, b), Math.min(c, d)))
function contacts(room, outline) {
  // Outlines in A/D have clockwise winding in SVG coordinates; interior is to the right of each segment.
  const totals = { top: 0, right: 0, bottom: 0, left: 0 }
  for (const o of outline) for (const r of room) {
    if (o.y === o.ny && r.y === o.y && r.ny === o.y) totals[o.nx > o.x ? 'top' : 'bottom'] += overlap(o.x, o.nx, r.x, r.nx)
    if (o.x === o.nx && r.x === o.x && r.nx === o.x) totals[o.ny > o.y ? 'right' : 'left'] += overlap(o.y, o.ny, r.y, r.ny)
  }
  return totals
}

const output = process.argv[2]
if (!output) throw new Error('Usage: node scripts/read-svg-facades.cjs <output.json>')
const bundled = buildSync({ stdin: { contents: 'export { getFloorDrawing } from "./src/FloorPlan"', resolveDir: process.cwd() }, bundle: true, platform: 'node', format: 'cjs', write: false })
const mod = new Module('floor-plan', module)
mod._compile(bundled.outputFiles[0].text, 'floor-plan.cjs')
const { getFloorDrawing } = mod.exports
const byRoom = {}
for (const buildingId of ['A', 'C', 'D']) for (const level of [0, 1, 2, 3]) {
  const drawing = getFloorDrawing({ buildingId, level })
  const outline = edges(drawing.outline)
  if (outline.reduce((sum, { x, y, nx, ny }) => sum + x*ny - nx*y, 0) <= 0) throw new Error('Expected clockwise outline')
  for (const room of drawing.rooms) byRoom[room.id] = contacts(edges(room.d), outline)
}
// The common A01/A02 enclosure contains no internal separation in the thermal model.
byRoom['A01+A02'] = Object.fromEntries(Object.keys(byRoom.A01).map(side => [side, byRoom.A01[side] + byRoom.A02[side]]))
writeFileSync(output, `${JSON.stringify(byRoom, null, 2)}\n`)

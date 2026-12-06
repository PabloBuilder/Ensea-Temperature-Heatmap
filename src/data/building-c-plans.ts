import type { FloorDrawing, PlanRoom } from './building-a-plans'

// Plans schématiques d’après les quatre photos du bâtiment C, sans portes.
function rect(left: number, top: number, right: number, bottom: number) {
  return { d: `M${left} ${top}H${right}V${bottom}H${left}Z`, x: (left + right) / 2, y: (top + bottom) / 2 }
}

function room(label: string, left: number, top: number, right: number, bottom: number): PlanRoom {
  return { id: `C${label}`, label, ...rect(left, top, right, bottom) }
}

function reference(label: string, left: number, top: number, right: number, bottom: number) {
  const vertical = right - left < 35 && bottom - top > 60
  return { label, ...rect(left, top, right, bottom), vertical, labelWidth: (vertical ? bottom - top : right - left) - 8 }
}

const viewBox = '0 0 680 460'
const outline = 'M18 65H146V24H205V65H662V430H18Z'
const landmarks = [{ label: 'Passerelle vers D', x: 176, y: 15 }]

function ground(): FloorDrawing {
  return {
    viewBox, outline, landmarks, fixtures: '',
    referenceSpaces: [
      reference('Réserve 02', 18, 127, 128, 184),
      reference('Reprographie 03', 71, 184, 128, 288),
      reference('Réserve 18', 194, 252, 334, 333),
      reference('Dépôt repro.', 238, 225, 325, 252),
      reference('Local technique', 194, 225, 238, 252),
      reference('Dépôt', 372, 235, 488, 262),
      reference('Escaliers', 205, 65, 320, 128),
      reference('WC', 249, 128, 320, 189),
      reference('Asc.', 205, 128, 249, 177),
      reference('Escalier', 552, 185, 662, 246),
      reference('WC', 552, 246, 662, 322),
      reference('WC', 552, 322, 662, 361),
    ],
    rooms: [
      { id: 'C01', d: 'M18 65H71V91H128V127H18Z', x: 48, y: 99 },
      room('04', 18, 184, 71, 288),
      room('05', 18, 288, 128, 359),
      room('06', 18, 359, 128, 430),
      room('07', 188, 353, 246, 430),
      room('08', 246, 353, 304, 430),
      room('09', 304, 353, 361, 430),
      room('10', 361, 353, 419, 430),
      room('11', 419, 353, 483, 430),
      room('12', 530, 361, 662, 430),
      room('13', 548, 65, 662, 185),
      room('14', 488, 65, 548, 152),
      room('15', 431, 65, 488, 185),
      room('16', 375, 65, 431, 185),
      room('17', 320, 65, 375, 189),
      room('19', 334, 262, 415, 333),
      room('20', 415, 262, 507, 333),
    ],
  }
}

function upper(level: 1 | 2 | 3): FloorDrawing {
  const label = (suffix: number) => String(level * 100 + suffix)
  return {
    viewBox, outline, landmarks, fixtures: '',
    referenceSpaces: [
      ...(level === 1 ? [reference('Cantine', 18, 65, 146, 430)] : []),
      reference('Escalier', 205, 65, 316, 132),
      reference('Asc.', 205, 132, 251, 170),
      reference('WC', 251, 132, 316, 183),
      reference('Escalier', 169, 240, 205, 405),
      reference('Local technique', 205, 208, 246, 235),
      reference('Dépôt', 246, 208, 320, 235),
      reference('Dépôt', 378, 208, 493, 235),
      reference('Escalier', 544, 181, 662, 246),
    ],
    rooms: [
      ...(level === 1 ? [] : [room(label(1), 18, 65, 146, 236), room(label(2), 18, 236, 146, 430)]),
      { id: `C${label(3)}`, d: 'M205 235H348V402H377V430H205Z', x: 274, y: 326 },
      { id: `C${label(4)}`, d: 'M348 235H518V402H491V430H377V402H348Z', x: 432, y: 328 },
      { id: `C${label(5)}`, d: 'M518 246H662V430H491V402H518Z', x: 588, y: 334 },
      room(label(6), 544, 65, 662, 181),
      room(label(7), 488, 65, 544, 154),
      room(label(8), 435, 65, 488, 183),
      room(label(9), 376, 65, 435, 183),
      room(label(10), 316, 65, 376, 183),
    ],
  }
}

export const buildingCPlans: Readonly<Record<number, FloorDrawing | undefined>> = { 0: ground(), 1: upper(1), 2: upper(2), 3: upper(3) }

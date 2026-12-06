import type { FloorDrawing, PlanRoom } from './building-a-plans'

// Schémas non cotés, redressés d’après « Batiment D/Etage 0–3.jpg ».
// Les espaces hors heatmap sont des repères, pas des entrées de l’inventaire thermique.
function block(left: number, top: number, right: number, bottom: number) {
  return `M${left} ${top}H${right}V${bottom}H${left}Z`
}

function room(label: string, left: number, top: number, right: number, bottom: number, name?: string): PlanRoom {
  return { id: `D${label}`, label, name, d: block(left, top, right, bottom), x: (left + right) / 2, y: (top + bottom) / 2 }
}

function reference(label: string, left: number, top: number, right: number, bottom: number) {
  const vertical = right - left < 35 && bottom - top > 60
  const labelWidth = (vertical ? bottom - top : right - left) - 8
  return { label, d: block(left, top, right, bottom), x: (left + right) / 2, y: (top + bottom) / 2, labelWidth, vertical }
}

function row(top: number, bottom: number, start: number, zones: readonly (readonly [label: string, end: number])[]) {
  const rooms: PlanRoom[] = []
  let left = start
  for (const [label, end] of zones) {
    if (label) rooms.push(room(label, left, top, end, bottom))
    left = end
  }
  return rooms
}

function column(left: number, right: number, start: number, zones: readonly (readonly [label: string, end: number])[]) {
  const rooms: PlanRoom[] = []
  let top = start
  for (const [label, end] of zones) {
    if (label) rooms.push(room(label, left, top, right, end))
    top = end
  }
  return rooms
}

// Motif extérieur inspiré de la photo du RDC, sans zone ni libellé.
function exteriorLines(top: number, right: number) {
  const left = 20
  const bottom = top + 120
  const spacing = (right - left) / 15
  const steps = Array.from({ length: 14 }, (_, i) => `M${left + (i + 1) * spacing} ${top + 6}V${bottom - 6}`).join('')
  return block(left, top, right, bottom) + steps
}

const viewBox = '0 0 1280 620'
const upperFloors = 'M20 24H356V58H422V24H1260V284H1060V254H972V284H747V254H654V284H400V245H325V600H158V184H236V133H20Z'
const upperPalier = [{ x: 371, y: 183, label: 'Palier' }]

export const buildingDPlans: Readonly<Record<number, FloorDrawing | undefined>> = {
  0: {
    viewBox,
    exteriorLines: exteriorLines(153, 205),
    outline: 'M20 24H365V56H425V24H1260V275H423V254H351V451H299V532H226V275H205V153H20Z',
    fixtures: '',
    referenceSpaces: [
      reference('051', 423, 199, 465, 275), reference('053', 465, 199, 507, 275),
      reference('Escalier', 299, 111, 375, 150),
      reference('WC', 586, 112, 619, 142), reference('Escalier', 619, 112, 696, 142),
      reference('WC', 883, 112, 916, 142), reference('Escalier', 916, 112, 993, 142),
      reference('070-2', 1204, 24, 1260, 93), reference('070-1', 1204, 93, 1260, 142),
      reference('Escalier', 226, 451, 299, 532),
    ],
    rooms: [
      ...row(24, 91, 20, [['041', 82], ['039', 161], ['037', 231], ['037-1', 278], ['035', 321], ['033', 365]]),
      ...row(111, 153, 52, [['038-1', 95], ['038', 141], ['036', 186], ['034', 230], ['032', 290]]),
      ...row(24, 81, 574, [['052', 646], ['058', 718]]),
      ...row(24, 81, 871, [['062', 945], ['068', 1021]]),
      room('050', 425, 24, 574, 142), room('060', 718, 24, 871, 142), room('070', 1021, 24, 1204, 142),
      ...row(199, 275, 507, [['055', 585], ['057', 665], ['059', 721], ['', 744], ['061', 825], ['063', 912], ['065', 997], ['067', 1084], ['069', 1172], ['071', 1260]]),
      room('Curium', 226, 275, 351, 451),
    ],
  },
  1: {
    viewBox,
    exteriorLines: exteriorLines(127, 158),
    outline: 'M20 24H358V57H425V24H1260V255H323V600H172V127H20Z',
    fixtures: '',
    referenceSpaces: [
      reference('Escalier', 292, 98, 369, 127),
      reference('WC', 583, 106, 615, 142), reference('Escalier', 615, 106, 704, 142),
      reference('WC', 902, 106, 937, 142), reference('Escalier', 937, 106, 1024, 142),
      reference('Fab Lab 167', 1156, 99, 1260, 142),
    ],
    rooms: [
      ...row(24, 86, 20, [['143', 74], ['141', 119], ['139', 163], ['137', 207], ['135', 281], ['133', 320], ['131', 358]]),
      room('165', 425, 24, 571, 142),
      ...row(24, 66, 571, [['163', 650], ['159', 728]]),
      { ...room('151', 728, 24, 890, 142, 'Foyer'), label: 'Foyer' },
      ...row(24, 73, 890, [['183', 931], ['181', 972], ['177', 1014], ['175', 1057]]),
      { ...room('171', 1057, 24, 1156, 142, 'Fab Lab 171'), label: 'Fab Lab' },
      room('173', 1156, 24, 1260, 99),
      { ...room('101', 172, 225, 323, 600, 'Epsilon Lab'), label: 'Epsilon Lab' },
    ],
  },
  2: {
    viewBox,
    exteriorLines: exteriorLines(133, 148),
    outline: upperFloors,
    fixtures: '',
    referenceSpaces: [
      reference('267-1', 505, 24, 583, 85), reference('283-2', 1205, 24, 1260, 93),
      reference('Réserve', 1205, 93, 1260, 149),
      reference('Réserve', 861, 24, 906, 66), reference('Réserve', 861, 66, 906, 107), reference('Réserve', 861, 107, 906, 149),
      reference('WC', 251, 184, 325, 229), reference('Escalier', 221, 505, 251, 600),
      reference('Escalier', 270, 106, 344, 133),
      reference('WC', 594, 114, 622, 149), reference('Escalier', 622, 114, 705, 149),
      reference('WC', 914, 114, 947, 149), reference('Escalier', 947, 114, 1026, 149),
    ],
    landmarks: upperPalier,
    rooms: [
      ...row(24, 87, 20, [['', 64], ['239', 105], ['237', 188], ['235', 262], ['233', 310], ['231', 356]]),
      ...column(158, 221, 184, [['201', 229], ['203', 274], ['205', 319], ['207', 365], ['209', 411], ['211', 457], ['213', 503], ['215', 550], ['217', 600]]),
      ...column(251, 325, 229, [['206', 318], ['208', 364], ['210', 411], ['212', 457], ['214', 503], ['216', 600]]),
      { id: 'D267', d: 'M422 24H505V85H583V144H422Z', x: 472, y: 107 },
      ...row(24, 85, 583, [['285', 665], ['263', 747]]),
      room('261', 747, 24, 861, 149), room('289', 906, 24, 987, 100),
      room('283', 1056, 24, 1205, 149),
      ...row(203, 284, 400, [['251', 482], ['253', 525], ['255', 568], ['257', 611], ['259', 654]]),
      ...row(203, 284, 747, [['271', 784], ['273', 822], ['275', 860], ['277', 896], ['279', 935], ['281', 972]]),
      ...row(203, 284, 1060, [['291', 1105], ['293', 1152], ['295', 1199], ['297', 1260]]),
    ],
  },
  3: {
    viewBox,
    exteriorLines: exteriorLines(133, 148),
    outline: upperFloors,
    fixtures: '',
    referenceSpaces: [
      reference('Local 336', 119, 105, 169, 133), reference('WC', 231, 105, 270, 133),
      reference('Escalier', 284, 105, 344, 133),
      reference('WC', 251, 194, 325, 234), reference('Escalier', 221, 510, 251, 600),
      reference('Serveurs', 400, 106, 442, 148),
      reference('WC', 577, 106, 609, 148), reference('Escalier', 609, 106, 675, 148), reference('Service', 675, 106, 711, 148),
      reference('WC', 909, 106, 941, 148), reference('Escalier', 941, 106, 1008, 148), reference('Service', 1008, 106, 1044, 148),
    ],
    landmarks: upperPalier,
    rooms: [
      ...row(24, 87, 20, [['', 62], ['341', 108], ['339', 149], ['337', 189], ['335', 229], ['333', 276], ['331', 356]]),
      ...column(158, 221, 184, [['301', 229], ['303', 274], ['305', 319], ['307', 365], ['309', 411], ['311', 457], ['313', 503], ['315', 550], ['317', 600]]),
      ...column(251, 325, 234, [['304', 274], ['306', 319], ['308', 365], ['310', 411], ['312', 457], ['314', 503], ['316', 600]]),
      ...row(24, 83, 422, [['350', 501], ['352', 577], ['354', 615], ['356', 653], ['358', 691], ['360', 729], ['362', 809], ['364', 891], ['366', 932], ['368', 971], ['370', 1010], ['372', 1050], ['374', 1135]]),
      room('376', 1135, 24, 1260, 89),
      ...row(106, 148, 442, [['353', 482], ['355', 523], ['357', 563]]),
      ...row(106, 148, 729, [['367', 811], ['369', 897]]),
      ...row(89, 147, 1050, [['375', 1099], ['377', 1140], ['379', 1260]]),
      ...row(203, 284, 400, [['380', 444], ['381', 487], ['382', 528], ['383', 570], ['384', 654]]),
      ...row(203, 284, 747, [['385', 784], ['386', 822], ['387', 860], ['388', 898], ['389', 935], ['390', 972]]),
      ...row(203, 284, 1060, [['391', 1105], ['392', 1151], ['393', 1196], ['394', 1260]]),
    ],
  },
}

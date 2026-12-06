// Tracés schématiques d’après les photos du bâtiment A. Géométrie non cotée.
export type PlanRoom = {
  id: string
  d: string
  x: number
  y: number
  label?: string
  name?: string
  door?: string
  badge?: readonly [number, number]
}

export type FloorDrawing = {
  viewBox?: string
  exteriorLines?: string
  outline: string
  fixtures: string
  details?: string
  landmarks?: { x: number; y: number; label: string }[]
  referenceSpaces?: readonly { d: string; x: number; y: number; label: string; labelWidth: number; vertical: boolean }[]
  rooms: readonly PlanRoom[]
}

function rect(id: string, left: number, top: number, right: number, bottom: number): PlanRoom {
  return {
    id: `A${id}`,
    d: `M${left} ${top}H${right}V${bottom}H${left}Z`,
    x: (left + right) / 2,
    y: (top + bottom) / 2,
  }
}

function stairs(x: number, y: number, width: number, step: number, count: number) {
  return Array.from({ length: count }, (_, i) => `M${x} ${y + step * i}h${width}`).join('')
}

const ground: FloorDrawing = {
  outline: 'M18 54H662V484H18Z',
  fixtures: 'M18 276H117V330H18Z M18 330H117V374H18Z M18 374H117V391H18Z M117 276H155V310H117Z M155 276H231V332H155Z M231 276H350V332H231Z',
  details: stairs(27, 348, 81, 6, 6) + stairs(250, 300, 70, 6, 5) + stairs(367, 142, 34, 6, 10),
  rooms: [
    { ...rect('01', 444, 54, 662, 176), door: 'M444 120v20' },
    { ...rect('02', 444, 176, 662, 328), door: 'M444 260v20' },
    { ...rect('03', 564, 358, 662, 484), door: 'M564 370v19' },
    { ...rect('04', 462, 374, 564, 484), door: 'M475 374h17' },
    { ...rect('05', 357, 374, 462, 484), door: 'M429 374h17' },
    { ...rect('06', 247, 382, 357, 484), door: 'M325 382h17' },
    { ...rect('07', 140, 382, 247, 484), door: 'M213 382h17' },
    { ...rect('08', 18, 391, 140, 484), door: 'M113 391h17' },
    { id: 'A09', d: 'M18 54H350V147H307V186H350V276H18Z', x: 160, y: 161, name: 'Amphithéâtre 09', door: 'M350 104v20' },
    { ...rect('09-regie', 307, 147, 350, 186), label: '09', name: 'Régie de l’amphithéâtre 09', door: 'M350 154v14' },
    { id: 'A015', label: '015', name: 'Hall 015', d: 'M350 54H444V328H662V358H564V374H357V382H140V391H117V332H350Z', x: 405, y: 246 },
  ],
}

const second: FloorDrawing = {
  outline: 'M18 54H339V20H440V54H662V484H18Z',
  fixtures: 'M18 331H119V380H18Z M152 225H344V328H152Z M152 272H344 M232 225V328 M280 225V272 M315 225V272 M449 226H480V329H449Z M480 226H532V329H480Z M345 412H441V484H345Z',
  details: stairs(30, 340, 74, 6, 6) + stairs(242, 279, 66, 6, 7) + stairs(359, 28, 64, 5, 6),
  landmarks: [{ x: 506, y: 280, label: '213' }, { x: 390, y: 271, label: 'Hall' }],
  rooms: [
    { ...rect('201', 440, 54, 530, 200), door: 'M456 200h17' },
    { ...rect('202', 530, 54, 662, 213), door: 'M530 192v16' },
    { ...rect('203', 530, 213, 662, 320), door: 'M530 294v16' },
    { id: 'A204', d: 'M530 320H662V484H536V360H521V342H530Z', x: 596, y: 420, door: 'M521 344v14' },
    { ...rect('205', 450, 367, 536, 484), door: 'M461 367h17' },
    { ...rect('206', 239, 369, 345, 484), door: 'M318 369h17' },
    { ...rect('207', 139, 369, 239, 484), door: 'M219 369h17' },
    { id: 'A208', d: 'M18 380H119V369H139V484H18Z', x: 78, y: 426, door: 'M120 369h15' },
    { id: 'A209', d: 'M18 173H50V181H124V331H18Z', x: 71, y: 260, door: 'M124 315v14' },
    { id: 'A210', d: 'M18 54H143V186H124V181H50V173H18Z', x: 85, y: 114, door: 'M125 186h14' },
    { ...rect('211', 143, 54, 240, 200), door: 'M216 200h17' },
    { ...rect('212', 240, 54, 339, 200), door: 'M312 200h17' },
  ],
}

// La photo « Etage 4.jpg » est annotée « 3ème étage ».
const third: FloorDrawing = {
  outline: 'M18 54H338V20H439V54H662V484H18Z',
  fixtures: 'M18 337H118V383H18Z M150 227H341V333H150Z M150 278H341 M230 227V333 M281 227V278 M312 227V278 M338 403H385V484H338Z',
  details: stairs(28, 343, 72, 6, 6) + stairs(240, 288, 62, 6, 6) + stairs(400, 28, 28, 6, 4),
  landmarks: [{ x: 193, y: 253, label: 'WC' }, { x: 394, y: 270, label: 'Palier' }],
  rooms: [
    { ...rect('301', 445, 54, 539, 201), door: 'M450 201h17' },
    { ...rect('302', 539, 54, 662, 218), door: 'M539 195v16' },
    { ...rect('303', 548, 218, 662, 326), door: 'M548 241v16' },
    { ...rect('304', 548, 326, 662, 484), door: 'M548 350v16' },
    { ...rect('305', 502, 367, 548, 484), door: 'M509 367h15' },
    { ...rect('306', 452, 367, 502, 484), door: 'M459 367h15' },
    { ...rect('307', 284, 367, 338, 484), door: 'M311 367h16' },
    { ...rect('308', 235, 367, 284, 484), door: 'M258 367h16' },
    { ...rect('309', 185, 367, 235, 484), door: 'M209 367h16' },
    { ...rect('310', 135, 367, 185, 484), door: 'M157 367h16' },
    { id: 'A311', d: 'M18 383H118V367H135V484H18Z', x: 78, y: 433, door: 'M119 367h13' },
    { ...rect('312', 18, 280, 118, 337), door: 'M118 315v16' },
    { ...rect('313', 18, 224, 118, 280), door: 'M118 258v16' },
    { id: 'A314', d: 'M18 170H44V183H118V224H18Z', x: 67, y: 204, door: 'M118 203v16' },
    { id: 'A315', d: 'M18 54H139V198H118V183H44V170H18Z', x: 78, y: 117, door: 'M122 198h14' },
    { ...rect('316', 139, 54, 240, 201), door: 'M214 201h17' },
    { ...rect('317', 240, 54, 338, 201), door: 'M307 201h17' },
    { ...rect('318', 452, 226, 548, 322), door: 'M465 226h17' },
  ],
}

export const additionalPlans: Readonly<Record<number, FloorDrawing | undefined>> = { 0: ground, 2: second, 3: third }

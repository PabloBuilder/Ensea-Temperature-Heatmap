// User correction: these rooms were incorrectly classified as personal offices.
// Their detailed use and real-time availability remain unknown.
export const confirmedUsableRooms: ReadonlySet<string> = new Set([
  'D055', 'D057', 'D059', 'D061', 'D063', 'D065', 'D067', 'D069', 'D071',
])

// User-confirmed restrictions from Plans ENSEA.pdf; D041 still has cooling.
export const confirmedRestrictedRooms: ReadonlySet<string> = new Set(['D041', 'D297'])

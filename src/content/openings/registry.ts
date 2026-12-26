import type { TrackDefinition } from '@models/track.types'
export const WHITE_OPENINGS: TrackDefinition[] = [
  {
    id: 'italian-white',
    name: 'Khai cuộc Ý',
    side: 'white',
    eco: 'C50–C59',
    preview: 'e4 e5 Nf3 Nc6 Bc4',
    icon: 'king',
    axis: 1,
    group: 'Khai cuộc',
    load: () => import('./white/italian'),
  },
]
export const BLACK_OPENINGS: TrackDefinition[] = [
  {
    id: 'italian-black',
    name: 'Chống khai cuộc Ý',
    side: 'black',
    eco: 'C50–C59',
    preview: 'e4 e5 Nf3 Nc6 Bc4',
    icon: 'king',
    axis: 1,
    group: 'Khai cuộc',
    load: () => import('./black/anti-italian'),
  },
]
export const openings = [...WHITE_OPENINGS, ...BLACK_OPENINGS]

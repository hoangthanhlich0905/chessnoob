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
  {
    id: 'english-white',
    name: 'Khai cuộc Anh',
    side: 'white',
    eco: 'A10–A39',
    preview: 'c4 e5 Nc3 Nf6 g3',
    icon: 'knight',
    axis: 1,
    group: 'Khai cuộc',
    load: () => import('./white/english'),
  },
]
export const BLACK_OPENINGS: TrackDefinition[] = [
  {
    id: 'modern-black',
    name: 'Phòng thủ Hiện đại',
    side: 'black',
    eco: 'B06 · A40',
    preview: 'e4 g6 d4 Bg7 Nc3 d6',
    icon: 'castle',
    axis: 1,
    group: 'Khai cuộc',
    load: () => import('./black/modern'),
  },
]
export const openings = [...WHITE_OPENINGS, ...BLACK_OPENINGS]

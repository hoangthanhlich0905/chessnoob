import type { OpeningRegistryEntry } from '@models/opening.types';

/**
 * Opening Library Registry — strictly split into 2 independent wings:
 * ♔ WHITE_OPENINGS and ♚ BLACK_OPENINGS, each with separate progress & FSRS queues.
 */
export const WHITE_OPENINGS: OpeningRegistryEntry[] = [
  {
    id: 'italian-white',
    side: 'white',
    name: 'Khai Cuộc Ý (Italian Game)',
    eco: 'C50–C59',
    tagline:
      'Giuoco Pianissimo, Cổ điển d4, Greco, Möller, Fried Liver, Polerio, Traxler, Evans & 10 biến dị',
    unitCount: 9,
    nodeCount: 44,
    status: 'upcoming',
  },
];

export const BLACK_OPENINGS: OpeningRegistryEntry[] = [
  {
    id: 'anti-italian-black',
    side: 'black',
    name: 'Chống Khai Cuộc Ý (Anti-Italian)',
    eco: 'C50–C59',
    tagline:
      'Phòng thủ chuẩn chống Pianissimo, phá bão d4/Greco/Möller, Polerio xóa Fried Liver & trị Evans Gambit',
    unitCount: 6,
    nodeCount: 24,
    status: 'upcoming',
  },
];

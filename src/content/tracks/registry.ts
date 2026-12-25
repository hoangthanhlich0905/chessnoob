import type { TrackRegistryEntry } from '@models/track.types';
import mindsetTrack from './mindset';

/**
 * Central Track Registry — drives Home, Unlock Tree, and Navigation automatically.
 * Semantic IDs only (no fragile HP 1/2/3 numbers) so inserting or reordering tracks
 * never shifts progress or leaves gaps on the UI.
 * Starter mini-track (`mindset`, ~11kB gzip) loads instantaneously offline;
 * all heavy tracks & openings use dynamic `() => import(...)` chunk splitting.
 */
export const TRACK_REGISTRY: TrackRegistryEntry[] = [
  {
    id: 'mindset',
    title: 'Lời Khuyên & Tâm Thế Kỳ Thủ',
    shortTitle: 'Tâm thế',
    subtitle: 'Cách học đúng, soi ván thua trên Lichess/Chess.com, diệt Tilt & phá 8 ngộ nhận',
    stage: 'start-now',
    iconName: 'Compass',
    radarAxis: 'safety',
    unitCount: 4,
    isMiniTrack: true,
    status: 'ready',
    load: async () => ({ default: mindsetTrack }),
  },
  {
    id: 'mental-os',
    title: 'Tư Duy Thực Chiến',
    shortTitle: 'Tư duy',
    subtitle: '3 Nhịp thở, Blunder Check, Đếm quân ăn đổi, Radar C-C-T & Quản trị đồng hồ',
    stage: 'start-now',
    iconName: 'ShieldCheck',
    radarAxis: 'safety',
    unitCount: 7,
    status: 'upcoming',
  },
  {
    id: 'opening-principles',
    title: 'Nguyên Lý Khai Cuộc & Cầu Nối',
    shortTitle: 'Nguyên lý',
    subtitle: '4 Trụ cột, nhập thành, trừng phạt nước dị, tư duy Gambit & bước vào trung cuộc',
    stage: 'start-now',
    iconName: 'BookOpen',
    radarAxis: 'strategy',
    unitCount: 6,
    status: 'upcoming',
  },
  {
    id: 'tactics',
    title: 'Lò Chiến Thuật & Chiếu Bí',
    shortTitle: 'Chiến thuật',
    subtitle: '15 Mẫu chiếu bí, đòn phối hợp, Thế cờ thật (Có đòn hay không?) & Woodpecker',
    stage: 'start-now',
    iconName: 'Zap',
    radarAxis: 'tactics',
    unitCount: 7,
    status: 'upcoming',
  },
  {
    id: 'pawn-structures',
    title: 'Cấu Trúc Tốt Chuyên Sâu',
    shortTitle: 'Cấu trúc tốt',
    subtitle: 'Sức căng, đòn bẩy, IQP, Tốt treo, Carlsbad, Xích tốt, Cấu trúc Ý & Bão tốt',
    stage: 'intermediate',
    iconName: 'Layers',
    radarAxis: 'pawns',
    unitCount: 10,
    status: 'upcoming',
  },
  {
    id: 'calculation',
    title: 'Tính Biến Sâu & Tầm Nhìn',
    shortTitle: 'Tính biến',
    subtitle: '4 Game Tầm nhìn 60s, Nước ứng viên, Move Order & Khóa bàn cờ tính mù 2-5 ply',
    stage: 'intermediate',
    iconName: 'Eye',
    radarAxis: 'calculation',
    unitCount: 6,
    status: 'upcoming',
  },
  {
    id: 'positional',
    title: 'Chiến Lược & Bất Đối Xứng',
    shortTitle: 'Chiến lược',
    subtitle: '7 Bất đối xứng, Động vs Tĩnh, Prophylaxis, Chuyển hóa +3 & Cứu cờ thép -2',
    stage: 'advanced',
    iconName: 'Target',
    radarAxis: 'strategy',
    unitCount: 9,
    status: 'upcoming',
  },
  {
    id: 'endgames',
    title: 'Khoa Học Tàn Cuộc',
    shortTitle: 'Tàn cuộc',
    subtitle: 'Đối Vua, Ô then chốt, Philidor, Lucena, Vancura, Tàn quân nhẹ & Chuyển hóa GM',
    stage: 'advanced',
    iconName: 'Crown',
    radarAxis: 'endgames',
    unitCount: 8,
    status: 'upcoming',
  },
  {
    id: 'master-games',
    title: 'Ván Đấu Kinh Điển GM',
    shortTitle: 'Ván GM',
    subtitle: 'Đoán nước Đại Kiện Tướng: Morphy, Capablanca, Tal, Petrosian, Fischer, Carlsen',
    stage: 'advanced',
    iconName: 'Award',
    radarAxis: 'strategy',
    unitCount: 5,
    status: 'upcoming',
  },
];

/**
 * Total countable lesson nodes per track (used for % completion & unlock evaluation).
 * Updated as each Phase lands full content.
 */
export const TRACK_TOTAL_NODE_COUNTS: Record<string, number> = {
  mindset: 12,
  'mental-os': 21,
  'opening-principles': 18,
  tactics: 21,
  'pawn-structures': 30,
  calculation: 18,
  positional: 27,
  endgames: 24,
  'master-games': 15,
  'opening:italian-white': 44,
  'opening:anti-italian-black': 24,
};

export function getTrackEntry(trackId: string): TrackRegistryEntry | undefined {
  return TRACK_REGISTRY.find((t) => t.id === trackId);
}

import type {
  FocusAreaId,
  PlanPresetId,
  PlanTaskKind,
  TrainingPlan,
} from '@models/plan.types'

export interface PresetGuide {
  id: PlanPresetId
  name: string
  badge?: string
  durationLabel: string
  weeklyHoursLabel: string
  summary: string
  whoFor: string
  whyItWorks: string
  weeklyOutline: string[]
  coachTip: string
  base: Omit<
    TrainingPlan,
    'configured' | 'startedAt' | 'focusStartedAt' | 'busyDays'
  >
}

export const PLAN_PRESETS: PresetGuide[] = [
  {
    id: 'light',
    name: 'Duy trì nhẹ',
    durationLabel: '25–30 phút/ngày',
    weeklyHoursLabel: '~2,5–3 giờ/tuần',
    summary: 'Gọn nhẹ cho người bận rộn, giữ tay cờ đều không tụt trình.',
    whoFor: 'Người ít thời gian nhưng muốn giữ nhịp ổn định cả năm.',
    whyItWorks:
      '3 giờ tập có trọng tâm hiệu quả hơn nhiều so với đánh nhiều ván nhanh không soi lỗi.',
    weeklyOutline: [
      '5 buổi/tuần · nghỉ 2 ngày',
      '3 ván chậm (≥ 10+5) + hậu kiểm ván thua',
      '10 phút chiến thuật + 2 buổi tầm nhìn (30 giây)',
      '2 bài Lộ trình/tuần + ôn FSRS hằng ngày',
    ],
    coachTip:
      'Hoàn thành đều gói nhẹ 3 tháng hiệu quả hơn nhiều so với chọn gói nặng rồi bỏ giữa chừng.',
    base: {
      preset: 'light',
      dailyMinutes: 30,
      daysPerWeek: 5,
      restDays: [2, 6],
      anchorTime: '21:00',
      minTimeControlSec: 600,
      minTimeControlLabel: '10+5',
      weeklySlowGames: 3,
      dailySlowGames: 1,
      weeklyLessons: 2,
      tacticsMinutes: 10,
      visionDaysPerWeek: 2,
      visionLevel: 1,
      includeWoodpecker: false,
      includeEndgame: false,
      includeClassics: false,
      includeDuolingo: false,
      stopLossLimit: 2,
      focusArea: 'safety',
      focusWeeks: 3,
    },
  },
  {
    id: 'standard',
    name: 'Tiêu chuẩn',
    badge: 'Khuyên dùng',
    durationLabel: '45–60 phút/ngày',
    weeklyHoursLabel: '~5–6 giờ/tuần',
    summary:
      'Cân bằng 1/3 Chơi & soi lỗi · 1/3 Chiến thuật · 1/3 Học sâu theo trọng tâm.',
    whoFor: 'Đa số người chơi muốn bứt phá rõ trong 3–6 tháng.',
    whyItWorks:
      '5–6 giờ/tuần cho tốc độ tăng Elo trên mỗi giờ tập cao nhất mà không gây quá tải.',
    weeklyOutline: [
      '6 buổi/tuần · nghỉ 1 ngày cố định',
      '5–6 ván Rapid ≥ 15+10/tuần + hậu kiểm 3 bước',
      '15 phút chiến thuật/buổi + 3 buổi tầm nhìn',
      '3 bài học/tuần + FSRS + cờ tàn & 1 ván kinh điển',
    ],
    coachTip: 'Hôm bận đột xuất chỉ cần bật "Ngày bận (10p)" để giữ nhịp.',
    base: {
      preset: 'standard',
      dailyMinutes: 50,
      daysPerWeek: 6,
      restDays: [6],
      anchorTime: '20:30',
      minTimeControlSec: 900,
      minTimeControlLabel: '15+10',
      weeklySlowGames: 5,
      dailySlowGames: 1,
      weeklyLessons: 3,
      tacticsMinutes: 15,
      visionDaysPerWeek: 3,
      visionLevel: 1,
      includeWoodpecker: true,
      includeEndgame: true,
      includeClassics: true,
      includeDuolingo: false,
      stopLossLimit: 2,
      focusArea: 'safety',
      focusWeeks: 2,
    },
  },
  {
    id: 'accelerated',
    name: 'Tăng tốc',
    durationLabel: '90–120 phút/ngày',
    weeklyHoursLabel: '~9–12 giờ/tuần',
    summary: 'Cường độ cao: tăng ván chậm, chạy chu kỳ Woodpecker và luyện cờ tàn.',
    whoFor: 'Người có 1,5–2 giờ/ngày muốn rút ngắn mạnh đường lên 1800–2000+.',
    whyItWorks:
      'Rèn song song phản xạ đòn (Woodpecker) và tính biến sâu trên ván chậm.',
    weeklyOutline: [
      '6 buổi/tuần · 1 ngày nghỉ bắt buộc',
      '8 ván Rapid ≥ 15+10/tuần (nên có 1 ván 30+0 cuối tuần)',
      '25 phút chiến thuật & Woodpecker/buổi + 5 buổi tầm nhìn',
      '5 bài học/tuần + FSRS + cờ tàn & 2 ván kinh điển',
    ],
    coachTip:
      'Giữ chặt Luật Dừng Lỗ (thua 2 ván liền thì nghỉ đánh) để tránh trượt dài.',
    base: {
      preset: 'accelerated',
      dailyMinutes: 100,
      daysPerWeek: 6,
      restDays: [6],
      anchorTime: '20:00',
      minTimeControlSec: 900,
      minTimeControlLabel: '15+10',
      weeklySlowGames: 8,
      dailySlowGames: 2,
      weeklyLessons: 5,
      tacticsMinutes: 25,
      visionDaysPerWeek: 5,
      visionLevel: 1,
      includeWoodpecker: true,
      includeEndgame: true,
      includeClassics: true,
      includeDuolingo: false,
      stopLossLimit: 2,
      focusArea: 'tactics',
      focusWeeks: 2,
    },
  },
  {
    id: 'bootcamp',
    name: 'Chuyên sâu (Dojo)',
    durationLabel: '2–3 giờ/ngày',
    weeklyHoursLabel: '~14–18 giờ/tuần',
    summary: 'Giáo án nặng kiểu câu lạc bộ: ưu tiên cờ tiêu chuẩn 30+0 và tính sâu.',
    whoFor: 'Người có quỹ thời gian lớn, sẵn sàng tập nghiêm túc mỗi ngày.',
    whyItWorks:
      'Ván dài ≥ 30 phút ép não tính biến thật và phơi bày rõ mọi điểm yếu cần sửa.',
    weeklyOutline: [
      '6 buổi/tuần · 1 ngày nghỉ (không vượt quá 20h/tuần)',
      '4–6 ván dài ≥ 30+0/tuần + tự phân tích trước khi bật máy',
      '40 phút tính biến khó & Woodpecker + tầm nhìn nâng cao',
      '1 bài sâu/ngày + FSRS + sparring cờ tàn + 2–3 ván mẫu',
    ],
    coachTip: 'Nếu tỷ lệ hoàn thành tuần dưới 50%, hãy hạ xuống gói nhẹ hơn.',
    base: {
      preset: 'bootcamp',
      dailyMinutes: 150,
      daysPerWeek: 6,
      restDays: [6],
      anchorTime: '19:30',
      minTimeControlSec: 1800,
      minTimeControlLabel: '30+0',
      weeklySlowGames: 5,
      dailySlowGames: 1,
      weeklyLessons: 6,
      tacticsMinutes: 40,
      visionDaysPerWeek: 6,
      visionLevel: 2,
      includeWoodpecker: true,
      includeEndgame: true,
      includeClassics: true,
      includeDuolingo: false,
      stopLossLimit: 2,
      focusArea: 'calculation',
      focusWeeks: 3,
    },
  },
  {
    id: 'custom',
    name: 'Tự tùy chỉnh (Custom)',
    durationLabel: 'Tự chọn 15–180p',
    weeklyHoursLabel: 'Theo lịch cá nhân',
    summary: 'Tự chỉnh ngày nghỉ, số ván, thời gian ván và từng hạng mục tập.',
    whoFor: 'Người có lịch sinh hoạt đặc thù muốn tự kiểm soát mọi thông số.',
    whyItWorks: 'Khớp đúng lịch thật để duy trì đều đặn lâu dài.',
    weeklyOutline: [
      'Tự chọn ngày nghỉ cố định & giờ học quen thuộc',
      'Tự đặt số ván chậm/tuần & mốc giờ tối thiểu',
      'Tự bật/tắt Tầm nhìn, Woodpecker, Cờ tàn, Ván mẫu',
    ],
    coachTip: 'Giữ ít nhất 1 ngày nghỉ/tuần và dành 1/3 quỹ giờ cho chơi chậm + soi lỗi.',
    base: {
      preset: 'custom',
      dailyMinutes: 45,
      daysPerWeek: 5,
      restDays: [6],
      anchorTime: '20:30',
      minTimeControlSec: 900,
      minTimeControlLabel: '15+10',
      weeklySlowGames: 4,
      dailySlowGames: 1,
      weeklyLessons: 3,
      tacticsMinutes: 15,
      visionDaysPerWeek: 3,
      visionLevel: 1,
      includeWoodpecker: false,
      includeEndgame: true,
      includeClassics: false,
      includeDuolingo: false,
      stopLossLimit: 2,
      focusArea: 'safety',
      focusWeeks: 2,
    },
  },
]

export interface FocusGuide {
  id: FocusAreaId
  name: string
  shortDesc: string
  whyPick: string
  whatToDo: string[]
  trackId: string
  lichessUrl: string
  lichessLabel: string
}

export const FOCUS_AREAS: Record<FocusAreaId, FocusGuide> = {
  safety: {
    id: 'safety',
    name: 'Khóa lỗi biếu quân & Quét an toàn',
    shortDesc: 'Cắt sạch pha treo quân và dính đòn 1–2 nước.',
    whyPick:
      'Phần lớn ván thua đến từ khoảnh khắc đi nhanh mà quên kiểm tra nước chiếu – ăn – dọa của đối thủ.',
    whatToDo: [
      'Trước khi đi quân, dừng 3 giây quét Chiếu – Ăn – Dọa của cả hai bên.',
      'Học tuần tự phần Tư duy thực chiến (CCT).',
      'Tập thêm 2 buổi/tuần chủ đề Quân treo & Phòng thủ trên Lichess.',
    ],
    trackId: 'mental-os',
    lichessUrl: 'https://lichess.org/training/hangingPiece',
    lichessLabel: 'Lichess · Săn quân treo',
  },
  tactics: {
    id: 'tactics',
    name: 'Sắc bén chiến thuật & Phản xạ đòn',
    shortDesc: 'Nhìn nhanh chĩa đôi, ghim, xiên và chiếu bí.',
    whyPick:
      'Hơn 70% ván dưới 2000 Elo định đoạt bởi chiến thuật.',
    whatToDo: [
      'Giải Lichess Puzzle Streak chậm, tính hết biến đáp rồi mới đi.',
      'Chạy 1–2 chu kỳ Woodpecker để tăng tốc nhận diện mẫu.',
      'Học chắc 15 mẫu chiếu bí & đòn phối hợp trong phần Chiến thuật.',
    ],
    trackId: 'tactics',
    lichessUrl: 'https://lichess.org/streak',
    lichessLabel: 'Lichess · Puzzle Streak',
  },
  strategy: {
    id: 'strategy',
    name: 'Cấu trúc tốt & Lập kế hoạch trung cuộc',
    shortDesc: 'Hết bí ý tưởng ở thế cờ yên tĩnh sau khai cuộc.',
    whyPick:
      'Khi đối thủ ít biếu quân hơn, hiểu khung tốt giúp bạn biết đánh vào đâu thay vì đi nước thừa.',
    whatToDo: [
      'Học phần Cấu trúc tốt & Chiến lược thế trận.',
      'Trong ván thật, mỗi khi hết khai cuộc hãy tìm quân đứng xấu nhất của mình để điều động.',
      'Xem 1 ván kinh điển/tuần theo kiểu tự đoán nước.',
    ],
    trackId: 'pawn-structures',
    lichessUrl: 'https://lichess.org/training/middlegame',
    lichessLabel: 'Lichess · Trung cuộc',
  },
  endgame: {
    id: 'endgame',
    name: 'Tàn cuộc thực dụng & Chuyển hóa ưu thế',
    shortDesc: 'Chốt gọn ván thắng và cứu hòa khi kém thế.',
    whyPick:
      'Rất nhiều ván đánh hay 30 nước vẫn mất điểm vì rơi tàn Tốt hoặc tàn Xe.',
    whatToDo: [
      'Học và đấu thử tàn cuộc (Đối vua, Lucena, Philidor) trong phần Cờ tàn.',
      'Tập 2–3 thế tàn cơ bản/tuần trên Lichess Practice.',
      'Khi đang hơn quân: đổi quân (giữ tốt) và chặn phản công trước.',
    ],
    trackId: 'endgames',
    lichessUrl: 'https://lichess.org/practice/checkmates/piece-checkmates-i/BJy6fEDf/dW7KIuoY',
    lichessLabel: 'Lichess · Thực hành cờ tàn',
  },
  openings: {
    id: 'openings',
    name: 'Vá lỗ hổng khai cuộc thực chiến',
    shortDesc: 'Vững 10 nước đầu, tránh sập bẫy sớm.',
    whyPick:
      'Chọn mảng này khi bạn hay lép nặng trước nước 12 — luôn sửa đúng nước đầu tiên rời sách.',
    whatToDo: [
      'Giữ gọn 1 vũ khí Trắng và 2 vũ khí Đen (chống 1.e4 và 1.d4).',
      'Ôn biến trong Kho khai cuộc 10 phút/ngày.',
      'Sau mỗi ván thua sớm, chỉ sửa đúng nước đầu tiên đi lệch sách.',
    ],
    trackId: 'opening-principles',
    lichessUrl: 'https://lichess.org/analysis',
    lichessLabel: 'Lichess · Bàn phân tích',
  },
  calculation: {
    id: 'calculation',
    name: 'Tính biến sâu & Phòng ngừa (Prophylaxis)',
    shortDesc: 'Tính chắc 3–5 nước và chặn ý đồ địch từ xa.',
    whyPick:
      'Kỹ năng then chốt để vượt mốc 1800–2000+: kiểm chứng biến rõ ràng thay vì đi theo cảm giác.',
    whatToDo: [
      'Mỗi buổi giải 3–5 thế khó, tính trọn nhánh trong đầu trước khi chạm quân.',
      'Học phần Tính biến (Nước ứng viên, Thứ tự nước đi, Tính mù).',
      'Chơi tối thiểu 1 ván dài (15+10 hoặc 30+0)/tuần.',
    ],
    trackId: 'calculation',
    lichessUrl: 'https://lichess.org/training/long',
    lichessLabel: 'Lichess · Chiến thuật tính dài',
  },
}

export interface TaskGuideSpec {
  kind: PlanTaskKind
  title: string
  category: 'deep' | 'steady'
  categoryLabel: string
  autoModeLabel: string
  whatIsIt: string
  whyItHelps: string
  steps: string[]
  avoid: string
  howCompleted: string
  resultPrompt?: {
    kind: 'vision' | 'tactics' | 'woodpecker' | 'simple'
    scoreLabel: string
    scorePlaceholder: string
    defaultDuration: number
    defaultUnit: 'sec' | 'min'
  }
}

export const TASK_GUIDES: Record<PlanTaskKind, TaskGuideSpec> = {
  slow_games: {
    kind: 'slow_games',
    title: 'Chơi ván cờ chậm tập trung',
    category: 'deep',
    categoryLabel: 'Luyện sâu',
    autoModeLabel: 'Tự động',
    whatIsIt:
      'Đánh ít nhất 1 ván nghiêm túc (≥ 10+5, 15+10 hoặc 30+0) khi đầu óc tỉnh táo, không xao nhãng.',
    whyItHelps:
      'Ván chậm mới đủ thời gian áp dụng tư duy mới; đánh nhiều Blitz chỉ lặp lại thói quen cũ.',
    steps: [
      'Tắt thông báo, chỉ bấm ván khi đủ thời gian ngồi hết trận.',
      'Chọn đúng mức giờ theo kế hoạch trên Lichess hoặc Chess.com.',
      'Ở nước quan trọng, dừng 15–30 giây kiểm tra Chiếu – Ăn – Dọa của đối thủ.',
      'Đánh xong bấm "Đồng bộ" để tự cập nhật kết quả và đồng hồ.',
    ],
    avoid: 'Thua 2 ván liền thì dừng ngay; tránh đi quá vội để dư hơn nửa đồng hồ lúc thua.',
    howCompleted: 'Tự động cập nhật khi đồng bộ tài khoản (hoặc tự tick nếu đánh ngoài).',
  },
  game_review: {
    kind: 'game_review',
    title: 'Hậu kiểm ván thua (5 phút)',
    category: 'deep',
    categoryLabel: 'Luyện sâu',
    autoModeLabel: 'Tự tick',
    whatIsIt: 'Soi lại nhanh ván chậm vừa thua theo 3 bước để rút đúng 1 bài học.',
    whyItHelps: 'Không xem lại lỗi sai thì ván sau vẫn mắc y hệt.',
    steps: [
      'Mở ván trên Lichess/Chess.com và TẮT máy phân tích trước.',
      'Tự lướt 2–3 phút tìm 2 chỗ lúng túng và tự nghĩ nước khác.',
      'Bật máy soi đúng 1 bước ngoặt lớn nhất (và nước đầu tiên rời sách).',
      'Chọn 1–2 nhãn lỗi + ghi 1 câu bài học rồi lưu.',
    ],
    avoid: 'Xem lướt % độ chính xác của máy rồi đóng ngay — não sẽ không nhớ gì.',
    howCompleted: 'Tự hoàn thành sau khi lưu phiếu Hậu kiểm 3 bước.',
  },
  tactics_calc: {
    kind: 'tactics_calc',
    title: 'Chiến thuật & Tính biến sâu',
    category: 'deep',
    categoryLabel: 'Luyện sâu',
    autoModeLabel: 'Tự tick',
    whatIsIt: 'Giải puzzle không chạy đồng hồ (Lichess Puzzle Streak / Chess.com Puzzles).',
    whyItHelps: 'Rèn khả năng tính hết nhánh đáp trả thay vì đi theo cảm tính.',
    steps: [
      'Mở Lichess Puzzle Streak hoặc Chess.com Puzzles.',
      'Tính trọn biến đáp trả của đối thủ trong đầu rồi mới chạm quân.',
      'Sai câu nào dừng 20 giây xem vì sao bỏ sót rồi mới qua câu mới.',
      'Xong buổi ghi lại chuỗi / số câu đúng và thời gian.',
    ],
    avoid: 'Đi đại nước chiếu đầu tiên xem máy đỡ thế nào rồi mới tính tiếp.',
    howCompleted: 'Tự tick và nhập nhanh kết quả sau khi tập xong.',
    resultPrompt: {
      kind: 'tactics',
      scoreLabel: 'Chuỗi / Số câu đúng',
      scorePlaceholder: 'VD: 16',
      defaultDuration: 15,
      defaultUnit: 'min',
    },
  },
  woodpecker: {
    kind: 'woodpecker',
    title: 'Phản xạ Woodpecker (Gõ kiến)',
    category: 'deep',
    categoryLabel: 'Luyện sâu',
    autoModeLabel: 'Tự tick',
    whatIsIt: 'Giải lặp lại 1 bộ 50–150 thế cố định qua 3–4 chu kỳ, mỗi vòng rút nửa số ngày.',
    whyItHelps: 'Biến đòn từng phải tính 1 phút thành phản xạ nhìn phát thấy ngay.',
    steps: [
      'Chu kỳ 1 giải thật kỹ để hiểu trọn đòn (giữ đúng ≥ 90%).',
      'Xong hết bộ thì nghỉ 1 ngày rồi lặp lại Chu kỳ 2 nhanh gấp đôi.',
      'Mỗi buổi nhập số thế vừa giải để cộng dồn tiến độ chu kỳ.',
    ],
    avoid: 'Chọn bộ quá khó (đúng dưới 50% ở vòng 1) hoặc lặp đi lặp lại 10 bài trong 5 phút.',
    howCompleted: 'Tự tick và nhập số thế giải được phiên này.',
    resultPrompt: {
      kind: 'woodpecker',
      scoreLabel: 'Số thế đã giải phiên này',
      scorePlaceholder: 'VD: 20',
      defaultDuration: 15,
      defaultUnit: 'min',
    },
  },
  defensive_tactics: {
    kind: 'defensive_tactics',
    title: 'Chiến thuật phòng thủ & Chống biếu quân',
    category: 'deep',
    categoryLabel: 'Luyện sâu',
    autoModeLabel: 'Tự tick',
    whatIsIt: 'Giải riêng dạng thế cờ bị đe dọa (Defensive Move & Hanging Piece trên Lichess).',
    whyItHelps: 'Khắc phục thói quen chỉ lo tấn công mà bỏ sót đòn của đối thủ.',
    steps: [
      'Mở chủ đề Phòng thủ hoặc Quân treo trên Lichess.',
      'Chỉ rõ đối thủ ĐANG DỌA gì trước khi tìm nước đi của mình.',
      'Chọn nước duy nhất hóa giải đe dọa mà không mất quân.',
      'Xong buổi ghi nhanh số câu đúng và thời gian.',
    ],
    avoid: 'Vội phản công khi Vua hoặc quân lớn của mình đang treo.',
    howCompleted: 'Tự tick sau khi giải xong trên Lichess.',
    resultPrompt: {
      kind: 'tactics',
      scoreLabel: 'Số câu giải đúng',
      scorePlaceholder: 'VD: 10',
      defaultDuration: 10,
      defaultUnit: 'min',
    },
  },
  vision: {
    kind: 'vision',
    title: 'Luyện tầm nhìn bàn cờ',
    category: 'steady',
    categoryLabel: 'Phản xạ',
    autoModeLabel: 'Tự tick',
    whatIsIt: 'Đọc nhanh tọa độ, màu ô và đường quân không cần nhìn viền bàn (mặc định 30 giây/vòng).',
    whyItHelps: 'Giảm sót đường chéo dài, đọc biến trong đầu nhanh và đỡ tốn sức não.',
    steps: [
      'Mở Lichess Coordinates (30 giây) hoặc Chess.com Vision.',
      'Tập 2–3 vòng, luân phiên cả góc nhìn Trắng và Đen.',
      'Nhập điểm cao nhất và thời gian (giây/phút) để lưu kỷ lục.',
      'Đạt ổn định ≥ 25 tọa độ / 30 giây thì nâng lên Cấp 2–3.',
    ],
    avoid: 'Cày 30 phút liền một lúc — chỉ cần 3–5 phút đều nhiều buổi.',
    howCompleted: 'Tự tick và nhập điểm / thời gian (giây hoặc phút).',
    resultPrompt: {
      kind: 'vision',
      scoreLabel: 'Điểm / số tọa độ',
      scorePlaceholder: 'VD: 26',
      defaultDuration: 30,
      defaultUnit: 'sec',
    },
  },
  chessnoob_lesson: {
    kind: 'chessnoob_lesson',
    title: 'Học 1 bài trong Lộ trình',
    category: 'deep',
    categoryLabel: 'Luyện sâu',
    autoModeLabel: 'Tự động',
    whatIsIt: 'Hoàn thành 1 bài mới trong Lộ trình theo đúng Trọng tâm chu kỳ hiện tại.',
    whyItHelps: 'Bổ sung kiến thức có hệ thống (CCT, cấu trúc tốt, chiến lược, tính biến, tàn cuộc).',
    steps: [
      'Bấm "Mở bài học" bên dưới để vào thẳng bài gợi ý.',
      'Đọc nhanh phần Nguyên tắc & Sai lầm hay gặp rồi vào thực hành.',
      'Làm sai thì xem giải thích rồi đi lại cho hiểu hẳn.',
    ],
    avoid: 'Học nhồi 5–6 bài mới một ngày rồi quên sạch khi vào ván thật.',
    howCompleted: 'Tự động đánh dấu khi bạn học xong 1 bài mới hôm nay.',
  },
  opening_fsrs: {
    kind: 'opening_fsrs',
    title: 'Ôn tập FSRS & Khai cuộc',
    category: 'steady',
    categoryLabel: 'Giữ nhịp',
    autoModeLabel: 'Tự động',
    whatIsIt: 'Xử lý nhanh bài đến hạn trong tab Ôn tập hoặc học 1 nhánh mới trong Kho khai cuộc.',
    whyItHelps: 'Nhắc lại đúng lúc sắp quên để thuộc chắc ý đồ và bẫy khai cuộc chỉ với 5–10 phút/ngày.',
    steps: [
      'Ưu tiên làm gọn bài đến hạn trong Ôn tập trước.',
      'Ở Khai cuộc, xem ý đồ rồi chuyển sang Luyện thuộc từ trí nhớ.',
      'Có biến mới hay gặp trong ván thua thì nhập thêm PGN để ôn.',
    ],
    avoid: 'Dành quá 20% thời gian nhồi biến khai cuộc khi chiến thuật và trung cuộc còn yếu.',
    howCompleted: 'Tự động đánh dấu khi hoàn thành lượt ôn hoặc bài khai cuộc hôm nay.',
  },
  endgame_sparring: {
    kind: 'endgame_sparring',
    title: 'Thực chiến Cờ tàn / Sparring',
    category: 'deep',
    categoryLabel: 'Luyện sâu',
    autoModeLabel: 'Tự tick',
    whatIsIt: 'Tập đánh trực tiếp thế tàn Tốt, tàn Xe (Lucena, Philidor) với máy.',
    whyItHelps: 'Chốt gọn ván thắng và cứu được nửa điểm ở những ván tưởng đã thua.',
    steps: [
      'Mở 1 bài trong Cờ tàn hoặc 1 thế trên Lichess Practice.',
      'Đấu thử trực tiếp cho tới khi thắng/hòa đúng kỹ thuật 2 lần liền.',
      'Quay lại tick hoàn thành.',
    ],
    avoid: 'Chỉ đọc lý thuyết bằng mắt mà không tự cầm quân đi thử.',
    howCompleted: 'Tự tick sau khi tập xong.',
  },
  classic_game: {
    kind: 'classic_game',
    title: 'Đoán nước 1 ván kinh điển',
    category: 'deep',
    categoryLabel: 'Luyện sâu',
    autoModeLabel: 'Tự tick',
    whatIsIt: 'Đi qua 1 ván Đại kiện tướng theo kiểu tự đoán nước ở các bước ngoặt.',
    whyItHelps: 'Xây trực giác lập kế hoạch và cách chuyển mượt từ khai cuộc sang tàn cuộc.',
    steps: [
      'Mở 1 bài trong phần Ván mẫu kinh điển (hoặc sách ván đấu).',
      'Dừng 30–60 giây tự chọn nước trước khi mở lời giải.',
      'Ghi nhớ 1 ý tưởng chiến lược chính để áp dụng tuần này.',
    ],
    avoid: 'Bấm lướt hết ván trong 2 phút mà không tự nghĩ.',
    howCompleted: 'Tự tick sau khi xem xong ván mẫu.',
  },
  duolingo: {
    kind: 'duolingo',
    title: 'Duolingo Chess',
    category: 'steady',
    categoryLabel: 'Giữ nhịp',
    autoModeLabel: 'Tự tick',
    whatIsIt: '1–2 bài ngắn trên ứng dụng Duolingo để giữ thói quen mỗi ngày.',
    whyItHelps: 'Khởi động nhẹ nhàng lúc rảnh, không thay thế ván chậm và bài luyện sâu.',
    steps: [
      'Hoàn thành 1–2 bài trên app Duolingo.',
      'Quay lại tick hoàn thành thủ công.',
    ],
    avoid: 'Chỉ học Duolingo mà bỏ qua ván chậm và hậu kiểm.',
    howCompleted: 'Tự tick thủ công sau khi học xong trên Duolingo.',
    resultPrompt: {
      kind: 'simple',
      scoreLabel: 'Số bài (tùy chọn)',
      scorePlaceholder: 'VD: 2',
      defaultDuration: 10,
      defaultUnit: 'min',
    },
  },
}

export interface ReviewTagSpec {
  tag: string
  shortHint: string
  trackId: string
  unitId: string
  focusArea: FocusAreaId
  lichessUrl: string
  lichessLabel: string
  nextGameRule: string
}

export const REVIEW_ERROR_TAGS: ReviewTagSpec[] = [
  {
    tag: 'Biếu quân',
    shortHint: 'Treo quân, đi vào ô mất quân hoặc đếm nhầm ăn đổi',
    trackId: 'mental-os',
    unitId: 'mental-os-safety',
    focusArea: 'safety',
    lichessUrl: 'https://lichess.org/training/hangingPiece',
    lichessLabel: 'Lichess · Quân treo',
    nextGameRule: 'Dừng 3 giây quét Chiếu – Ăn – Dọa trước khi thả tay.',
  },
  {
    tag: 'Dính đòn chiến thuật',
    shortHint: 'Sót chĩa đôi, ghim, chiếu mở hoặc chiếu bí',
    trackId: 'tactics',
    unitId: 'tactics-basic',
    focusArea: 'tactics',
    lichessUrl: 'https://lichess.org/training/defensiveMove',
    lichessLabel: 'Lichess · Phòng thủ',
    nextGameRule: 'Mỗi nước đối thủ đi, hỏi ngay: "Nước đó vừa đe dọa gì?"',
  },
  {
    tag: 'Rời sách khai cuộc',
    shortHint: 'Đi sai hoặc lép nặng trong 10–12 nước đầu',
    trackId: 'opening-principles',
    unitId: 'opening-principles-pillars',
    focusArea: 'openings',
    lichessUrl: 'https://lichess.org/analysis',
    lichessLabel: 'Lichess · Bàn phân tích',
    nextGameRule: 'Chỉ sửa đúng nước đầu tiên rời sách của ván này.',
  },
  {
    tag: 'Bí kế hoạch',
    shortHint: 'Đi nước thừa hoặc đổi quân bất lợi ở trung cuộc',
    trackId: 'positional',
    unitId: 'positional-reroute',
    focusArea: 'strategy',
    lichessUrl: 'https://lichess.org/training/middlegame',
    lichessLabel: 'Lichess · Trung cuộc',
    nextGameRule: 'Khi bí nước, tìm quân đứng xấu nhất của mình và điều đi chỗ tốt hơn.',
  },
  {
    tag: 'Rơi tàn cuộc',
    shortHint: 'Đánh rơi ván thắng hoặc thua thế tàn hòa được',
    trackId: 'endgames',
    unitId: 'endgames-king',
    focusArea: 'endgame',
    lichessUrl: 'https://lichess.org/training/endgame',
    lichessLabel: 'Lichess · Tàn cuộc',
    nextGameRule: 'Sang tàn cuộc là đưa Vua lên trung tâm ngay.',
  },
  {
    tag: 'Cháy giờ / Đi quá nhanh',
    shortHint: 'Hết giờ sớm hoặc thua khi đồng hồ còn thừa nhiều',
    trackId: 'mental-os',
    unitId: 'mental-os-clock',
    focusArea: 'calculation',
    lichessUrl: 'https://lichess.org/streak',
    lichessLabel: 'Lichess · Tính chắc chắn',
    nextGameRule: 'Đi nhanh ở nước dễ, dành 1–2 phút cho các nước ngoặt.',
  },
  {
    tag: 'Vội / Mất bình tĩnh',
    shortHint: 'Cay cú sau nước sai hoặc thua liên tiếp',
    trackId: 'mindset',
    unitId: 'mindset-tilt',
    focusArea: 'safety',
    lichessUrl: 'https://lichess.org/streak',
    lichessLabel: 'Hạ nhiệt bằng Puzzle',
    nextGameRule: 'Thua 2 ván liền là dừng đánh tính điểm ngay.',
  },
]

export const CONCEPT_GUIDES = {
  elo_counter: {
    title: 'Cách đọc bộ đếm +X Elo',
    body: [
      'So sánh Elo hiện tại với mốc ngày bạn bắt đầu kế hoạch.',
      'Elo từng ngày luôn dao động ±30–50 điểm; khi đổi cách đánh có thể chững hoặc tụt nhẹ 2–5 tuần đầu rồi mới bật lên. Hãy nhìn xu hướng theo tháng.',
    ],
  },
  three_metrics: {
    title: '3 Chỉ số kỷ luật tuần',
    body: [
      '• Ngày đạt kế hoạch: ≥ 80% là tốt; dưới 50% nên giảm xuống gói nhẹ hơn.',
      '• Ván thua đã hậu kiểm: mục tiêu ≥ 75%.',
      '• Buổi luyện sâu: số buổi làm việc cần tập trung thật (ván chậm, hậu kiểm, tính biến, bài học) — mục tiêu ≥ 3 buổi/tuần.',
    ],
  },
  stop_loss: {
    title: 'Luật Dừng Lỗ (Chống Tilt)',
    body: [
      'Thua 2 ván tính điểm liên tiếp dễ kéo theo chuỗi thua dài vì mất bình tĩnh.',
      'Khi cảnh báo bật lên: dừng bấm ván mới hôm nay, soi lại 1 ván thua rồi nghỉ.',
    ],
  },
  clock_audit: {
    title: 'Kiểm tra đồng hồ',
    body: [
      '• Đi quá nhanh: thua ván chậm (≥ 10p) mà còn dư >50% giờ — đang đi vội thiếu kiểm tra an toàn.',
      '• Cháy giờ sớm: tụt dưới 10% giờ trước nước 25 — mất quá nhiều giờ ở đầu ván.',
    ],
  },
  busy_day: {
    title: 'Chế độ Ngày bận (10 phút)',
    body: [
      'Hôm nào bận không đủ sức làm trọn lịch, bật Ngày bận để rút checklist về 2 việc gọn (10–15p) giữ chuỗi không bị đứt.',
    ],
  },
  vision_levels: {
    title: 'Tầm nhìn 3 cấp độ',
    body: [
      '• Cấp 1 (30 giây): <15 mới quen · 15–24 ổn định · 25–34 nhanh · 35+ rất sắc.',
      '• Cấp 2 (sau khi đạt ổn định ≥ 25/30s): màu ô, đường chéo Tượng và đường nhảy Mã.',
      '• Cấp 3: tính biến mù 3–5 nước trong đầu không chạm quân.',
    ],
  },
} as const

export function getExternalLinks(
  kind: PlanTaskKind,
  preferred: 'lichess' | 'chesscom' | 'both',
): { label: string; url: string }[] {
  const showLi = preferred === 'lichess' || preferred === 'both'
  const showCc = preferred === 'chesscom' || preferred === 'both'
  const links: { label: string; url: string }[] = []
  switch (kind) {
    case 'slow_games':
      if (showLi)
        links.push({ label: 'Chơi trên Lichess', url: 'https://lichess.org/' })
      if (showCc)
        links.push({ label: 'Chơi trên Chess.com', url: 'https://www.chess.com/play/online' })
      break
    case 'tactics_calc':
      if (showLi)
        links.push({ label: 'Lichess Puzzle Streak', url: 'https://lichess.org/streak' })
      if (showCc)
        links.push({ label: 'Chess.com Puzzles', url: 'https://www.chess.com/puzzles' })
      break
    case 'woodpecker':
      if (showLi)
        links.push({ label: 'Lichess Themes', url: 'https://lichess.org/training/themes' })
      if (showCc)
        links.push({ label: 'Chess.com Custom Puzzles', url: 'https://www.chess.com/puzzles/learning' })
      break
    case 'defensive_tactics':
      links.push({
        label: 'Lichess · Phòng thủ',
        url: 'https://lichess.org/training/defensiveMove',
      })
      links.push({
        label: 'Lichess · Quân treo',
        url: 'https://lichess.org/training/hangingPiece',
      })
      break
    case 'vision':
      if (showLi)
        links.push({
          label: 'Lichess Coordinates (30s)',
          url: 'https://lichess.org/training/coordinate',
        })
      if (showCc)
        links.push({
          label: 'Chess.com Vision',
          url: 'https://www.chess.com/vision',
        })
      break
    case 'endgame_sparring':
      links.push({
        label: 'Lichess Practice',
        url: 'https://lichess.org/practice',
      })
      break
    case 'duolingo':
      links.push({
        label: 'Mở Duolingo',
        url: 'https://www.duolingo.com/',
      })
      break
    default:
      break
  }
  return links
}

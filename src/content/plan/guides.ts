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
    summary:
      'Gọn nhẹ cho người bận đi làm/đi học: giữ tay cờ sắc, không tụt trình và vẫn tăng Elo đều đặn.',
    whoFor:
      'Người có ít thời gian trong tuần nhưng muốn duy trì thói quen bền vững thay vì nghỉ cả tháng rồi đánh lại.',
    whyItWorks:
      'Dữ liệu huấn luyện cho thấy 3 giờ tập đúng cách (chơi chậm + hậu kiểm + chiến thuật) hiệu quả gấp nhiều lần cày 10 giờ Blitz vô thức.',
    weeklyOutline: [
      '5 buổi học/tuần · 2 ngày nghỉ hoàn toàn để não củng cố trí nhớ',
      '3 ván chậm (≥ 10+5 hoặc 15+10) + xem lại mọi ván thua trong 5 phút',
      '10 phút giải chiến thuật tập trung + 2 buổi luyện tầm nhìn tọa độ (30 giây)',
      '2 bài học Lộ trình ChessNoob/tuần + 5 phút ôn lịch FSRS mỗi ngày',
    ],
    coachTip:
      'Thà hoàn thành 100% gói nhẹ suốt 3 tháng còn hơn chọn gói nặng rồi bỏ dở sau tuần đầu tiên.',
    base: {
      preset: 'light',
      dailyMinutes: 30,
      daysPerWeek: 5,
      restDays: [2, 6], // T4 & CN nghỉ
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
      'Cân bằng chuẩn công thức 1/3 của Đại kiện tướng: Chơi & Hậu kiểm · Chiến thuật & Tính biến · Học sâu 1 trọng tâm.',
    whoFor:
      'Đa số người chơi muốn bứt phá rõ rệt trong 3–6 tháng mà vẫn cân bằng được công việc, học tập hằng ngày.',
    whyItWorks:
      'Mức 5–6 giờ/tuần là "điểm ngọt" có tốc độ tăng Elo trên mỗi giờ bỏ ra cao nhất. Chia 3 phần rõ ràng giúp bạn không sa đà học vẹt khai cuộc và không bị quá tải.',
    weeklyOutline: [
      '6 buổi học/tuần · 1 ngày nghỉ cố định (mặc định Chủ nhật)',
      '5–6 ván Rapid ≥ 15+10/tuần (tự đồng bộ từ Lichess/Chess.com) + Hậu kiểm 3 bước',
      '15 phút chiến thuật mỗi buổi (luân phiên tính biến sâu & phản xạ Woodpecker/phòng thủ)',
      '3 bài ChessNoob/tuần + ôn FSRS hằng ngày + 3 buổi luyện Tầm nhìn + 1 ván mẫu kinh điển',
    ],
    coachTip:
      'Hôm nào bận đột xuất, chỉ cần bấm nút "Ngày bận (10p)" để rút gọn checklist về 2 việc cốt lõi mà không đứt chuỗi.',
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
    summary:
      'Cường độ cao cho người quyết tâm đột phá mốc Elo lớn: tăng ván chậm chất lượng, Woodpecker theo chu kỳ và luyện tàn cuộc đều đặn.',
    whoFor:
      'Người đang có quỹ thời gian rảnh 1,5–2 giờ/ngày và muốn rút ngắn mạnh thời gian chạm ngưỡng 1800–2000+.',
    whyItWorks:
      'Kết hợp đủ cả hai hệ thần kinh cờ vua: nhận diện mẫu nhanh (Woodpecker) và tính biến sâu không chạm quân, kèm tối thiểu 1 ván dài mỗi tuần để rèn sức bền tư duy.',
    weeklyOutline: [
      '6 buổi học/tuần · 1 ngày nghỉ bắt buộc chống kiệt sức',
      '8 ván Rapid 15+10 trở lên/tuần (khuyến khích thêm 1 ván 30+0 cuối tuần)',
      '25 phút chiến thuật mỗi buổi (Tính biến sâu + Woodpecker theo chu kỳ + Phòng thủ)',
      '5 bài ChessNoob/tuần + ôn FSRS hằng ngày + Tàn cuộc & 2 ván kinh điển/tuần + 5 buổi Tầm nhìn',
    ],
    coachTip:
      'Giữ chặt Luật Dừng Lỗ (thua 2 ván liên tiếp là nghỉ đánh ngay) — đánh cường độ cao rất dễ trượt dài nếu bị cay cú.',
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
    summary:
      'Mô phỏng giáo án câu lạc bộ chuyên nghiệp (ChessDojo): ưu tiên ván cờ tiêu chuẩn dài, tự phân tích không máy, tính biến sâu và sparring tàn cuộc.',
    whoFor:
      'Kỳ thủ có thời gian rảnh lớn (sinh viên nghỉ hè, luyện giải đấu) sẵn sàng học nghiêm túc kiểu "đổ mồ hôi não".',
    whyItWorks:
      'Ván đấu 30 phút trở lên buộc bạn phải tính biến thực sự thay vì đi bằng phản xạ, từ đó lộ rõ toàn bộ điểm yếu để sửa tận gốc trong buổi tự phân tích.',
    weeklyOutline: [
      '6 buổi/tuần · 1 ngày nghỉ hoàn toàn (không vượt quá 20 giờ/tuần để tránh tụt phong độ)',
      '4–6 ván dài (≥ 30+0 hoặc 30+20)/tuần + tự phân tích trước khi bật máy',
      '40 phút tính biến khó & Woodpecker mỗi buổi + Tầm nhìn nâng cao hằng ngày',
      '1 bài học sâu/ngày + FSRS + Sparring tàn cuộc + 2–3 ván kinh điển/tuần',
    ],
    coachTip:
      'Nếu cuối tuần thấy tỷ lệ hoàn thành dưới 50%, đừng ép mình — hãy hạ xuống gói Tăng tốc hoặc Tiêu chuẩn để giữ phong độ cao.',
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
    weeklyHoursLabel: 'Linh hoạt theo lịch riêng',
    summary:
      'Tự thiết kế toàn bộ lịch luyện theo nhịp sinh hoạt cá nhân: số ván, thời gian ván, ngày nghỉ, số buổi tầm nhìn, Woodpecker và Duolingo Chess.',
    whoFor:
      'Người đã quen tự sắp xếp lịch tập hoặc có khung thời gian đặc thù (chỉ rảnh cuối tuần, muốn tập trung riêng 1 mảng...).',
    whyItWorks:
      'Kế hoạch tốt nhất là kế hoạch khớp đúng lịch đời thực của bạn — vẫn giữ đủ công cụ đồng bộ Lichess/Chess.com, hậu kiểm và theo dõi tiến bộ.',
    weeklyOutline: [
      'Tự chọn ngày nghỉ cố định trong tuần và khung giờ luyện quen thuộc',
      'Tự đặt mục tiêu số ván chậm/tuần và mốc thời gian tối thiểu (10+5, 15+10, 30+0...)',
      'Tự bật/tắt từng hạng mục: Tầm nhìn, Woodpecker, Tàn cuộc, Ván mẫu, Duolingo Chess',
      'Tự chọn ngưỡng Luật Dừng Lỗ chống cay cú (2 ván, 3 ván hoặc Tắt)',
    ],
    coachTip:
      'Nên luôn giữ tối thiểu 1 ngày nghỉ/tuần và dành ít nhất 1/3 thời gian cho chơi chậm + xem lại ván thua.',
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
    shortDesc: 'Cắt sạch các pha treo quân vô duyên và dính đòn 1–2 nước.',
    whyPick:
      'Hơn 60% ván thua ở mức phong trào đến từ 1 khoảnh khắc đi nhanh mà quên kiểm tra nước chiếu – ăn – dọa của đối thủ.',
    whatToDo: [
      'Trước khi thả tay đi quân trong ván thật, luôn dừng 3 giây hỏi: "Đối thủ có nước chiếu, ăn quân hay đe dọa nào không?"',
      'Ưu tiên hoàn thành học phần Hệ điều hành tư duy (CCT) trên ChessNoob.',
      'Mỗi tuần dành 2 buổi giải Lichess chủ đề Quân treo (Hanging Piece) & Nước phòng thủ (Defensive Move).',
    ],
    trackId: 'mental-os',
    lichessUrl: 'https://lichess.org/training/hangingPiece',
    lichessLabel: 'Lichess · Săn quân treo',
  },
  tactics: {
    id: 'tactics',
    name: 'Sắc bén chiến thuật & Phản xạ đòn',
    shortDesc: 'Nhìn nhanh chĩa đôi, ghim, xiên, chiếu bí và trừng phạt sai lầm.',
    whyPick:
      'Ngay cả ở mức 1800–2000, hơn 70% ván đấu vẫn được định đoạt bằng chiến thuật. Mắt chiến thuật sắc giúp bạn lật ngược thế cờ chỉ trong 1 nước.',
    whatToDo: [
      'Giải Lichess Puzzle Streak chậm rãi, tính hết biến đáp trả rồi mới chạm quân (không đoán bừa).',
      'Luyện 1–2 chu kỳ Woodpecker trên bộ bài quen để đẩy tốc độ nhận diện đòn xuống dưới 15 giây.',
      'Học chắc học phần Chiến thuật trên ChessNoob để nắm đủ 15 mẫu chiếu bí & đòn phối hợp.',
    ],
    trackId: 'tactics',
    lichessUrl: 'https://lichess.org/streak',
    lichessLabel: 'Lichess · Puzzle Streak',
  },
  strategy: {
    id: 'strategy',
    name: 'Cấu trúc tốt & Lập kế hoạch trung cuộc',
    shortDesc: 'Hết cảnh bí ý tưởng ở thế cờ yên tĩnh sau khi ra khỏi khai cuộc.',
    whyPick:
      'Khi đối thủ không còn tự biếu quân nữa, ai hiểu khung tốt và biết đặt quân vào ô mạnh sẽ bóp nghẹt dần đối phương mà không cần đòn phức tạp.',
    whatToDo: [
      'Học tuần tự học phần Cấu trúc tốt & Chiến lược thế trận trong Lộ trình ChessNoob.',
      'Trong ván thật, mỗi khi hết khai cuộc hãy tìm "quân đứng tệ nhất của mình" và lên kế hoạch điều động nó.',
      'Xem 1 ván mẫu kinh điển mỗi tuần và tập đoán nước trước khi mở đáp án.',
    ],
    trackId: 'pawn-structures',
    lichessUrl: 'https://lichess.org/training/middlegame',
    lichessLabel: 'Lichess · Thế trận trung cuộc',
  },
  endgame: {
    id: 'endgame',
    name: 'Tàn cuộc thực dụng & Chuyển hóa ưu thế',
    shortDesc: 'Chốt hạ gọn ván đang thắng và cứu hòa lỳ lợm khi kém thế.',
    whyPick:
      'Rất nhiều kỳ thủ đánh hay suốt 30 nước nhưng đánh rơi điểm ở tàn cuộc Tốt và tàn cuộc Xe. Nắm chắc vài kỹ thuật chuẩn giúp bạn gỡ lại hàng trăm điểm Elo.',
    whatToDo: [
      'Học và đấu thử trực tiếp với Stockfish trong học phần Cờ tàn trên ChessNoob (Đối vua, Lucena, Philidor).',
      'Mỗi tuần thực hành 2–3 thế tàn cuộc kinh điển trên Lichess Practice.',
      'Khi đang hơn quân trong ván thật: ưu tiên đổi quân (không đổi hết tốt) và chặn phản công trước.',
    ],
    trackId: 'endgames',
    lichessUrl: 'https://lichess.org/practice/checkmates/piece-checkmates-i/BJy6fEDf/dW7KIuoY',
    lichessLabel: 'Lichess · Luyện thực hành cờ tàn',
  },
  openings: {
    id: 'openings',
    name: 'Vá lỗ hổng khai cuộc thực chiến',
    shortDesc: 'Ra quân vững vàng 10 nước đầu, tránh sập bẫy sớm cho cả hai bên.',
    whyPick:
      'Chỉ nên chọn trọng tâm này nếu Sổ Lỗi cho thấy bạn hay bị lép nặng ngay trong 12 nước đầu — và luôn tuân thủ luật "sửa đúng nước đầu tiên rời sách".',
    whatToDo: [
      'Giữ gọn 1 vũ khí bên Trắng và 2 vũ khí bên Đen (chống 1.e4 và 1.d4), không học lan man 5–6 khai cuộc cùng lúc.',
      'Dùng Kho khai cuộc trực quan + FSRS trên ChessNoob mỗi ngày 10 phút để biến khai cuộc thành phản xạ.',
      'Sau mỗi ván thua sớm, kiểm tra đúng nước đầu tiên bạn đi lệch sách rồi nạp biến đó vào ghi chú/PGN.',
    ],
    trackId: 'opening-principles',
    lichessUrl: 'https://lichess.org/analysis',
    lichessLabel: 'Lichess · Bàn phân tích khai cuộc',
  },
  calculation: {
    id: 'calculation',
    name: 'Tính biến sâu & Phòng ngừa (Prophylaxis)',
    shortDesc: 'Tính chính xác 3–5 nước trong đầu và chặn kế hoạch địch từ xa.',
    whyPick:
      'Đây là chìa khóa mở cánh cửa vượt 1800–2000+: thay vì đi theo cảm giác, bạn kiểm chứng trọn vẹn biến cưỡng bức và nhìn thấy nước xen giữa.',
    whatToDo: [
      'Mỗi buổi chọn 3–5 thế cờ khó, dành 5–10 phút/thế để tính trọn nhánh trong đầu trước khi chạm quân.',
      'Học học phần Tính biến (Nước ứng viên, Thứ tự nước đi, Tính mù) trên ChessNoob.',
      'Chơi tối thiểu 1 ván dài (15+10 hoặc 30+0) để ép não rèn sức bền tính toán thật.',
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
    categoryLabel: 'Bài luyện sâu',
    autoModeLabel: 'Tự động từ Lichess / Chess.com',
    whatIsIt:
      'Đánh ít nhất 1 ván cờ nghiêm túc có đủ thời gian suy nghĩ (từ 10+5, 15+10 hoặc 30+0 trở lên) trong không gian yên tĩnh, không vừa làm việc khác vừa bấm cờ.',
    whyItHelps:
      'Chỉ ở ván chậm não bạn mới có thời gian áp dụng tư duy mới (quét an toàn, lập kế hoạch, tính biến). Đánh 20 ván Blitz nhanh chỉ lặp lại thói quen cũ chứ không tạo kỹ năng mới.',
    steps: [
      'Đặt điện thoại ở chế độ im lặng, chỉ bấm ván khi đầu óc tỉnh táo.',
      'Chọn đúng mức thời gian theo kế hoạch (khuyên dùng Rapid 15+10 hoặc Classical 30+0) trên Lichess / Chess.com.',
      'Trước mỗi nước đi quan trọng, dừng ít nhất 15–30 giây kiểm tra nước chiếu – ăn – dọa của đối thủ.',
      'Đánh xong bấm "Đồng bộ ngay" ở đầu Sổ Kế hoạch — hệ thống sẽ tự đọc kết quả, đồng hồ và đánh dấu hoàn thành.',
    ],
    avoid:
      'Không "gỡ gạc" khi vừa thua 2 ván liên tiếp (kích hoạt Luật Dừng Lỗ) và không đánh Rapid kiểu vội vã để dư hơn nửa đồng hồ lúc thua.',
    howCompleted:
      'Tự động hoàn thành khi đồng bộ lịch sử Lichess / Chess.com thấy bạn đã chơi đủ số ván đạt chuẩn thời gian hôm nay (hoặc bạn có thể tự tick nếu chơi ngoại tuyến / trên bàn thật).',
  },
  game_review: {
    kind: 'game_review',
    title: 'Hậu kiểm ván thua trong 5 phút',
    category: 'deep',
    categoryLabel: 'Bài luyện sâu',
    autoModeLabel: 'Tự tick qua Hậu kiểm 3 bước',
    whatIsIt:
      'Quy trình xem lại ngắn gọn 3 bước cho ván chậm bạn vừa thua (hoặc ván căng thẳng nhất trong ngày) để tìm đúng 1 bài học bỏ túi.',
    whyItHelps:
      'Chơi cờ là làm bài kiểm tra, còn hậu kiểm mới là lúc bạn thực sự lên trình. Nếu không soi lại ván thua, bạn sẽ lặp lại y hệt sai lầm đó thêm 50 lần nữa.',
    steps: [
      'Mở ván vừa thua trên Lichess/Chess.com và TẮT MÁY PHÂN TÍCH trước.',
      'Tự lướt lại trong 2–3 phút, đánh dấu 2 khoảnh khắc bạn thấy lúng túng và tự nghĩ 1 nước đi khác.',
      'Mới bật Engine kiểm tra: bỏ qua mấy sai số nhỏ 0.3–0.5, chỉ tìm ĐÚNG 1 bước ngoặt lớn nhất (và nước đầu tiên rời sách khai cuộc).',
      'Quay lại ChessNoob chọn 1–2 nguyên nhân lỗi + viết 1 câu bài học ngắn → lưu lại để hệ thống gợi ý đúng bài tập vá lỗi.',
    ],
    avoid:
      'Tránh bấm xem vội điểm % chính xác của máy rồi đóng ngay — làm vậy não không hề nhớ gì ở ván sau.',
    howCompleted:
      'Hoàn thành ngay khi bạn lưu xong 1 phiếu Hậu kiểm 3 bước trong Sổ Kế hoạch (hoặc tự tick nếu đã phân tích kỹ trên sổ tay riêng).',
  },
  tactics_calc: {
    kind: 'tactics_calc',
    title: 'Luyện chiến thuật & Tính biến sâu',
    category: 'deep',
    categoryLabel: 'Bài luyện sâu',
    autoModeLabel: 'Tự tick + ghi kết quả',
    whatIsIt:
      'Giải bài tập chiến thuật có chiều sâu (ưu tiên Lichess Puzzle Streak hoặc Chess.com Puzzles không chạy đua đồng hồ) nhằm rèn khả năng tính hết biến trong đầu.',
    whyItHelps:
      'Hơn 70% ván cờ dưới 2000 Elo định đoạt bởi chiến thuật. Giải ít câu nhưng tính chắc chắn (độ khó vừa sức ~60–80% đúng) hiệu quả hơn hẳn bấm đoán mò 50 câu.',
    steps: [
      'Mở Lichess Puzzle Streak (miễn phí, độ khó tăng dần) hoặc Chess.com Puzzles.',
      'Luật vàng: KHÔNG chạm quân khi chưa tính hết mọi nước chiếu, ăn và phản công của đối thủ.',
      'Nếu giải sai một câu, dừng lại 20 giây xem kỹ vì sao mình bỏ sót (quên nước lùi? quên quân ghim? quên nước xen giữa?).',
      'Hết giờ mục tiêu, quay lại tick hoàn thành và ghi nhanh chuỗi/số câu đúng + số phút đã luyện.',
    ],
    avoid:
      'Tránh bấm thử "đi đại nước chiếu xem máy trả lời sao" — đó là thói quen giết chết khả năng tính biến trong ván thật.',
    howCompleted:
      'Mục này luyện trên Lichess/Chess.com nên bạn tự tick sau khi làm xong và ghi nhanh số câu / chuỗi đạt được.',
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
    title: 'Luyện phản xạ Woodpecker (Gõ kiến)',
    category: 'deep',
    categoryLabel: 'Bài luyện sâu',
    autoModeLabel: 'Tự tick + cập nhật chu kỳ',
    whatIsIt:
      'Giải lặp lại MỘT bộ chiến thuật cố định (50–150 thế chất lượng trên Lichess Themes / ChessTempo / sách bài tập) qua nhiều chu kỳ, mỗi chu kỳ rút ngắn một nửa số ngày nhưng giữ đúng ≥ 90%.',
    whyItHelps:
      'Nghiên cứu thực chứng cho thấy việc lặp lại cùng một bộ đòn chuẩn giúp tăng tốc độ nhận diện mẫu gấp 2–2,7 lần — biến thế cờ từng phải tính 1 phút thành nhìn phát thấy ngay.',
    steps: [
      'Chu kỳ 1 (chậm và chắc): Giải cẩn thận từng thế trong bộ đã chọn, đặt mục tiêu hiểu trọn vẹn ý tưởng.',
      'Khi xong hết 1 vòng, nghỉ 1 ngày rồi bước sang Chu kỳ 2 với mục tiêu hoàn thành trong nửa thời gian.',
      'Duy trì độ chính xác ≥ 90% — nếu thấy sai liên tiếp thì hãm tốc độ lại ngay.',
      'Mỗi buổi giải xong, quay lại tick và nhập số bài vừa giải để ChessNoob tự theo dõi tiến độ chu kỳ.',
    ],
    avoid:
      'Không dùng bộ quá khó khiến chu kỳ 1 đúng dưới 50%, và không cố lặp lại cùng 10 bài liên tục trong vài phút kiểu học vẹt.',
    howCompleted:
      'Tự tick sau khi hoàn thành phiên Woodpecker và nhập số thế vừa giải hôm nay để cộng dồn vào tiến độ chu kỳ.',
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
    categoryLabel: 'Bài luyện sâu',
    autoModeLabel: 'Tự tick + ghi kết quả',
    whatIsIt:
      'Luyện riêng dạng thế cờ bạn đang bị đe dọa (Lichess chủ đề Defensive Move & Hanging Piece) để tập tìm nước cứu nguy duy nhất thay vì chỉ quen tấn công.',
    whyItHelps:
      'Puzzle thông thường luôn cho bạn ở thế thắng, nên vào ván thật rất nhiều người không quen nhận diện đe dọa của đối phương và biếu quân lãng xẹt.',
    steps: [
      'Bấm nút mở thẳng Lichess chủ đề Phòng thủ (Defensive Move) hoặc Quân treo (Hanging Piece).',
      'Trước khi tìm nước đi của mình, hãy chỉ rõ đối thủ ĐANG DỌA gì nếu đến lượt họ.',
      'Tìm nước duy nhất hóa giải mối đe dọa mà vẫn giữ quân an toàn.',
      'Quay lại tick hoàn thành và ghi nhanh số câu đúng + thời gian.',
    ],
    avoid:
      'Không hấp tấp phản công khi Vua hoặc quân lớn của mình đang bị chiếu/treo trước mặt.',
    howCompleted:
      'Tự tick thủ công sau khi giải xong phiên trên Lichess và ghi nhanh kết quả.',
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
    categoryLabel: 'Giữ nhịp & phản xạ',
    autoModeLabel: 'Tự tick + ghi điểm / thời gian',
    whatIsIt:
      'Rèn mắt đọc tọa độ, màu ô và đường đi quân cực nhanh không cần liếc viền bàn cờ (Cấp 1 trên Lichess Coordinates / Chess.com Vision; Cấp 2 hình học bàn cờ; Cấp 3 tính biến mù).',
    whyItHelps:
      'Khi não nhận diện ô c6, f7, đường chéo a1–h8 trong dưới 1 giây, bạn giải phóng toàn bộ sự tập trung để tính sâu hơn và không bỏ sót đòn chéo từ góc bàn.',
    steps: [
      'Bấm nút mở thẳng Lichess Coordinates (30 giây/vòng) hoặc Chess.com Vision.',
      'Chơi 2–3 vòng liên tiếp (nên bật luân phiên cả góc nhìn Trắng và Đen để không bị mù khi cầm Đen).',
      'Ghi lại điểm cao nhất trong buổi (VD: 28 tọa độ trong 30 giây) vào hộp kết quả ngay khi tick.',
      'Khi bạn đạt ổn định ≥ 25 tọa độ / 30 giây ở nhiều buổi, hệ thống sẽ gợi ý nâng lên Cấp 2–3 để không tốn thời gian cày mãi tọa độ cơ bản.',
    ],
    avoid:
      'Không cần cày 30 phút tọa độ một lúc — chỉ 3–5 phút mỗi buổi nhưng đều đặn nhiều ngày mới tạo phản xạ bền.',
    howCompleted:
      'Tự tick sau khi luyện xong bên Lichess / Chess.com, sau đó nhập số điểm đạt được và thời gian (giây hoặc phút) để lưu kỷ lục cá nhân & vẽ biểu đồ.',
    resultPrompt: {
      kind: 'vision',
      scoreLabel: 'Kết quả đạt được (tọa độ / điểm)',
      scorePlaceholder: 'VD: 26',
      defaultDuration: 30,
      defaultUnit: 'sec',
    },
  },
  chessnoob_lesson: {
    kind: 'chessnoob_lesson',
    title: 'Học 1 bài tư duy trên ChessNoob',
    category: 'deep',
    categoryLabel: 'Bài luyện sâu',
    autoModeLabel: 'Tự động khi học xong bài',
    whatIsIt:
      'Hoàn thành 1 bài học có hệ thống trong Lộ trình ChessNoob — ưu tiên đúng học phần gắn với Trọng tâm chu kỳ hiện tại của bạn.',
    whyItHelps:
      'Học theo đúng giáo trình giúp bạn lấp kín lỗ hổng kiến thức (CCT, cấu trúc tốt, chiến lược, tính biến, tàn cuộc) thay vì xem video rời rạc rồi quên.',
    steps: [
      'Bấm nút "Mở bài gợi ý" để vào thẳng bài tiếp theo phù hợp nhất với Trọng tâm hiện tại.',
      'Đọc kỹ khung Nguyên tắc – Sai lầm hay gặp – Mẹo nhớ trước khi vào bài tập.',
      'Tự suy nghĩ kỹ ở mỗi thế cờ thực hành; nếu làm sai, đọc giải thích rồi thử lại ngay cho hiểu bản chất.',
      'Học xong bài, mục này trong Sổ Kế hoạch sẽ TỰ ĐỘNG chuyển xanh.',
    ],
    avoid:
      'Đừng học nhồi 6–7 bài mới trong một ngày — mỗi tuần 2–5 bài nhưng áp dụng được vào ván thật mới tạo ra Elo.',
    howCompleted:
      'Tự động đánh dấu hoàn thành ngay khi bạn học xong ít nhất 1 bài mới trong ChessNoob hôm nay.',
  },
  opening_fsrs: {
    kind: 'opening_fsrs',
    title: 'Ôn tập ngắt quãng (FSRS) & Khai cuộc',
    category: 'steady',
    categoryLabel: 'Giữ nhịp nhẹ',
    autoModeLabel: 'Tự động khi ôn trong ChessNoob',
    whatIsIt:
      'Dành 5–10 phút giải quyết hàng đợi Ôn tập FSRS hoặc học 1 nhánh mới trong Kho khai cuộc trực quan (có mũi tên & ô ảnh hưởng).',
    whyItHelps:
      'Thuật toán FSRS nhắc lại đúng lúc não sắp quên, giúp bạn thuộc chắc bẫy khai cuộc và nguyên lý cờ chỉ với 5 phút/ngày thay vì học đi học lại từ đầu.',
    steps: [
      'Nếu mục Ôn tập đang có bài đến hạn, bấm mở thẳng tab Ôn tập để xử lý gọn trước.',
      'Ở chế độ Khai cuộc, xem kỹ 4 màu mũi tên/ô nổi bật ở "Học từng nước" rồi chuyển sang "Luyện thuộc" để tự đánh lại từ trí nhớ.',
      'Nếu vừa thua một biến khai cuộc mới trên Lichess/Chess.com, bạn có thể nhập nhanh PGN vào Kho khai cuộc để FSRS nhắc ôn.',
    ],
    avoid:
      'Tránh dành quá 15–20% tổng quỹ thời gian cho việc nhồi nhét biến khai cuộc sâu khi trung cuộc và chiến thuật còn hổng.',
    howCompleted:
      'Tự động hoàn thành khi bạn ôn xong bài trong tab Ôn tập (hoặc hoàn thành 1 bài khai cuộc trong ngày).',
  },
  endgame_sparring: {
    kind: 'endgame_sparring',
    title: 'Luyện tàn cuộc & Đấu tập chuyển hóa',
    category: 'deep',
    categoryLabel: 'Bài luyện sâu',
    autoModeLabel: 'Tự động hoặc tự tick',
    whatIsIt:
      'Học và thực chiến các thế tàn cuộc bắt buộc (Vua + Tốt, đối vua, tàn Xe Lucena/Philidor, chuyển hóa ưu thế) bằng sparring với Stockfish trong ChessNoob hoặc Lichess Practice.',
    whyItHelps:
      '60% ván đấu cân sức được quyết định ở cờ tàn. Biết kỹ thuật tàn cuộc giúp bạn tự tin đổi quân về tàn thắng và cứu được nửa điểm ở những ván tưởng đã thua.',
    steps: [
      'Mở bài tiếp theo trong học phần Cờ tàn trên ChessNoob (hoặc 1 thế trên Lichess Practice).',
      'Nắm quy tắc cốt lõi rồi bấm đấu tập trực tiếp từ thế cờ đó cho đến khi thắng/hòa đúng kỹ thuật 2 lần liên tiếp.',
      'Nếu đấu ngoài app trên Lichess Practice, quay lại tick hoàn thành thủ công.',
    ],
    avoid:
      'Đừng chỉ đọc lý thuyết tàn cuộc bằng mắt — phải tự cầm quân đi thử với máy mới phát hiện chỗ mình đi sai thứ tự.',
    howCompleted:
      'Tự động tick khi bạn hoàn thành 1 bài thuộc học phần Cờ tàn hôm nay, hoặc tự tick thủ công sau khi luyện trên Lichess Practice.',
  },
  classic_game: {
    kind: 'classic_game',
    title: 'Nghiên cứu 1 ván mẫu kinh điển',
    category: 'deep',
    categoryLabel: 'Bài luyện sâu',
    autoModeLabel: 'Tự động hoặc tự tick',
    whatIsIt:
      'Đi qua 1 ván cờ mẫu của Đại kiện tướng (Morphy, Capablanca, Rubinstein, Petrosian, Carlsen...) theo kiểu Tự đoán nước đi trước khi mở lời giải.',
    whyItHelps:
      'Ván mẫu giúp bạn kết nối toàn bộ khai cuộc – chiến thuật – thế trận – tàn cuộc thành một dòng chảy liền mạch và xây trực giác lập kế hoạch tự nhiên.',
    steps: [
      'Mở một ván trong học phần Ván mẫu kinh điển trên ChessNoob (hoặc sách ván đấu chú giải của bạn).',
      'Ở mỗi nước ngoặt, dừng lại 30–60 giây tự chọn nước mình sẽ đi rồi mới xem nước của Đại kiện tướng.',
      'Ghi nhớ 1 ý tưởng chiến lược lớn của ván đấu để thử áp dụng vào ván Rapid tuần này.',
    ],
    avoid:
      'Đừng bấm lướt nhanh 40 nước trong 2 phút như xem phim — không tự đoán nước thì não sẽ không hấp thu được cách nghĩ.',
    howCompleted:
      'Tự động tick khi bạn hoàn thành 1 bài trong học phần Ván mẫu hôm nay, hoặc tự tick nếu bạn tự nghiên cứu ván kinh điển ngoài app.',
  },
  duolingo: {
    kind: 'duolingo',
    title: 'Duolingo Chess (Giữ nhịp nhẹ)',
    category: 'steady',
    categoryLabel: 'Giữ nhịp nhẹ',
    autoModeLabel: 'Tự tick thủ công',
    whatIsIt:
      'Hoàn thành 1–2 bài ngắn vui vẻ (5–10 phút) trên ứng dụng Duolingo Chess để giữ thói quen chạm vào cờ mỗi ngày một cách nhẹ nhàng.',
    whyItHelps:
      'Giúp duy trì phản xạ cơ bản và cảm hứng học cờ vào những lúc rảnh rỗi (trên xe, giờ nghỉ trưa) mà không gây áp lực não bộ.',
    steps: [
      'Mở ứng dụng Duolingo trên điện thoại và hoàn thành 1–2 bài học cờ vua trong ngày.',
      'Xem đây là bài khởi động vui hoặc bài giữ chuỗi ngày bận — không thay thế cho ván chậm & hậu kiểm.',
      'Học xong quay lại đây tick hoàn thành thủ công (có thể ghi nhanh số bài hoặc số phút).',
    ],
    avoid:
      'Không chỉ làm Duolingo rồi nghĩ mình đã luyện đủ — muốn bứt phá lên 2000+ vẫn cần các bài luyện sâu (ván chậm, hậu kiểm, chiến thuật khó).',
    howCompleted:
      'Duolingo không chia sẻ dữ liệu ra ngoài, nên bạn tự tick thủ công ngay sau khi học xong trên ứng dụng Duolingo.',
    resultPrompt: {
      kind: 'simple',
      scoreLabel: 'Số bài đã làm (tùy chọn)',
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
    shortHint: 'Bỏ quên quân treo, đi vào ô mất quân hoặc đếm nhầm ăn đổi',
    trackId: 'mental-os',
    unitId: 'mental-os-safety',
    focusArea: 'safety',
    lichessUrl: 'https://lichess.org/training/hangingPiece',
    lichessLabel: 'Lichess · Quân treo',
    nextGameRule: 'Dừng 3 giây quét Chiếu – Ăn – Dọa trước khi thả tay.',
  },
  {
    tag: 'Dính đòn chiến thuật',
    shortHint: 'Bỏ sót chĩa đôi, ghim, chiếu mở hoặc đòn chiếu bí của đối thủ',
    trackId: 'tactics',
    unitId: 'tactics-basic',
    focusArea: 'tactics',
    lichessUrl: 'https://lichess.org/training/defensiveMove',
    lichessLabel: 'Lichess · Phòng thủ chiến thuật',
    nextGameRule: 'Mỗi nước đối thủ vừa đi, hỏi ngay: "Nước đó vừa mở thêm đường tấn công nào?"',
  },
  {
    tag: 'Rời sách khai cuộc',
    shortHint: 'Đi sai hoặc lép nặng ngay trong 10–12 nước đầu tiên',
    trackId: 'opening-principles',
    unitId: 'opening-principles-pillars',
    focusArea: 'openings',
    lichessUrl: 'https://lichess.org/analysis',
    lichessLabel: 'Lichess · Soi nước rời sách',
    nextGameRule: 'Chỉ sửa ĐÚNG nước đầu tiên rời sách của ván này và nhớ ý đồ của nó.',
  },
  {
    tag: 'Bí kế hoạch',
    shortHint: 'Không biết làm gì ở trung cuộc, đi nước thừa hoặc đổi quân bất lợi',
    trackId: 'positional',
    unitId: 'positional-reroute',
    focusArea: 'strategy',
    lichessUrl: 'https://lichess.org/training/middlegame',
    lichessLabel: 'Lichess · Trung cuộc',
    nextGameRule: 'Khi bí nước, tìm quân đứng xấu nhất của mình và đưa nó tới ô tích cực hơn.',
  },
  {
    tag: 'Rơi tàn cuộc',
    shortHint: 'Đánh rơi ván đang thắng hoặc thua ván tàn lẽ ra thủ hòa được',
    trackId: 'endgames',
    unitId: 'endgames-king',
    focusArea: 'endgame',
    lichessUrl: 'https://lichess.org/training/endgame',
    lichessLabel: 'Lichess · Chiến thuật tàn cuộc',
    nextGameRule: 'Sang tàn cuộc là kích hoạt Vua lên trung tâm ngay và đẩy tốt thông.',
  },
  {
    tag: 'Cháy giờ / Đi quá nhanh',
    shortHint: 'Hết giờ sớm phải đi bừa, hoặc đi quá nhanh khi đồng hồ còn thừa nhiều',
    trackId: 'mental-os',
    unitId: 'mental-os-clock',
    focusArea: 'calculation',
    lichessUrl: 'https://lichess.org/streak',
    lichessLabel: 'Lichess · Tập tính chắc chắn',
    nextGameRule: 'Đi nhanh ở nước dễ/bắt buộc và dành 1–2 phút cho các nước ngoặt quyết định.',
  },
  {
    tag: 'Vội / Mất bình tĩnh',
    shortHint: 'Cay cú sau nước sai hoặc thua liên tiếp nên bấm đi theo cảm xúc',
    trackId: 'mindset',
    unitId: 'mindset-tilt',
    focusArea: 'safety',
    lichessUrl: 'https://lichess.org/streak',
    lichessLabel: 'Hạ nhiệt bằng Puzzle nhẹ',
    nextGameRule: 'Thua 2 ván liền là đóng ván tính điểm ngay — bảo vệ Elo luôn thắng mọi cơn nóng.',
  },
]

export const CONCEPT_GUIDES = {
  elo_counter: {
    title: 'Cách đọc Bộ đếm +X Elo cho đúng',
    body: [
      'Bộ đếm so sánh Elo hiện tại của bạn với Mốc Khởi Điểm được ghi lại khi bạn bắt đầu thiết lập kế hoạch trên ChessNoob.',
      'Lưu ý quan trọng từ các Đại kiện tướng: Elo từng ngày luôn dao động tự nhiên ±30–50 điểm. Đặc biệt khi bạn bắt đầu đổi thói quen (tính kỹ hơn, bỏ đánh theo cảm tính), Elo có thể chững hoặc tụt nhẹ 2–5 tuần đầu rồi mới bật tăng mạnh.',
      'Hãy đánh giá sự tiến bộ theo xu hướng từng tháng (hoặc cụm 30–50 ván), đồng thời bám sát 3 chỉ số kỷ luật hằng tuần ngay bên dưới.',
    ],
  },
  three_metrics: {
    title: '3 Chỉ số kỷ luật quyết định việc tăng Elo',
    body: [
      '1. Ngày đạt chuẩn (%): Tỷ lệ số buổi trong tuần bạn hoàn thành kế hoạch (trừ ngày nghỉ). Đạt ≥ 80% là rất tốt; nếu dưới 50%, hãy mạnh dạn giảm xuống gói nhẹ hơn cho bền.',
      '2. Ván thua đã hậu kiểm (%): Mục tiêu ≥ 75%. Chơi ván chậm mà không xem lại lỗi giống như thi thử liên tục mà không bao giờ chấm bài.',
      '3. Buổi luyện sâu ("đổ mồ hôi não"): Số buổi bạn làm ít nhất 1 việc đòi hỏi tập trung thật (chơi chậm, hậu kiểm, tính biến khó, học bài mới, sparring tàn cuộc). Chuẩn HLV là tối thiểu 3 buổi/tuần.',
    ],
  },
  stop_loss: {
    title: 'Quy tắc Dừng Lỗ chống mất bình tĩnh (Tilt)',
    body: [
      'Khi thua 2 ván tính điểm liên tiếp trong cùng một ngày, não bộ tiết hormone căng thẳng khiến bạn dễ đi vội, đánh liều và lao vào chuỗi thua 5–8 ván (mất 60–100 Elo chỉ trong một tối).',
      'Khi cảnh báo này bật lên: hãy dừng bấm ván mới hôm nay, mở 1 ván vừa thua để hậu kiểm 5 phút rồi chuyển sang học bài nhẹ hoặc nghỉ ngơi.',
    ],
  },
  clock_audit: {
    title: 'Kiểm tra Đồng hồ tự động từ lịch sử ván đấu',
    body: [
      'ChessNoob đọc trực tiếp dữ liệu đồng hồ từng nước từ Lichess và Chess.com để bắt 2 căn bệnh phổ biến nhất làm kẹt Elo:',
      '• Đi quá nhanh: Thua ván chậm (≥ 10 phút) mà đồng hồ vẫn còn dư hơn 50% giờ — dấu hiệu bạn đang đánh Rapid bằng phản xạ Blitz và bỏ qua bước kiểm tra an toàn.',
      '• Cháy giờ sớm: Tụt xuống dưới 10% thời gian trước nước 25 — dấu hiệu bạn đang mất quá nhiều phút cho các nước mở đầu hoặc do dự giữa 2 nước tương đương.',
    ],
  },
  busy_day: {
    title: 'Chế độ "Ngày bận (10 phút)" là gì?',
    body: [
      'Hôm nào bạn tăng ca, thi cử hay mệt mỏi không đủ sức làm trọn lịch 45–60 phút, hãy bật nút "Ngày bận".',
      'Hệ thống tự rút gọn checklist hôm nay về đúng 2 việc nhẹ nhất (10–15 phút) để bạn giữ trọn chuỗi thói quen mà không bị áp lực hay bỏ dở giữa chừng.',
    ],
  },
  vision_levels: {
    title: 'Lộ trình Tầm nhìn 3 cấp độ',
    body: [
      '• Cấp 1 — Phản xạ tọa độ (Lichess Coordinates / Chess.com Vision · 30 giây): Mốc tham chiếu HLV: dưới 15 (mới quen) · 15–24 (ổn định) · 25–34 (nhanh) · 35+ (phản xạ rất sắc).',
      '• Cấp 2 — Hình học bàn cờ (khi đã đạt ổn định ≥ 25/30s): Đọc màu ô (a1 đen), đường chéo Tượng và đường nhảy Mã ngay trong đầu.',
      '• Cấp 3 — Tái hiện & Tính biến mù: Đọc chuỗi 3–5 nước trong đầu không chạm quân (kết hợp bài Tính mù trong học phần Tính biến).',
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
        links.push({ label: 'Chơi Rapid trên Lichess', url: 'https://lichess.org/' })
      if (showCc)
        links.push({ label: 'Chơi Rapid trên Chess.com', url: 'https://www.chess.com/play/online' })
      break
    case 'tactics_calc':
      if (showLi)
        links.push({ label: 'Mở Lichess Puzzle Streak', url: 'https://lichess.org/streak' })
      if (showCc)
        links.push({ label: 'Mở Chess.com Puzzles', url: 'https://www.chess.com/puzzles' })
      break
    case 'woodpecker':
      if (showLi)
        links.push({ label: 'Mở Lichess Puzzle Themes', url: 'https://lichess.org/training/themes' })
      if (showCc)
        links.push({ label: 'Mở Chess.com Custom Puzzles', url: 'https://www.chess.com/puzzles/learning' })
      break
    case 'defensive_tactics':
      links.push({
        label: 'Lichess · Phòng thủ (Defensive Move)',
        url: 'https://lichess.org/training/defensiveMove',
      })
      links.push({
        label: 'Lichess · Quân treo (Hanging Piece)',
        url: 'https://lichess.org/training/hangingPiece',
      })
      break
    case 'vision':
      if (showLi)
        links.push({
          label: 'Mở Lichess Coordinates (30s)',
          url: 'https://lichess.org/training/coordinate',
        })
      if (showCc)
        links.push({
          label: 'Mở Chess.com Vision',
          url: 'https://www.chess.com/vision',
        })
      break
    case 'endgame_sparring':
      links.push({
        label: 'Mở Lichess Practice (Tàn cuộc)',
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

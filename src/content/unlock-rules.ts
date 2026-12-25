import type { BypassExamDefinition, UnlockRule } from '@models/unlock.types';

/**
 * Single Source of Truth for ALL Curriculum Unlock Dependencies.
 * Edit percentages or clauses here without touching a single UI file.
 */
export const UNLOCK_RULES: Record<string, UnlockRule> = {
  // Always open from Day 1
  mindset: {
    targetId: 'mindset',
    allOf: [],
    reason: 'Mở ngay 100% để xây phương pháp học chuẩn và tâm thế vững trước khi luyện chuyên sâu.',
  },
  'mental-os': {
    targetId: 'mental-os',
    allOf: [],
    reason: 'Mở ngay từ ngày đầu — nền tảng sống còn giúp ngừng biếu quân.',
  },
  'opening-principles': {
    targetId: 'opening-principles',
    allOf: [],
    reason: 'Mở ngay từ ngày đầu — hiểu nguyên lý chung trước khi nạp nhiều biến khai cuộc.',
  },
  tactics: {
    targetId: 'tactics',
    allOf: [],
    reason: 'Mở ngay từ ngày đầu — xây phản xạ mẫu chiếu bí và đòn chiến thuật cơ bản.',
  },

  // Intermediate tracks
  'pawn-structures': {
    targetId: 'pawn-structures',
    allOf: [
      { trackId: 'opening-principles', minPercent: 60, label: 'Nguyên Lý Khai Cuộc' },
      { trackId: 'mental-os', minPercent: 40, label: 'Tư Duy Thực Chiến' },
    ],
    bypassExamId: 'bypass-pawn-structures',
    reason: 'Cần nắm kiểm soát trung tâm và đọc nước đối thủ trước khi học IQP, Carlsbad và Xích tốt.',
  },
  calculation: {
    targetId: 'calculation',
    allOf: [
      { trackId: 'tactics', minPercent: 50, label: 'Lò Chiến Thuật' },
      { trackId: 'mental-os', minPercent: 50, label: 'Tư Duy Thực Chiến' },
    ],
    bypassExamId: 'bypass-calculation',
    reason: 'Phải nhận diện chắc đòn cơ bản và đếm quân chuẩn trước khi tập tính biến sâu & tính mù.',
  },

  // Advanced tracks
  positional: {
    targetId: 'positional',
    allOf: [
      { trackId: 'pawn-structures', minPercent: 50, label: 'Cấu Trúc Tốt' },
      { trackId: 'mental-os', minPercent: 60, label: 'Tư Duy Thực Chiến' },
      { trackId: 'opening-principles', minPercent: 50, label: 'Nguyên Lý Khai Cuộc' },
    ],
    bypassExamId: 'bypass-positional',
    reason: 'Chiến lược 7 Bất đối xứng và Prophylaxis đứng trực tiếp trên nền Cấu trúc tốt.',
  },
  endgames: {
    targetId: 'endgames',
    allOf: [
      { trackId: 'tactics', minPercent: 40, label: 'Lò Chiến Thuật' },
      { trackId: 'pawn-structures', minPercent: 30, label: 'Cấu Trúc Tốt' },
    ],
    bypassExamId: 'bypass-endgames',
    reason: 'Chiếu bí cơ bản học sớm được, còn Philidor, Lucena và Vancura đòi hỏi độ chính xác tính biến.',
  },
  'master-games': {
    targetId: 'master-games',
    allOf: [
      { trackId: 'pawn-structures', minPercent: 60, label: 'Cấu Trúc Tốt' },
      { trackId: 'positional', minPercent: 60, label: 'Chiến Lược Thế Trận' },
      { trackId: 'calculation', minPercent: 60, label: 'Tính Biến Sâu' },
      { trackId: 'endgames', minPercent: 50, label: 'Khoa Học Tàn Cuộc' },
    ],
    bypassExamId: 'bypass-master-games',
    reason: 'Đoán nước Đại Kiện Tướng chỉ thực sự ngấm sâu khi bạn đã có đủ ngôn ngữ Khai–Trung–Tàn.',
  },
};

/**
 * Sample real Bypass Exam (8 prerequisite questions, pass >= 80%) so players who already
 * know chess fundamentals can prove mastery and unlock intermediate tracks immediately.
 */
const PAWN_BYPASS_ORIGIN = {
  trackId: 'mindset',
  unitId: 'mindset-u1',
  lessonId: 'mindset-u1-l1',
  conceptLabel: 'Thi Vượt Cấp • Kiến thức tiền đề Cấu Trúc Tốt',
};

export const BYPASS_EXAMS: Record<string, BypassExamDefinition> = {
  'bypass-pawn-structures': {
    id: 'bypass-pawn-structures',
    targetId: 'pawn-structures',
    title: 'Thi Vượt Cấp Mở Khóa: Cấu Trúc Tốt',
    passPercent: 80,
    questions: [
      {
        id: 'bp-ps-1',
        type: 'board-quiz',
        fen: 'r1bqkbnr/pppp1ppp/2n5/4p3/2B1P3/5N2/PPPP1PPP/RNBQK2R b KQkq - 3 3',
        orientation: 'white',
        arrows: [{ from: 'c4', to: 'f7', brush: 'gold' }],
        prompt: 'Trong khai cuộc mở 1.e4 e5 2.Nf3 Nc6 3.Bc4, lý do cốt lõi nào khiến ô f7 luôn là mục tiêu nguy hiểm nhất đầu ván?',
        options: [
          { id: 'a', label: 'Chỉ có duy nhất Vua Đen bảo vệ ô f7', isCorrect: true, feedback: 'Chính xác! Khi chưa nhập thành, chỉ mỗi Vua giữ f7 nên mọi đòn phối hợp nhắm f7 đều cực sắc.' },
          { id: 'b', label: 'Vì Hậu Đen bị chặn bởi Mã f6', isCorrect: false, feedback: 'Chưa đúng — ở thế cờ này Mã Đen vẫn ở g8, điểm yếu đến từ việc f7 chỉ có duy nhất Vua bảo vệ.' },
          { id: 'c', label: 'Vì Tượng Trắng c4 không thể bị đuổi', isCorrect: false, feedback: 'Tượng c4 vẫn có thể bị tương tác về sau; bản chất điểm yếu nằm ở cấu trúc bảo vệ ô f7.' },
        ],
        explanation: 'Ô f7 (và f2 của Trắng) đầu ván chỉ có duy nhất Vua bảo vệ — đó là lý do nguyên lý khai cuộc ưu tiên nhập thành sớm.',
        origin: PAWN_BYPASS_ORIGIN,
      },
      {
        id: 'bp-ps-2',
        type: 'board-quiz',
        fen: 'r1bqk2r/pppp1ppp/2n2n2/2b1p3/2B1P3/2P2N2/PP1P1PPP/RNBQK2R b KQkq - 0 4',
        orientation: 'white',
        arrows: [{ from: 'c3', to: 'd4', brush: 'green' }, { from: 'd2', to: 'd4', brush: 'green' }],
        prompt: 'Nước 4.c3 trong Khai cuộc Ý chuẩn bị trực tiếp cho kế hoạch trung tâm nào?',
        options: [
          { id: 'a', label: 'Đẩy d4 chiếm trọn trung tâm và mở đường cho Tượng c1', isCorrect: true, feedback: 'Chuẩn xác! Tốt c3 đỡ ô d4 để khi Đen ăn exd4, Trắng ăn lại cxd4 giữ vững cặp tốt trung tâm.' },
          { id: 'b', label: 'Đưa Hậu lên b3 ăn tốt b7 ngay lập tức', isCorrect: false, feedback: 'Chưa phải mục tiêu chính — nếu chưa xử lý trung tâm mà ăn b7 sớm dễ mất nhịp phát triển.' },
          { id: 'c', label: 'Chặn Mã Đen nhảy vào d4 vĩnh viễn để hòa cờ', isCorrect: false, feedback: 'c3 có kiểm soát d4 nhưng mục đích chủ động là chuẩn bị đòn đẩy d4 chiếm trung tâm.' },
        ],
        explanation: 'Tốt c3 là bước đệm cổ điển chuẩn bị đòn bẩy d4, vừa xây trung tâm tốt vững vừa tạo lối rút an toàn Bc2 cho Tượng.',
        origin: PAWN_BYPASS_ORIGIN,
      },
      {
        id: 'bp-ps-3',
        type: 'board-quiz',
        fen: 'rnbqk2r/ppp2ppp/3p1n2/2b1p3/2B1P3/5N2/PPPP1PPP/RNBQ1RK1 b kq - 1 5',
        orientation: 'white',
        prompt: 'Khi Vua đối thủ vẫn kẹt ở trung tâm còn Vua bạn đã nhập thành an toàn, nguyên tắc chiến lược hàng đầu là gì?',
        options: [
          { id: 'a', label: 'Mở cột trung tâm (đẩy đòn bẩy phá tốt) để tấn công thẳng vào Vua kẹt giữa', isCorrect: true, feedback: 'Tuyệt vời! Khi Vua địch chưa nhập thành, mọi đòn bẩy mở cột e hoặc d đều khuếch đại lợi thế phát triển.' },
          { id: 'b', label: 'Đóng kín trung tâm bằng mọi giá để đẩy tốt biên', isCorrect: false, feedback: 'Đóng kín trung tâm lại giúp Vua địch ở giữa bàn cờ trở nên an toàn miễn phí!' },
          { id: 'c', label: 'Đổi Hậu ngay để vào tàn cuộc sớm', isCorrect: false, feedback: 'Đổi Hậu làm mất ngay hỏa lực trừng phạt Vua kẹt trung tâm của địch.' },
        ],
        explanation: 'Kỷ luật thép: Vua địch kẹt ở trung tâm ➔ Mở trung tâm; Vua hai bên nhập thành an toàn ➔ Xây kế hoạch theo cấu trúc tốt.',
        origin: PAWN_BYPASS_ORIGIN,
      },
      {
        id: 'bp-ps-4',
        type: 'board-quiz',
        fen: 'r1bq1rk1/ppp2ppp/2np1n2/2b1p3/2B1P3/3P1N2/PPP2PPP/RNBQ1RK1 w - - 0 6',
        orientation: 'white',
        prompt: 'Trước khi chốt nước đi trong ván thật, quy trình "3 Nhịp Thở" (Blunder Check) yêu cầu kiểm tra điều gì ĐẦU TIÊN?',
        options: [
          { id: 'a', label: 'Nước vừa đi của địch đang đe dọa gì & mọi đòn Chiếu–Ăn–Dọa (C-C-T) của địch sau nước mình định đi', isCorrect: true, feedback: 'Chính xác! Đọc ý đồ địch + kiểm tra C-C-T đối phương chặn đứng tới 70% lỗi biếu quân sơ đẳng.' },
          { id: 'b', label: 'Tính sâu ngay 7 nước tấn công vào cánh Vua đối thủ', isCorrect: false, feedback: 'Tính 7 nước mà quên nước địch ăn không Hậu hoặc chiếu bí 1 nước là bẫy kinh điển của Hope Chess.' },
          { id: 'c', label: 'Đếm tổng số tốt còn lại trên bàn cờ', isCorrect: false, feedback: 'Đếm vật chất cần thiết nhưng kiểm tra mối đe dọa trực tiếp (C-C-T) luôn phải đi đầu tiên.' },
        ],
        explanation: 'Luôn kiểm tra đe dọa trực tiếp của đối phương trước khi đẩy bất kỳ kế hoạch chiến lược dài hơi nào.',
        origin: PAWN_BYPASS_ORIGIN,
      },
      {
        id: 'bp-ps-5',
        type: 'board-quiz',
        fen: 'r2q1rk1/ppp2ppp/2npbn2/2b1p3/2B1P3/2PP1N2/PP3PPP/RNBQ1RK1 w - - 1 7',
        orientation: 'white',
        arrows: [{ from: 'c4', to: 'e6', brush: 'blue' }],
        prompt: 'Trong thế cờ này nếu Trắng đổi 7.Bxe6 fxe6, cấu trúc tốt của Đen thay đổi thế nào?',
        options: [
          { id: 'a', label: 'Đen có cặp tốt chồng e6-e5 (yếu ở tàn cuộc) NHƯNG bù lại mở cột f cho Xe và kiểm soát mạnh ô d5', isCorrect: true, feedback: 'Đẳng cấp! Tốt chồng không bao giờ "chỉ toàn xấu" — hiểu đủ 2 mặt động & tĩnh mới làm chủ được Cấu trúc tốt.' },
          { id: 'b', label: 'Đen thua chắc ngay vì dính tốt chồng ở cột e', isCorrect: false, feedback: 'Sai lầm phổ biến! Thực tế cột f mở và ô d5 được củng cố giúp Đen cực kỳ năng động ở trung cuộc.' },
          { id: 'c', label: 'Không có gì thay đổi vì hai bên vẫn bằng quân', isCorrect: false, feedback: 'Bằng quân nhưng cấu trúc tốt và cột mở thay đổi hoàn toàn kế hoạch cả hai bên!' },
        ],
        explanation: 'Mọi biến đổi cấu trúc tốt đều là đánh đổi 2 mặt (tốt chồng e6 yếu tĩnh nhưng đổi lại kiểm soát d5 + mở cột f cho Xe).',
        origin: PAWN_BYPASS_ORIGIN,
      },
    ],
  },
};

export function getBypassExam(examId?: string): BypassExamDefinition | undefined {
  if (!examId) return undefined;
  return BYPASS_EXAMS[examId] ?? BYPASS_EXAMS['bypass-pawn-structures'];
}

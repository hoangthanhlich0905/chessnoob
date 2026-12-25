import type { UnitDefinition } from '@models/track.types';

export const mindsetUnit01: UnitDefinition = {
  id: 'mindset-u1',
  title: 'Học Cờ Thông Minh (Đừng Học Mù Quáng)',
  subtitle: 'Tỷ lệ vàng thực hành, quy trình soi ván thua trên Lichess/Chess.com & chọn nhịp giờ lên trình thật',
  lessons: [
    {
      id: 'mindset-u1-l1',
      title: 'Tỷ lệ vàng để lên trình thật',
      subtitle: 'Tại sao cày 5 tiếng xem video vẫn đánh y như cũ?',
      estimatedMin: 3,
      kind: 'lesson',
      summaryTakeaway: 'Xem video thụ động chỉ tạo ảo tưởng hiểu bài; lên trình thật đến từ Chơi chậm + Soi lỗi + Luyện có chủ đích.',
      exercises: [
        {
          id: 'mindset-u1-l1-q1',
          type: 'board-quiz',
          tag: 'Phương pháp học',
          scenario: 'Bạn có đúng 45 phút học cờ mỗi tối sau giờ làm/học. Bạn muốn sau 3 tháng sức cờ tăng rõ rệt chứ không dậm chân tại chỗ.',
          prompt: 'Cách phân bổ 45 phút nào mang lại tốc độ tiến bộ cao nhất?',
          options: [
            {
              id: 'a',
              label: 'Chơi 1 ván Rapid chậm (15+10), tự soi lỗi 5 phút, rồi luyện 15 phút bài tập/FSRS có chủ đích',
              isCorrect: true,
              feedback: 'Chính xác! Não bộ chỉ nâng cấp mạch tư duy khi bạn tự giải quyết thế cờ thật, nhìn thẳng lỗi của mình và sửa ngay.',
            },
            {
              id: 'b',
              label: 'Bật YouTube xem Đại Kiện Tướng bình luận liên tục 45 phút cho thấm tư duy',
              isCorrect: false,
              feedback: 'Cạm bẫy kinh điển! Xem người khác giải thích nghe rất "đã tai" (ảo tưởng năng lực), nhưng vào ván thật não bạn không tự nghĩ ra được.',
            },
            {
              id: 'c',
              label: 'Đánh liên tục 15 ván Bullet 1+0 cho quen tay',
              isCorrect: false,
              feedback: 'Đánh quá nhanh chỉ củng cố thói quen xấu và phản xạ bừa bãi thay vì xây năng lực tính toán sâu.',
            },
          ],
          explanation: 'Nguyên tắc luyện tập có chủ đích (Deliberate Practice): 50% chơi chậm chất lượng + 20% hậu kiểm lỗi sai + 30% luyện kỹ năng mục tiêu.',
          origin: {
            trackId: 'mindset',
            unitId: 'mindset-u1',
            lessonId: 'mindset-u1-l1',
            conceptLabel: 'Lời Khuyên & Tâm Thế • Tỷ lệ vàng học cờ',
          },
        },
        {
          id: 'mindset-u1-l1-fc1',
          type: 'flashcard',
          category: 'theory',
          front: {
            heading: 'Công thức phân bổ thời gian học cờ hiệu quả nhất là gì?',
            body: 'Thử nhớ lại 3 mảnh ghép cốt lõi giúp tránh rơi vào "ảo tưởng xem video".',
          },
          back: {
            heading: 'Công thức 50 – 20 – 30',
            body: 'Mọi kỳ thủ tự học bứt phá nhanh đều giữ cân bằng 3 hoạt động chủ động:',
            bullets: [
              '50% Chơi chậm (Rapid 10+0 / 15+10) để não có thời gian thật sự tính toán.',
              '20% Hậu kiểm ván thua để tìm đúng điểm mù lặp đi lặp lại.',
              '30% Luyện bài tập có chủ đích (Tactic, Khai cuộc Drill, Cấu trúc, Tàn cuộc) + FSRS.',
            ],
          },
          origin: {
            trackId: 'mindset',
            unitId: 'mindset-u1',
            lessonId: 'mindset-u1-l1',
            conceptLabel: 'Lời Khuyên & Tâm Thế • Công thức 50-20-30',
          },
        },
      ],
    },
    {
      id: 'mindset-u1-l2',
      title: 'Quy trình vàng soi ván thua trên Lichess/Chess.com',
      subtitle: 'Biến mỗi ván thua cay đắng thành 1 bước nhảy trình độ',
      estimatedMin: 4,
      kind: 'lesson',
      summaryTakeaway: 'Luôn tự xem lại ván thua 3 phút CHƯA bật Engine trước, rồi mới bật phân tích đối chiếu và tick 5 giây vào Sổ Hậu Kiểm.',
      exercises: [
        {
          id: 'mindset-u1-l2-sort1',
          type: 'priority-sort',
          mode: 'sort',
          prompt: 'Sắp xếp đúng thứ tự 4 bước của Quy trình Vàng sau một ván thua trên Lichess / Chess.com:',
          subtitle: 'Bấm mũi tên lên/xuống để xếp từ bước đầu tiên đến bước cuối cùng.',
          items: [
            'Bật máy phân tích (Game Review / Stockfish) để đối chiếu với phán đoán của chính mình',
            'Tự lướt lại ván đấu trong 3 phút CHƯA BẬT ENGINE, tự đoán 2 nước bước ngoặt mình đi hỏng',
            'Vào ChessNoob tick 5 giây vào Sổ Hậu Kiểm (Biếu quân / Tactic / Khai cuộc / Tàn cuộc...)',
            'Hít thở 30 giây hạ cảm xúc cay cú ngay khi ván đấu kết thúc',
          ],
          correctOrder: [3, 1, 0, 2],
          explanation: 'Nếu bật Engine ngay lập tức, bạn chỉ nhìn thấy thanh điểm tụt rồi gật gù "à thế à" và quên sạch sau 5 phút. Tự đoán lỗi trước khi bật máy ép não phải tư duy chủ động!',
          origin: {
            trackId: 'mindset',
            unitId: 'mindset-u1',
            lessonId: 'mindset-u1-l2',
            conceptLabel: 'Lời Khuyên & Tâm Thế • Quy trình soi ván thua',
          },
        },
        {
          id: 'mindset-u1-l2-q2',
          type: 'board-quiz',
          tag: 'Hậu kiểm thông minh',
          scenario: 'Bạn vừa soi xong ván thua trên Chess.com và thấy máy báo 1 nước "Blunder" ở nước 18 và 3 nước "Inaccuracy" nhỏ ở nước 7, 11, 29.',
          prompt: 'Để tiến bộ nhanh nhất mà không bị quá tải, bạn nên tập trung rút bài học từ đâu?',
          options: [
            {
              id: 'a',
              label: 'Tìm ĐÚNG 1–2 sai lầm bước ngoặt làm xoay chiều ván đấu (VD: nước Blunder 18) và hỏi: "Lúc đó mình nghĩ gì mà đi nước đó?"',
              isCorrect: true,
              feedback: 'Chính xác! Sửa được 1 thói quen suy nghĩ sai ở nước bước ngoặt giá trị gấp 10 lần nhớ 5 nước Inaccuracy 0.3 điểm.',
            },
            {
              id: 'b',
              label: 'Học thuộc lòng mọi nước tốt nhất của Stockfish cho cả 40 nước trong ván',
              isCorrect: false,
              feedback: 'Không thể và không cần thiết — ngay cả Đại Kiện Tướng cũng chỉ tập trung vào 2–3 thời điểm bước ngoặt (Critical Moments).',
            },
            {
              id: 'c',
              label: 'Đóng tab luôn vì thấy phần trăm chính xác (Accuracy) thấp quá nên nản',
              isCorrect: false,
              feedback: 'Ván thua mới là mỏ vàng lộ điểm mù! Ván thắng dễ che giấu sai lầm của bạn.',
            },
          ],
          explanation: 'Mục tiêu hậu kiểm không phải nhớ nước đi của máy, mà là phát hiện "lỗ hổng trong quy trình nghĩ" của bản thân rồi ghi 5 giây vào Sổ Hậu Kiểm.',
          origin: {
            trackId: 'mindset',
            unitId: 'mindset-u1',
            lessonId: 'mindset-u1-l2',
            conceptLabel: 'Lời Khuyên & Tâm Thế • Soi điểm bước ngoặt',
          },
        },
      ],
    },
    {
      id: 'mindset-u1-l3',
      title: 'Chọn khung giờ vàng để lên trình',
      subtitle: 'Tại sao Bullet 1+0 là "thuốc phiện" giết chết sức tính?',
      estimatedMin: 3,
      kind: 'lesson',
      summaryTakeaway: 'Dùng Rapid 10+0 hoặc 15+10 làm khung giờ luyện chính để có thời gian chạy trọn quy trình Blunder Check và C-C-T.',
      exercises: [
        {
          id: 'mindset-u1-l3-q1',
          type: 'board-quiz',
          tag: 'Quản trị nhịp học',
          scenario: 'Mỗi ngày bạn chơi 20 ván Blitz 3+0 và Bullet 1+0 nhưng suốt nửa năm sức cờ vẫn đứng yên, rất hay biếu quân ngớ ngẩn.',
          prompt: 'Thay đổi đơn giản nào tạo cú hích mạnh nhất ngay trong tuần này?',
          options: [
            {
              id: 'a',
              label: 'Chuyển sang đánh 1–2 ván Rapid 15+10 (hoặc 10+5) mỗi ngày — ít ván hơn nhưng mỗi nước đều kiểm tra an toàn kỹ',
              isCorrect: true,
              feedback: 'Đúng tuyệt đối! Rapid có cộng giờ (+5/+10) cho phép bạn áp dụng thật sự những gì đã học vào ván đấu, biến lý thuyết thành bản năng.',
            },
            {
              id: 'b',
              label: 'Đánh thêm 30 ván Bullet nữa để tăng tốc độ rê chuột',
              isCorrect: false,
              feedback: 'Rê chuột nhanh chỉ giúp bạn đi nước sai... nhanh hơn! Phải đi đúng ở tốc độ chậm trước rồi tốc độ tự tăng theo.',
            },
            {
              id: 'c',
              label: 'Ngừng chơi với người hoàn toàn, chỉ chơi với Bot máy tính',
              isCorrect: false,
              feedback: 'Bot chơi rất phi tự nhiên (lúc đi như GM, lúc cố tình biếu quân). Hãy chơi Rapid với người thật!',
            },
          ],
          explanation: 'Quy luật phát triển kỹ năng: Chính xác ở tốc độ chậm (Rapid 15+10) ➔ Tự động hóa thành trực giác ➔ Nhanh tự nhiên ở Blitz sau này.',
          origin: {
            trackId: 'mindset',
            unitId: 'mindset-u1',
            lessonId: 'mindset-u1-l3',
            conceptLabel: 'Lời Khuyên & Tâm Thế • Chọn khung giờ Rapid',
          },
        },
        {
          id: 'mindset-u1-l3-fc1',
          type: 'flashcard',
          category: 'theory',
          front: {
            heading: 'Khung thời gian nào là "vùng vàng" để luyện nâng cao sức cờ?',
            body: 'Gợi ý: Đủ thời gian suy nghĩ C-C-T nhưng không quá dài để hoàn thành trong ngày.',
          },
          back: {
            heading: 'Rapid 10+5 hoặc 15+10 (ưu tiên có Increment cộng giờ)',
            body: 'Increment (+5 hoặc +10 giây/nước) giúp bạn không bị loạn nhịp ở tàn cuộc và rèn được thói quen chuyển hóa ưu thế thật sự.',
            bullets: [
              'Đánh 1–2 ván Rapid tập trung giá trị hơn 20 ván Bullet chơi theo quán tính.',
              'Chỉ dùng Blitz 3+2 để giải trí hoặc test nhanh biến khai cuộc khi đầu óc đã thoải mái.',
            ],
          },
          origin: {
            trackId: 'mindset',
            unitId: 'mindset-u1',
            lessonId: 'mindset-u1-l3',
            conceptLabel: 'Lời Khuyên & Tâm Thế • Khung giờ Rapid 15+10',
          },
        },
      ],
    },
  ],
};

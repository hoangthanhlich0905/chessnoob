import type { UnitDefinition } from '@models/track.types';

export const mindsetUnit03: UnitDefinition = {
  id: 'mindset-u3',
  title: 'Kỷ Luật Trong Ván Đấu & Năng Lượng Não Bộ',
  subtitle: 'Khởi động 3 phút trước trận, thói quen "Ngồi lên tay" 3 giây & đọc tín hiệu mệt mỏi',
  lessons: [
    {
      id: 'mindset-u3-l1',
      title: 'Nghi thức khởi động 3 phút trước giờ đánh',
      subtitle: 'Đừng bao giờ nhảy thẳng vào ván xếp hạng khi não còn "nguội"',
      estimatedMin: 3,
      kind: 'lesson',
      summaryTakeaway: 'Dành đúng 3 phút giải 5 bài chiến thuật/an toàn nhẹ trước khi bấm tìm trận để đánh thức radar C-C-T của não.',
      exercises: [
        {
          id: 'mindset-u3-l1-sort1',
          type: 'priority-sort',
          mode: 'sort',
          prompt: 'Sắp xếp trình tự chuẩn cho 1 buổi chơi cờ chất lượng (40 phút):',
          items: [
            'Hậu kiểm nhanh 3 phút chưa bật Engine ➔ Bật Engine đối chiếu ➔ Ghi 5s Sổ Hậu Kiểm',
            'Khởi động 3 phút: giải 3–5 bài chiến thuật cơ bản / ôn vài thẻ FSRS để đánh thức não',
            'Kiểm tra trạng thái bản thân (đủ tỉnh táo, không vội, tắt thông báo gây nhiễu)',
            'Chơi 1–2 ván Rapid 15+10 với kỷ luật Blunder Check đầy đủ',
          ],
          correctOrder: [2, 1, 3, 0],
          explanation: 'Giống vận động viên không bao giờ chạy nước rút mà không khởi động — 3 phút giải bài nhẹ giúp bạn tránh mất điểm oan ngay ván đầu tiên!',
          origin: {
            trackId: 'mindset',
            unitId: 'mindset-u3',
            lessonId: 'mindset-u3-l1',
            conceptLabel: 'Lời Khuyên & Tâm Thế • Nghi thức trước trận',
          },
        },
        {
          id: 'mindset-u3-l1-fc1',
          type: 'flashcard',
          category: 'theory',
          front: {
            heading: 'Tại sao ván đầu tiên trong ngày hay dính Blunder ngớ ngẩn nhất?',
            body: 'Và cách xử lý chỉ mất đúng 3 phút trước khi bấm "Play".',
          },
          back: {
            heading: 'Hiện tượng "Não Nguội" (Cold Board)',
            body: 'Khi mới mở app, radar quét toàn bàn cờ chưa nóng lên nên mắt rất dễ bỏ sót các quân tầm xa (Tượng, Hậu).',
            bullets: [
              'Giải 3–5 puzzle cơ bản (hoặc ôn vài thẻ FSRS) trong 3 phút trước trận đầu tiên.',
              'Tắt thông báo chat/mạng xã hội khi đánh Rapid để không bị cắt mạch tính toán.',
            ],
          },
          origin: {
            trackId: 'mindset',
            unitId: 'mindset-u3',
            lessonId: 'mindset-u3-l1',
            conceptLabel: 'Lời Khuyên & Tâm Thế • Khởi động 3 phút',
          },
        },
      ],
    },
    {
      id: 'mindset-u3-l2',
      title: 'Thói quen "Ngồi lên tay" 3 giây lúc đang thắng to',
      subtitle: 'Khoảnh khắc nguy hiểm nhất trong cả ván cờ chính là lúc bạn tưởng đã thắng rồi!',
      estimatedMin: 4,
      kind: 'lesson',
      summaryTakeaway: 'Tuyệt đối đừng click vội khi đang thắng áp đảo: dừng đúng 3 giây kiểm tra chiếu bí, hòa Pat và đòn phản công hàng đáy!',
      exercises: [
        {
          id: 'mindset-u3-l2-q1',
          type: 'board-quiz',
          tag: 'Bẫy lúc đang thắng to',
          fen: '7k/8/5K2/8/8/8/6Q1/8 w - - 0 1',
          orientation: 'white',
          arrows: [
            { from: 'g2', to: 'g6', brush: 'red' },
            { from: 'g2', to: 'g7', brush: 'green' },
          ],
          scenario: 'Bạn đang hơn hẳn 1 con Hậu, Vua Đen đã kẹt cứng trong góc h8. Tay bạn định vung nhanh nước "lùa Vua" 1.Qg6 cho xong ván!',
          prompt: 'Chuyện gì xảy ra nếu bạn đi nhanh 1.Qg6 mà không "ngồi lên tay" kiểm tra 3 giây?',
          options: [
            {
              id: 'a',
              label: '1.Qg6?? là BIẾU HÒA PAT NGAY LẬP TỨC! Trong khi dừng 3 giây sẽ thấy 1.Qg7# chiếu bí luôn!',
              isCorrect: true,
              feedback: 'Chính xác tuyệt đối! Sau 1.Qg6?? Vua Đen h8 không bị chiếu nhưng mất sạch ô đi (g8, g7, h7) ➔ Hòa Pat đau điếng!',
            },
            {
              id: 'b',
              label: '1.Qg6 ép Vua Đen sang g8 rồi nước sau chiếu bí cũng được',
              isCorrect: false,
              feedback: 'Nhìn kỹ lại đường dọc cột g! Hậu g6 kiểm soát cả g8, g7 lẫn h7 — Vua Đen KHÔNG CÒN Ô NÀO ĐỂ ĐI nên bị Hòa Pat ngay!',
            },
            {
              id: 'c',
              label: 'Nước nào cũng thắng vì Trắng hơn cả con Hậu',
              isCorrect: false,
              feedback: 'Cờ vua tàn nhẫn ở chỗ: 1 nước cẩu thả lúc hơn Hậu có thể xóa sạch công sức 40 nước trước đó!',
            },
          ],
          explanation: 'Bất cứ khi nào bạn có cảm giác "Thắng chắc rồi!", hãy bật báo động đỏ trong đầu: NGỒI LÊN TAY 3 GIÂY kiểm tra Pat & Chiếu bí!',
          origin: {
            trackId: 'mindset',
            unitId: 'mindset-u3',
            lessonId: 'mindset-u3-l2',
            conceptLabel: 'Lời Khuyên & Tâm Thế • Ngồi lên tay 3 giây',
          },
        },
        {
          id: 'mindset-u3-l2-q2',
          type: 'board-quiz',
          tag: 'Kỷ luật chốt nước',
          scenario: 'Bạn vừa nghĩ ra một nước hy sinh trông cực kỳ đẹp mắt và rất muốn đi ngay vì sợ đối thủ nhận ra.',
          prompt: 'Khi nào thói quen "Ngồi lên tay" cần được kích hoạt mạnh nhất?',
          options: [
            {
              id: 'a',
              label: 'Đúng lúc bạn thấy phấn khích nhất muốn đi thật nhanh — dừng 3 giây hỏi: "Đối thủ có nước đáp trả nào phá tan nước này không?"',
              isCorrect: true,
              feedback: 'Chuẩn tư duy Đại Kiện Tướng! Sự hưng phấn quá mức là kẻ thù số 1 của tính toán khách quan.',
            },
            {
              id: 'b',
              label: 'Đi thật nhanh để gây áp lực tâm lý lên đối thủ',
              isCorrect: false,
              feedback: 'Đi nhanh một nước tính sót chỉ gây áp lực ngược lại lên... chính bạn ngay nước sau!',
            },
            {
              id: 'c',
              label: 'Chỉ cần dừng 3 giây ở khai cuộc, còn trung cuộc đi theo cảm giác',
              isCorrect: false,
              feedback: 'Trung cuộc phức tạp mới là nơi 1 nước vội vàng trả giá đắt nhất!',
            },
          ],
          explanation: 'Nguyên tắc vàng: Nước bạn muốn đi nhanh nhất thường chính là nước cần dừng lại kiểm tra kỹ nhất!',
          origin: {
            trackId: 'mindset',
            unitId: 'mindset-u3',
            lessonId: 'mindset-u3-l2',
            conceptLabel: 'Lời Khuyên & Tâm Thế • Kiểm soát hưng phấn',
          },
        },
      ],
    },
    {
      id: 'mindset-u3-l3',
      title: 'Đọc năng lượng não: Khi nào KHÔNG nên chơi cờ?',
      subtitle: 'Biết chọn đúng chế độ học theo mức pin của bộ não',
      estimatedMin: 3,
      kind: 'lesson',
      summaryTakeaway: 'Não mệt đừng ép đánh xếp hạng: hãy chuyển sang ôn Flashcard nhẹ hoặc Drill khai cuộc để vừa giữ Streak vừa không đốt điểm.',
      exercises: [
        {
          id: 'mindset-u3-l3-q1',
          type: 'board-quiz',
          tag: 'Quản lý năng lượng',
          scenario: '11 giờ đêm sau một ngày làm việc/học tập căng thẳng, mắt bạn đã hơi díp lại nhưng bạn vẫn muốn giữ chuỗi học cờ hằng ngày.',
          prompt: 'Lựa chọn thông minh nhất trong 10 phút tối nay là gì?',
          options: [
            {
              id: 'a',
              label: 'Mở ChessNoob ôn 10 thẻ FSRS hoặc lật lại 1 bài khai cuộc ngắn nhẹ nhàng — giữ Streak mà không đánh xếp hạng',
              isCorrect: true,
              feedback: 'Rất tỉnh táo! Ôn hồi tưởng nhẹ trước khi ngủ thực tế còn giúp não củng cố trí nhớ dài hạn cực tốt, trong khi đánh xếp hạng lúc mệt chỉ toàn Blunder.',
            },
            {
              id: 'b',
              label: 'Vào đánh 3 ván Rapid 15+10 cho đủ chỉ tiêu rồi ngủ muộn',
              isCorrect: false,
              feedback: 'Đánh cờ nặng lúc não cạn pin vừa giảm chất lượng ván đấu, vừa làm bạn mất ngủ vì căng thẳng.',
            },
            {
              id: 'c',
              label: 'Bỏ bẵng cả tuần vì nghĩ đã mệt thì chẳng làm được gì',
              isCorrect: false,
              feedback: 'Chỉ cần 5 phút ôn nhẹ là đủ giữ nhịp học đều đặn mà không gây quá tải!',
            },
          ],
          explanation: 'Phân tầng năng lượng: Pin đầy (80–100%) ➔ Chơi Rapid & Tính biến sâu; Pin trung bình ➔ Học bài mới & Khai cuộc; Pin thấp ➔ Ôn thẻ FSRS nhẹ nhàng.',
          origin: {
            trackId: 'mindset',
            unitId: 'mindset-u3',
            lessonId: 'mindset-u3-l3',
            conceptLabel: 'Lời Khuyên & Tâm Thế • Phân tầng năng lượng não',
          },
        },
      ],
    },
  ],
};

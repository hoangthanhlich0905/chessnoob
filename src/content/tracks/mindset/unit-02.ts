import type { UnitDefinition } from '@models/track.types';

export const mindsetUnit02: UnitDefinition = {
  id: 'mindset-u2',
  title: 'Tâm Thế & Tâm Lý Chiến Trên Bàn Cờ',
  subtitle: 'Luật diệt Tilt, tư duy phát triển vượt ám ảnh điểm số & bản lĩnh cứu ván sau Blunder',
  lessons: [
    {
      id: 'mindset-u2-l1',
      title: 'Luật sắt diệt Tilt (Chống cay cú gỡ gạc)',
      subtitle: 'Tại sao 1 tối mất bình tĩnh có thể đốt sạch công sức cả tháng?',
      estimatedMin: 3,
      kind: 'lesson',
      summaryTakeaway: 'Quy tắc sắt "2 Ván Thua Liên Tiếp = Đóng Xếp Hạng Ngay": tuyệt đối không cố đánh gỡ khi tim đang đập nhanh.',
      exercises: [
        {
          id: 'mindset-u2-l1-q1',
          type: 'board-quiz',
          tag: 'Quản trị cảm xúc',
          scenario: 'Bạn vừa thua liền 2 ván vì 1 cú trượt chuột và 1 nước bỏ sót chiếu bí. Trong đầu đang bốc hỏa: "Thắng thêm 1 ván cho đỡ tức rồi đi ngủ!"',
          prompt: 'Hành động kỷ luật nào bảo vệ sức cờ và tâm lý của bạn tốt nhất ngay lúc đó?',
          options: [
            {
              id: 'a',
              label: 'Dừng đánh xếp hạng NGAY LẬP TỨC theo luật 2 ván thua — chuyển sang ôn 5 thẻ FSRS nhẹ hoặc tắt máy nghỉ',
              isCorrect: true,
              feedback: 'Chuẩn bản lĩnh kỳ thủ! Khi đang Tilt, vỏ não trước trán (tính toán logic) bị cảm xúc chiếm quyền — đánh tiếp gần như chắc chắn thua dây chuyền 5–7 ván.',
            },
            {
              id: 'b',
              label: 'Chuyển sang đánh Blitz nhanh hơn để gỡ lại điểm cho lẹ',
              isCorrect: false,
              feedback: 'Đây chính là cái bẫy "đánh gỡ" đốt điểm kinh khủng nhất của mọi kỳ thủ online!',
            },
            {
              id: 'c',
              label: 'Cố đánh thêm đúng 1 ván nữa, hứa thắng hay thua cũng nghỉ',
              isCorrect: false,
              feedback: 'Khi thua tiếp ván thứ 3, cảm giác ức chế sẽ còn nặng hơn và lời hứa đó gần như luôn bị phá vỡ.',
            },
          ],
          explanation: 'Kỳ thủ mạnh không phải người không bao giờ Tilt — mà là người đặt ra Luật Dừng cứng từ lúc đầu óc tỉnh táo và tuân thủ 100% khi cảm xúc dâng lên.',
          origin: {
            trackId: 'mindset',
            unitId: 'mindset-u2',
            lessonId: 'mindset-u2-l1',
            conceptLabel: 'Lời Khuyên & Tâm Thế • Luật sắt diệt Tilt',
          },
        },
        {
          id: 'mindset-u2-l1-fc1',
          type: 'flashcard',
          category: 'theory',
          front: {
            heading: 'Luật Diệt Tilt (Stop-Loss) trên bàn cờ là gì?',
            body: 'Nhắc lại ngưỡng dừng cứng trước khi cơn cay cú nuốt chửng buổi chơi.',
          },
          back: {
            heading: 'Quy tắc 2 ván thua liên tiếp = Dừng xếp hạng',
            body: 'Mọi chuỗi thua dài 8–10 ván đều bắt đầu từ câu nói "gỡ thêm 1 ván thôi".',
            bullets: [
              'Thua 2 ván liên tiếp → Đóng ngay tab đánh xếp hạng ít nhất 30 phút (hoặc hết ngày).',
              'Không đánh khi đang nóng giận, đói, thiếu ngủ hoặc vừa trải qua chuyện căng thẳng.',
            ],
          },
          origin: {
            trackId: 'mindset',
            unitId: 'mindset-u2',
            lessonId: 'mindset-u2-l1',
            conceptLabel: 'Lời Khuyên & Tâm Thế • Stop-Loss 2 ván thua',
          },
        },
      ],
    },
    {
      id: 'mindset-u2-l2',
      title: 'Tư duy Phát Triển vs Ám Ảnh Điểm Số',
      subtitle: 'Dám thử biến mới, dám thua để lớn mạnh thật sự',
      estimatedMin: 3,
      kind: 'lesson',
      summaryTakeaway: 'Điểm số chỉ là nhiệt kế tạm thời; chơi để thực nghiệm kỹ năng mới giúp trần năng lực tăng vọt bền vững.',
      exercises: [
        {
          id: 'mindset-u2-l2-q1',
          type: 'board-quiz',
          tag: 'Tâm thế trưởng thành',
          scenario: 'Bạn vừa học xong một kế hoạch khai cuộc chuẩn mực mới, nhưng sợ mang vào đánh thật sẽ chưa quen tay mà bị tụt điểm ngắn hạn.',
          prompt: 'Cách tiếp cận nào giúp bạn bứt phá trình độ lâu dài?',
          options: [
            {
              id: 'a',
              label: 'Chủ động mang biến vừa học vào thực chiến ngay, chấp nhận vài ván đầu còn bỡ ngỡ để não rút kinh nghiệm thật',
              isCorrect: true,
              feedback: 'Đúng chuẩn tư duy phát triển! Mọi nâng cấp kỹ năng đều đi qua một đoạn "chùng ngắn hạn" trước khi bật lên tầm cao mới.',
            },
            {
              id: 'b',
              label: 'Cứ đánh mãi các bẫy cũ cho an toàn điểm số, chừng nào thuộc 100% không sai mới dám thử',
              isCorrect: false,
              feedback: 'Chờ hoàn hảo mới đánh nghĩa là không bao giờ tiến bộ — bẫy cũ chỉ thắng được người yếu và sẽ chặn đứng đà lên trình của bạn.',
            },
            {
              id: 'c',
              label: 'Chỉ học lý thuyết trong app, không dám bấm tìm trận với người thật vì sợ thua',
              isCorrect: false,
              feedback: 'Nỗi sợ thua (Ladder Anxiety) làm kiến thức nằm chết trên giấy. Thua 1 ván thực chiến giá trị hơn thắng 10 ván tưởng tượng!',
            },
          ],
          explanation: 'Đặt mục tiêu mỗi ván theo QUÁ TRÌNH ("Ván này mình thực hiện đủ Blunder Check trước mỗi nước") thay vì chỉ nhìn kết quả Thắng/Thua.',
          origin: {
            trackId: 'mindset',
            unitId: 'mindset-u2',
            lessonId: 'mindset-u2-l2',
            conceptLabel: 'Lời Khuyên & Tâm Thế • Tư duy phát triển',
          },
        },
        {
          id: 'mindset-u2-l2-q2',
          type: 'board-quiz',
          tag: 'Tâm lý trước đối thủ',
          scenario: 'Bạn ghép trận gặp đối thủ có chỉ số cao hơn mình rõ rệt, và ván sau lại gặp người thấp hơn mình khá nhiều.',
          prompt: 'Tâm thế chuẩn xác nhất trong cả hai tình huống là gì?',
          options: [
            {
              id: 'a',
              label: 'Chơi với BÀN CỜ chứ không chơi với tên/điểm của đối thủ — tôn trọng mọi nước đi trên bàn cờ như nhau',
              isCorrect: true,
              feedback: 'Tuyệt vời! Co cụm sợ hãi trước người mạnh hay khinh địch trước người yếu đều là tự tay tặng lợi thế cho họ.',
            },
            {
              id: 'b',
              label: 'Gặp người mạnh thì đổi hết quân cầu hòa sớm; gặp người yếu thì phế quân bừa cho nhanh thắng',
              isCorrect: false,
              feedback: 'Đổi quân thụ động khiến bạn bị ép chết từ từ, còn phế bừa trước người yếu rất dễ dính đòn phản công muối mặt.',
            },
            {
              id: 'c',
              label: 'Bỏ ván ngay khi thấy đối thủ mạnh hơn để giữ sức',
              isCorrect: false,
              feedback: 'Được đánh với đối thủ mạnh là cơ hội học miễn phí quý giá nhất — họ sẽ chỉ thẳng điểm yếu trong lối chơi của bạn!',
            },
          ],
          explanation: 'Mẹo thực chiến: Bạn có thể bật chế độ ẩn điểm đối thủ (Zen Mode) trên Lichess/Chess.com để 100% tập trung vào chính thế cờ!',
          origin: {
            trackId: 'mindset',
            unitId: 'mindset-u2',
            lessonId: 'mindset-u2-l2',
            conceptLabel: 'Lời Khuyên & Tâm Thế • Chơi với bàn cờ',
          },
        },
      ],
    },
    {
      id: 'mindset-u2-l3',
      title: 'Bản lĩnh thép sau một nước Blunder',
      subtitle: 'Không bao giờ đầu hàng sớm — nghệ thuật "gây khó tối đa" cứu 20% ván tưởng thua',
      estimatedMin: 4,
      kind: 'lesson',
      summaryTakeaway: 'Lỡ biếu quân tuyệt đối không buông chuột ngay: chuyển sang tâm thế "gây khó tối đa", tìm bẫy hòa Pat, chiếu vĩnh viễn và đòn phản công!',
      exercises: [
        {
          id: 'mindset-u2-l3-q1',
          type: 'board-quiz',
          tag: 'Thế cờ thực chiến • Cứu cờ',
          fen: '6k1/1R6/8/8/8/7p/5q1P/7K w - - 0 1',
          orientation: 'white',
          arrows: [
            { from: 'b7', to: 'b8', brush: 'green' },
            { from: 'f2', to: 'g2', brush: 'red' },
          ],
          scenario: 'Trắng vừa mắc sai lầm mất gần hết quân — Đen hơn hẳn Hậu đấu Xe và đang dọa chiếu bí 1 nước (Qg2# hoặc Qf1#). Nhiều người sẽ bấm đầu hàng ngay!',
          prompt: 'Nếu giữ cái đầu lạnh và tìm đòn "Xe Điên" (Mad Rook), nước nào của Trắng ép Đen rơi vào bẫy Hòa Pat kinh điển?',
          options: [
            {
              id: 'a',
              label: '1. Rb8+! — Chiếu liên hoàn và sẵn sàng dâng Xe cho Đen ăn để lập tức thành Hòa Pat!',
              isCorrect: true,
              feedback: 'Đỉnh cao bản lĩnh! Vua Trắng ở h1 đã bị khóa cứng không còn nước đi, tốt h2 bị chặn bởi h3 — chỉ cần Đen ăn con Xe "điên" này là lập tức HÒA PAT!',
            },
            {
              id: 'b',
              label: 'Bấm nút Đầu Hàng (Resign) vì thua Hậu và sắp bị chiếu bí rồi',
              isCorrect: false,
              feedback: 'Đầu hàng lúc này là tự vứt đi nửa điểm vàng! Rất nhiều ván tưởng thua 100% vẫn ẩn chứa đòn hòa Pat hoặc chiếu vĩnh viễn.',
            },
            {
              id: 'c',
              label: '1. Rb2 — Chạy Xe về thủ hàng 2',
              isCorrect: false,
              feedback: 'Chơi 1.Rb2? bị Đen ăn 1...Qf1# chiếu bí ngay hoặc đổi Xe vào tàn cuộc thua trắng!',
            },
          ],
          explanation: 'Ở mọi trình độ, đối thủ khi đang thắng to thường chủ quan nhất! Không bao giờ đầu hàng khi bàn cờ còn quân có thể tạo chiếu hoặc bẫy Pat.',
          origin: {
            trackId: 'mindset',
            unitId: 'mindset-u2',
            lessonId: 'mindset-u2-l3',
            conceptLabel: 'Lời Khuyên & Tâm Thế • Bản lĩnh cứu cờ & Mad Rook',
          },
        },
        {
          id: 'mindset-u2-l3-fc1',
          type: 'flashcard',
          category: 'theory',
          front: {
            heading: '3 câu hỏi tự vấn ngay sau khi vừa lỡ tay Blunder 1 quân?',
            body: 'Thay vì tự chửi bản thân hay bấm Resign, hãy xoay trục suy nghĩ ngay lập tức.',
          },
          back: {
            heading: 'Chuyển sang "Chế độ Chiến Binh Cứu Cờ"',
            body: 'Nước Blunder đã xảy ra rồi — việc duy nhất còn kiểm soát được là nước đi tiếp theo:',
            bullets: [
              '1. Làm sao gây khó khăn tối đa để đối thủ phải tính sai? (Giữ bàn cờ phức tạp, tránh đổi quân vô ích).',
              '2. Có bẫy Chiếu vĩnh viễn, Hòa Pat, hay đòn phản công bất ngờ vào Vua địch không?',
              '3. Giữ nguyên nhịp thở bình tĩnh — đối thủ đang thắng to mới là người hay mất cảnh giác nhất!',
            ],
          },
          origin: {
            trackId: 'mindset',
            unitId: 'mindset-u2',
            lessonId: 'mindset-u2-l3',
            conceptLabel: 'Lời Khuyên & Tâm Thế • Tâm thế sau Blunder',
          },
        },
      ],
    },
  ],
};

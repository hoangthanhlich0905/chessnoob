import type { UnitDefinition } from '@models/track.types'
export default {
  id: 'mental-os-defend',
  title: 'Năm cách phòng thủ',
  lessons: [
    {
      id: 'mental-os-defend-lesson',
      title: 'Năm cách phòng thủ',
      body: [
        'Nguyên tắc: Khi bị tấn công, người chơi yếu chỉ nghĩ tới chuyện "chạy quân", vô tình để mất nhịp và bị ép chết. Người chơi mạnh luôn quét đủ 5 phương án phòng thủ theo thứ tự từ CHỦ ĐỘNG nhất xuống THỤ ĐỘNG nhất.',
        'Cách thực hiện: Quét lần lượt 5 cách: (1) Phản công mạnh hơn (dọa bí hoặc tấn công quân đắt hơn của địch); (2) Ăn thẳng quân đang tấn công; (3) Chắn đường tấn công (vô hiệu trước đòn chiếu của Mã!); (4) Tăng thêm quân bảo vệ hoặc di chuyển quân bị đánh ra ô tích cực; (5) Đổi bớt quân tấn công nguy hiểm nhất của địch.',
        'Sai lầm hay gặp: Co cụm phòng thủ thụ động (như lùi Hậu về hàng 1) trong khi có thể phản công giành lại thế chủ động hoặc ăn ngay quân tấn công đang đứng hớ hênh.',
        'Mẹo nhớ: "Phản công — Ăn luôn — Chắn đường — Chạy khéo — Đổi quân". Luôn tìm cách phòng thủ giữ được nhịp!',
      ].join('\n'),
      activities: [
        {
          type: 'board-quiz',
          prompt: 'Trong 5 cách phòng thủ, phương án nào hoàn toàn VÔ HIỆU khi Vua bị Mã chiếu?',
          options: ['Ăn quân Mã', 'Chắn đường giữa Mã và Vua', 'Chạy Vua sang ô an toàn'],
          correct: 1,
          explanation:
            'Mã nhảy qua đầu quân khác nên không thể chắn đường chiếu của Mã — bạn chỉ có thể ăn Mã hoặc di chuyển Vua.',
        },
        {
          type: 'blunder-timer',
          seconds: 8,
          fen: 'e4 e5 Bc4 Nc6 Qh5',
          candidateSan: 'Nf6',
          line: ['Qxf7#'],
          prompt: 'Nf6 có làm mất quân hoặc bị chiếu bí ngay?',
          explanation: 'Sai lầm nghiêm trọng! Nf6 đuổi Hậu nhưng bỏ mặc f7 — Trắng chiếu bí ngay bằng Qxf7#.',
          options: ['An toàn', 'Sai lầm'],
          correct: 1,
        },
        {
          type: 'tactical-puzzle',
          fen: 'e4 e5 Nf3 Nc6 Bc4 Qh4',
          line: ['Nxh4'],
          prompt: 'Đen đưa Hậu ra h4 dọa e4 và f2. Chọn phương án phòng thủ mạnh nhất trong 5 cách!',
          explanation:
            'Cách #2 (Ăn thẳng quân tấn công): Hậu Đen tự nhảy vào ô Mã f3 đang canh — Nxh4 loại bỏ mối đe dọa và thắng luôn Hậu.',
        },
      ],
    },
  ],
} satisfies UnitDefinition

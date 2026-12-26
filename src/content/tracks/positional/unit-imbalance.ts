import type { UnitDefinition } from '@models/track.types'
export default {
  id: 'positional-imbalance',
  title: 'Bảy bất đối xứng',
  lessons: [
    {
      id: 'positional-imbalance-lesson',
      title: 'Bảy bất đối xứng',
      body: [
        "Nguyên tắc: Hệ thống \"7 Bất đối xứng\" (Imbalances) của IM Jeremy Silman là la bàn chiến lược giúp bạn không bao giờ bị bí kế hoạch: mọi kế hoạch đúng trên bàn cờ đều xuất phát từ SỰ KHÁC BIỆT giữa hai bên!",
        "Cách thực hiện: Quét nhanh 7 yếu tố bất đối xứng: (1) Quân nhẹ (Tượng tốt vs Mã hay Cặp Tượng); (2) Cấu trúc tốt (tốt thông, tốt yếu); (3) Không gian; (4) Vật chất; (5) Cột mở & đường chéo trọng yếu; (6) Tốc độ phát triển; (7) Quyền chủ động & an toàn Vua. Chọn đúng 1–2 lợi thế rõ nhất của bạn để khai thác, đồng thời vô hiệu hóa lợi thế mạnh nhất của đối thủ!",
        "Sai lầm hay gặp: Lập kế hoạch theo cảm hứng (\"thích tấn công cánh Vua thì cứ đẩy tốt lên\") bất chấp bàn cờ đang cho bạn ưu thế ở cánh hậu hoặc cột mở.",
        "Mẹo nhớ: \"Đọc sự khác biệt trước khi chọn nước — Kế hoạch sinh ra từ Bất đối xứng trên bàn cờ!\"",
      ].join('\n'),
      activities: [
        {
          type: 'board-quiz',
          prompt: 'Hơn không gian nhưng quân chưa ra hết. Ưu tiên gì?',
          options: ['Đổi hết quân', 'Đẩy mọi tốt', 'Hoàn tất phát triển'],
          correct: 2,
          explanation:
            'So quân nhẹ, cấu trúc tốt, không gian, vật chất, cột và đường chéo, phát triển và quyền chủ động. Chọn điểm khác biệt có thể khai thác ngay.',
        },
        {
          type: 'compare-moves',
          fen: 'e4 e5 Nf3 Nc6 Bc4 Bc5',
          arrows: ['O-O', 'd3', 'a3'],
          prompt: 'Nước nào bảo vệ vua và đưa xe vào cuộc?',
          explanation: 'Nhập thành đưa vua tới g1 và xe ra f1.',
          options: ['O-O', 'd3', 'a3'],
          correct: 0,
        },
        {
          type: 'board-spotter',
          fen: 'e4 e5 Nf3 Nc6 Bc4 Bc5',
          prompt: 'Chạm ô vua sẽ đến sau nhập thành gần.',
          targets: ['g1'],
          explanation: 'Nhập thành đưa vua tới g1 và xe ra f1.',
        },
      ],
    },
  ],
} satisfies UnitDefinition

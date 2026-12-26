import type { UnitDefinition } from '@models/track.types'
export default {
  id: 'pawn-structures-bind',
  title: 'Gọng kìm Maróczy và các thế kín',
  lessons: [
    {
      id: 'pawn-structures-bind-lesson',
      title: 'Gọng kìm Maróczy và các thế kín',
      body: [
        "Nguyên tắc: Gọng kìm không gian (như Maróczy Bind với cặp tốt c4 + e4) bóp nghẹt đối thủ bằng cách khóa chặt ô đột phá (d5), khiến quân địch chen chúc chật chội không thở được. Tuy nhiên mọi thế gọng kìm hay thế kín (Hedgehog, Stonewall, Benoni) đều có huyệt giải phóng đặc trưng.",
        "Cách thực hiện: Nếu bạn cầm Gọng kìm Maróczy (c4–e4): giữ chặt kiểm soát d5, không để Đen dễ dàng tung ...b5 hay ...d5, từ từ tăng áp lực. Nếu bạn chơi thế Nhím (Hedgehog: tốt a6–b6–d6–e6): kiên nhẫn đặt quân sau hàng 6 rồi chờ đúng một khoảnh khắc tung đòn bật lò xo ...b5! hoặc ...d5! Trong Stonewall (d5–e6–f5): luôn cảnh giác ô yếu e5; trong Benoni: dùng đa số tốt cánh hậu đẩy ...b5 phản kích.",
        "Sai lầm hay gặp: Cầm Maróczy nhưng đổi quá nhiều quân nhẹ khiến ưu thế không gian vô nghĩa; hoặc cầm thế Nhím mà đi thụ động mãi không dám chuẩn bị đòn bật ...b5/...d5.",
        "Mẹo nhớ: \"Cầm gọng kìm → giữ quân bóp nghẹt d5; Chống gọng kìm → kiên nhẫn gom lực tung đòn giải phóng ...b5 hoặc ...d5!\"",
      ].join('\n'),
      activities: [
        {
          type: 'board-spotter',
          fen: 'e4 c5 Nf3 Nc6 d4 cxd4 Nxd4 g6 c4',
          prompt:
            'Chạm ô bị hai tốt trắng cùng giữ. Cặp tốt c4 và e4 cùng giữ ô nào?',
          targets: ['d5'],
          explanation:
            'Tốt c4 và e4 kìm d5. Trong thế Nhím, chờ …b5 hoặc …d5. Stonewall nhường e5, còn Benoni thường tranh thế chủ động ở cánh hậu bằng …b5.',
          skeleton: true,
          options: ['c5', 'd5', 'f4'],
          correct: 1,
        },
        {
          type: 'board-spotter',
          fen: 'e4 c5 Nf3 Nc6 d4 cxd4 Nxd4 g6 c4',
          prompt: 'Chạm ô bị hai tốt trắng cùng giữ.',
          targets: ['d5'],
          explanation:
            'Tốt c4 và e4 kìm d5. Trong thế Nhím, chờ …b5 hoặc …d5. Stonewall nhường e5, còn Benoni thường tranh thế chủ động ở cánh hậu bằng …b5.',
          skeleton: false,
        },
        {
          type: 'tactical-puzzle',
          line: ['c4'],
          fen: 'e4 c5 Nf3 Nc6 d4 cxd4 Nxd4 g6',
          prompt: 'Lập thế kìm Maroczy bằng một tốt cánh hậu.',
          explanation:
            'Tốt c4 phối hợp tốt e4 kìm d5. Cái giá là ô d4 và đường ra của tượng f1 cần được tính lại.',
        },
        {
          type: 'board-spotter',
          targets: ['b5'],
          fen: 'e4 c5 Nf3 Nc6 d4 cxd4 Nxd4 g6 c4 Bg7 Be3 Nf6 Nc3 O-O Be2 d6 O-O',
          prompt: 'Chạm ô đích của đòn phá bằng tốt b mà Đen cần chuẩn bị.',
          explanation:
            'Nếu mở được cánh hậu bằng b5, Đen có thể gây sức ép lên c4. Cần chuẩn bị đủ quân trước khi thí tốt.',
        },
      ],
    },
  ],
} satisfies UnitDefinition

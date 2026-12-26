import type { UnitDefinition } from '@models/track.types'
export default {
  id: 'endgames-queen',
  title: 'Tàn hậu và pháo đài',
  lessons: [
    {
      id: 'endgames-queen-lesson',
      title: 'Tàn hậu và pháo đài',
      body: [
        "Nguyên tắc: Tàn cuộc Hậu (Queen Endgames) cực kỳ sắc bén và đầy cạm bẫy chiếu vĩnh viễn: một tốt thông tiến sát hàng 7 thường quý hơn cả 2–3 tốt ở nhà, và Vua an toàn hay hở sườn quyết định toàn bộ cục diện.",
        "Cách thực hiện: (1) Chống tốt đối phương sắp phong cấp (hàng 7): dùng chuỗi chiếu ép Vua địch phải tự bước vào Ô PHONG CẤP chắn đường tốt của chính mình — mỗi lần như vậy bạn lại được miễn phí 1 nhịp kéo Vua mình áp sát! (2) Đặc biệt lưu ý: với tốt cột **a, c, f, h** ở hàng 7, bên thủ có TÀI NGUYÊN HÒA HẾT NƯỚC ĐI (bỏ mặc tốt cho Vua núp góc để nếu Hậu ăn tốt sẽ bị Stalemate — chỉ thua khi Vua bên Hậu đứng đủ gần!); (3) Luôn canh đòn chiếu chéo (cross-check) ép đổi Hậu về tàn Vua–Tốt thắng!",
        "Sai lầm hay gặp: Cố gắng ăn tốt hàng 7 ở cột c hoặc a khi Vua mình còn quá xa (dẫn tới hòa Stalemate!), hoặc chiếu bừa bãi đẩy Vua địch tới gần tốt thông giúp họ thắng nhanh hơn.",
        "Mẹo nhớ: \"Tốt cột b, d, e, g hàng 7 chống Hậu → THUA (ép Vua chắn rồi kéo Vua tới); Tốt cột a, c, f, h → có bẫy hòa Stalemate!\"",
      ].join('\n'),
      activities: [
        {
          type: 'board-quiz',
          prompt:
            'Nhóm tốt nào có tài nguyên hòa đặc biệt ở hàng bảy chống hậu?',
          options: ['b, d, e, g', 'a, c, f, h'],
          correct: 1,
          explanation:
            'Chống tốt sắp phong, dùng chiếu buộc vua chặn tốt rồi tiến vua mình. Với tốt cột a, c, f hoặc h phải tính bẫy hết nước đi. Tìm chiếu chéo để đổi hậu khi có lợi.',
        },
        {
          type: 'board-spotter',
          fen: '8/8/5K2/8/8/8/2p3Q1/2k5 w - - 0 1',
          prompt: 'Chọn ô phong cấp của Đen.',
          targets: ['c1'],
          explanation:
            'Chống tốt sắp phong, dùng chiếu buộc vua chặn tốt rồi tiến vua mình. Với tốt cột a, c, f hoặc h phải tính bẫy hết nước đi. Tìm chiếu chéo để đổi hậu khi có lợi.',
          skeleton: false,
        },
        {
          type: 'live-stockfish',
          fen: '8/8/5K2/8/8/8/2p3Q1/2k5 w - - 0 1',
          plies: 8,
          prompt: 'Giữ thế trong 4 nước hoặc chiếu bí sớm.',
          explanation: 'Đừng để mất lợi thế sau một nước sơ suất.',
        },
        {
          type: 'tactical-puzzle',
          line: ['Qg5+'],
          fen: '8/8/5K2/8/8/8/2p3Q1/2k5 w - - 0 1',
          prompt: 'Chiếu chéo bằng hậu trên cột g để buộc vua đen di chuyển.',
          explanation:
            'Đường chéo g5–f4–e3–d2–c1 đưa vua đen vào thế bị chiếu. Trước tốt c, luôn kiểm tra khả năng hết nước đi.',
        },
      ],
    },
  ],
} satisfies UnitDefinition

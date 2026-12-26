import type { UnitDefinition } from '@models/track.types'
export default {
  id: 'mental-os-forcing',
  title: 'Chiếu, ăn, dọa',
  lessons: [
    {
      id: 'mental-os-forcing-lesson',
      title: 'Chiếu, ăn, dọa',
      body: [
        'Nguyên tắc: Não người không thể tính hàng trăm nhánh như Stockfish, nên đại kiện tướng dùng bộ lọc CCT — Checks (Chiếu), Captures (Ăn quân), Threats (Đe dọa) — để thu hẹp ngay 90% nhiễu trên bàn cờ.',
        'Cách thực hiện: Luôn quét theo đúng thứ tự ép buộc giảm dần: (1) Mọi nước CHIẾU trước (kể cả nước chiếu nhìn có vẻ "điên" như thí Hậu/Tượng!), vì đối thủ chỉ còn 1–3 cách đáp; (2) Mọi nước ĂN QUÂN; (3) Các nước ĐE DỌA trực tiếp (dọa bí, tấn công Hậu/Xe, mở đường ghim).',
        'Sai lầm hay gặp: Loại bỏ ngay một nước chiếu thí quân chỉ vì phản xạ "ăn vào đó thì mất quân" mà chưa tính tiếp nước thứ 2 và thứ 3 sau khi Vua đối phương bị kéo ra.',
        'Mẹo nhớ: "Chiếu trước — Ăn sau — Đe dọa cuối". Đừng bỏ sót nước chiếu nào dù nhìn hơi lạ mắt!',
      ].join('\n'),
      activities: [
        {
          type: 'board-quiz',
          prompt: 'Tại sao quy trình CCT luôn yêu cầu xét mọi nước chiếu đầu tiên?',
          options: [
            'Vì mọi nước chiếu đều có lợi',
            'Vì Vua đối thủ luôn bắt buộc phải chạy',
            'Vì nước chiếu giới hạn cực mạnh các cách trả lời của đối thủ, giúp tính biến sâu và chính xác hơn',
          ],
          correct: 2,
          explanation:
            'Nước chiếu là nước ép buộc mạnh nhất — đối thủ không kịp phản công nơi khác, giúp cây tính biến gọn lại còn rất ít nhánh.',
        },
        {
          type: 'blunder-timer',
          seconds: 8,
          fen: 'e4 e5 Nf3',
          candidateSan: 'Nc6',
          line: [],
          prompt: 'Nc6 có làm mất quân hoặc bị chiếu bí ngay?',
          explanation: 'An toàn! Mã c6 phát triển quân chuẩn mực và bảo vệ vững chắc tốt e5.',
          options: ['An toàn', 'Sai lầm'],
          correct: 0,
        },
        {
          type: 'tactical-puzzle',
          fen: 'r3r1k1/ppq2ppp/2n5/4N3/2B5/5Q2/PPP2PPP/R5K1 w - - 0 1',
          line: ['Bxf7+', 'Kh8', 'Ng6+', 'hxg6', 'Qh3#'],
          prompt: 'Áp dụng CCT (Chiếu liên tiếp): Tung chuỗi 3 nước chiếu buộc chiếu bí ngay!',
          explanation:
            'Bxf7+ (chiếu 1) ép Kh8, Ng6+ (chiếu thí Mã mở cột h) buộc hxg6, và Qh3# kết liễu không thể cản!',
        },
      ],
    },
  ],
} satisfies UnitDefinition

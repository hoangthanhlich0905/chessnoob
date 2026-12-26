import type { UnitDefinition } from '@models/track.types'
export default {
  id: 'endgames-minor',
  title: 'Tàn quân nhẹ',
  lessons: [
    {
      id: 'endgames-minor-lesson',
      title: 'Tàn quân nhẹ',
      body: [
        "Nguyên tắc: Ở tàn cuộc quân nhẹ (Tượng, Mã), giá trị quân biến đổi dữ dội theo cấu trúc tốt. Hiểu rõ điểm mạnh/yếu cốt lõi của Tượng và Mã giúp bạn tránh những thế thua ngớ ngẩn và cứu được những ván tưởng chừng đã chết.",
        "Cách thực hiện: (1) Tượng mạnh khi bàn cờ MỞ có tốt ở hai cánh; Mã mạnh khi thế cờ KÍN có mục tiêu cố định gần nhau và nhiều ô tiền đồn; (2) Gặp thế Tốt biên (a/h) + Tượng KHÔNG cùng màu ô phong cấp (ví dụ tốt a8 ô trắng nhưng Tượng đi ô đen), bên thủ chỉ cần chạy Vua vào góc a8 là HÒA CỨNG bất kể hơn Tượng; (3) Khi đánh Tượng cùng màu, đặt tốt mình ở ô KHÁC MÀU Tượng để Tượng cơ động tối đa và không làm mồi cho Tượng địch.",
        "Sai lầm hay gặp: Cố giữ tốt biên với Tượng sai màu mà quên chặn Vua đối phương chạy vào góc, hoặc để toàn bộ tốt mình đứng cùng màu ô với Tượng địch để nó ăn sạch từng quân một.",
        "Mẹo nhớ: \"Tốt biên + Tượng sai màu ô góc → Vua thủ vào góc là hòa tuyệt đối!\"",
      ].join('\n'),
      activities: [
        {
          type: 'board-quiz',
          prompt: 'Tốt a trắng cần tượng màu nào để kiểm soát a8?',
          options: ['Đen', 'Trắng'],
          correct: 1,
          explanation:
            'Tượng thích hai cánh mở, mã thích mục tiêu cố định gần nhau. Nếu chỉ còn tốt biên và tượng sai màu ô phong cấp, vua thủ đến góc kịp thường giữ hòa.',
        },
        {
          type: 'board-spotter',
          fen: 'k7/P7/2K5/8/8/8/3B4/8 w - - 0 1',
          prompt: 'Tượng cần kiểm soát ô phong cấp nào?',
          targets: ['a8'],
          explanation:
            'Tượng thích hai cánh mở, mã thích mục tiêu cố định gần nhau. Nếu chỉ còn tốt biên và tượng sai màu ô phong cấp, vua thủ đến góc kịp thường giữ hòa.',
          skeleton: false,
        },
        {
          type: 'live-stockfish',
          fen: 'k7/P7/2K5/8/8/8/3B4/8 w - - 0 1',
          plies: 8,
          prompt: 'Giữ thế trong 4 nước hoặc chiếu bí sớm.',
          explanation: 'Đừng để mất lợi thế sau một nước sơ suất.',
        },
        {
          type: 'tactical-puzzle',
          line: ['Ka8'],
          fen: '1k6/8/P1K5/8/3B4/8/8/8 b - - 0 1',
          prompt: 'Tượng trắng đi ô đen. Đưa vua vào góc phong cấp khác màu.',
          explanation:
            'Ô a8 màu sáng. Khi vua đứng đó, tượng ô đen không thể chiếu đuổi.',
        },
      ],
    },
  ],
} satisfies UnitDefinition

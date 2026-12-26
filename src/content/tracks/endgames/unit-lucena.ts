import type { UnitDefinition } from '@models/track.types'
export default {
  id: 'endgames-lucena',
  title: 'Philidor và cầu Lucena',
  lessons: [
    {
      id: 'endgames-lucena-lesson',
      title: 'Philidor và cầu Lucena',
      body: [
        "Nguyên tắc: Tàn cuộc Xe chiếm tới gần 50% tổng số tàn cuộc thực chiến — và hai thế cờ BẮT BUỘC PHẢI THUỘC NẰM LÒNG như bảng cửu chương để vượt mốc 1800–2000 là PHÒNG THỦ PHILIDOR (cứu hòa) và XÂY CẦU LUCENA (chốt hạ thắng).",
        "Cách thực hiện: (1) PHILIDOR (bên thủ kém 1 tốt): đặt Xe ngay trên HÀNG 6 (hàng 3 nếu cầm Trắng) chặn không cho Vua địch bước lên; ngay khi đối thủ đẩy tốt lên hàng 6, lập tức kéo Xe ra phía sau hàng 1 chiếu liên tục từ sau lưng (Vua địch hết chỗ núp → hòa 100%!). (2) LUCENA (bên thắng đã đưa Vua vào ô phong cấp trước tốt hàng 7): cắt Vua địch xa ít nhất 2 cột, đưa Xe lên HÀNG 4 (Rd4!) để khi Vua mình bước ra khỏi ô phong cấp và bị Xe địch chiếu sau lưng, Xe hàng 4 lập tức chắn ngang \"xây cầu\" dứt điểm!",
        "Sai lầm hay gặp: Thủ Philidor nhưng lại co Xe về hàng đáy quá sớm để Vua địch lên hàng 6 (dính thua!), hoặc có thế Lucena thắng 100% nhưng không biết đưa Xe lên hàng 4 xây cầu nên bị chiếu lặp mãi không ra được Vua.",
        "Mẹo nhớ: \"Philidor: Giữ hàng 6, tốt lên 6 thì lùi xuống hàng 1 chiếu sau lưng! Lucena: Đưa Xe lên HÀNG 4 xây cầu che chiếu!\"",
      ].join('\n'),
      activities: [
        {
          type: 'board-quiz',
          prompt: 'Xe Trắng xây cầu Lucena thường dùng hàng nào?',
          options: ['Hàng tư', 'Hàng một', 'Hàng tám'],
          correct: 0,
          explanation:
            'Bên thủ trong Philidor dùng xe chặn hàng sáu đến khi tốt tiến rồi chiếu sau lưng. Bên thắng trong Lucena cắt vua, đưa xe tới hàng tư để che chiếu khi vua rời ô phong cấp.',
        },
        {
          type: 'board-spotter',
          fen: '2K5/2P2k2/8/8/8/8/r7/3R4 w - - 0 1',
          prompt: 'Chạm ô trên cột d để xe xây cầu.',
          targets: ['d4'],
          explanation:
            'Bên thủ trong Philidor dùng xe chặn hàng sáu đến khi tốt tiến rồi chiếu sau lưng. Bên thắng trong Lucena cắt vua, đưa xe tới hàng tư để che chiếu khi vua rời ô phong cấp.',
          skeleton: false,
        },
        {
          type: 'live-stockfish',
          fen: '2K5/2P2k2/8/8/8/8/r7/3R4 w - - 0 1',
          plies: 8,
          prompt: 'Giữ thế trong 4 nước hoặc chiếu bí sớm.',
          explanation: 'Đừng để mất lợi thế sau một nước sơ suất.',
        },
        {
          type: 'tactical-puzzle',
          line: ['Rd4'],
          fen: '2K5/2P2k2/8/8/8/8/r7/3R4 w - - 0 1',
          prompt: 'Đưa xe lên hàng tư, vẫn giữ cột d.',
          explanation:
            'Xe chuẩn bị che chiếu ngang khi vua rời c8. Vua đen chưa thể vượt qua cột d.',
        },
        {
          type: 'tactical-puzzle',
          line: ['Rc4'],
          fen: '8/2P2k2/8/2K5/3R4/8/8/2r5 w - - 0 1',
          prompt:
            'Xe đen đang chiếu từ phía sau. Xây nhịp cầu cuối cùng, vẫn giữ tốt c7.',
          explanation:
            'Nếu xe đen bắt xe c4 thì vua bắt lại. Tốt c7 chỉ còn cách ô phong cấp một bước.',
        },
      ],
    },
  ],
} satisfies UnitDefinition

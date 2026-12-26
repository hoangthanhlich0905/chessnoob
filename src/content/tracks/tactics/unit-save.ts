import type { UnitDefinition } from '@models/track.types'
export default {
  id: 'tactics-save',
  title: 'Bẫy hòa và phản ghim',
  lessons: [
    {
      id: 'tactics-save-lesson',
      title: 'Bẫy hòa và phản ghim',
      body: [
        'Nguyên tắc: Người chơi 1500 thua ngay khi mất một quân, còn người chơi 2000+ cứu được rất nhiều nửa điểm (thậm chí lật kèo) nhờ 3 tài nguyên sinh tồn: Bẫy hòa hết nước đi (Stalemate Swindle), Chiếu vĩnh viễn (Perpetual Check) và Phản công phòng thủ chủ động (Counter-threat Defense).',
        'Cách thực hiện: Khi kém nặng vật chất và Vua mình đã kẹt cứng không còn ô chạy, hãy tìm cách "đổ bỏ" quân cơ động cuối cùng bằng nước chiếu (Mad Rook / Mad Queen) để ép hòa hết nước đi. Nếu Vua đối phương hở sườn, ưu tiên đưa Hậu vào chiếu lặp vô hạn. Khi bị tấn công một quân, luôn tìm nước vừa giữ quân đó vừa tạo đe dọa chiếu bí ngược.',
        'Sai lầm hay gặp: Đầu hàng sớm trong thế kém chất, hoặc lui quân phòng thủ thụ động để đối thủ thoải mái siết cổ mà không tạo bất kỳ mối đe dọa phản công nào.',
        'Mẹo nhớ: Kém quân chưa chắc thua — luôn soi 3 phao cứu sinh: Chiếu vĩnh viễn, Thí quân cầu hòa hết nước, và Nước phòng thủ kèm dọa bí.',
      ].join('\n'),
      activities: [
        {
          type: 'board-quiz',
          prompt:
            'Đến lượt Đen đi: Vua Đen không bị chiếu nhưng cả Vua lẫn mọi quân khác đều không còn nước hợp lệ. Kết quả ván đấu là gì?',
          options: ['Hòa cờ (Stalemate)', 'Đen thua ngay', 'Trắng thua'],
          correct: 0,
          explanation:
            'Hòa do hết nước đi (Stalemate) xảy ra khi bên tới lượt không bị chiếu nhưng không có bất kỳ nước đi hợp lệ nào — đây là vũ khí cứu thua cực mạnh khi kém quân.',
        },
        {
          type: 'board-spotter',
          fen: '7k/5K2/6Q1/8/8/8/8/8 b - - 0 1',
          prompt: 'Chạm Vua đang bị kẹt hết nước đi nhưng không bị chiếu.',
          targets: ['h8'],
          explanation:
            'Vua Đen ở h8 không bị chiếu, nhưng cả g8, g7 và h7 đều bị kiểm soát — thế hòa hết nước đi điển hình.',
          skeleton: false,
        },
        {
          type: 'tactical-puzzle',
          fen: '7k/6p1/6p1/8/8/7p/1r3q1P/R6K w - - 0 1',
          line: ['Ra8+', 'Kh7', 'Rh8+'],
          prompt: 'Bẫy hòa hết nước đi (Mad Rook): Trắng sắp bị chiếu bí, hãy thí Xe để ép hòa!',
          explanation:
            'Ra8+ Kh7 Rh8+! Vua Đen bắt buộc ăn Kxh8, để lại Vua Trắng ở h1 và tốt h2 hoàn toàn hết nước đi hợp lệ — cứu hòa ngoạn mục.',
        },
        {
          type: 'tactical-puzzle',
          fen: 'r4rk1/5p1p/7Q/8/8/8/q5PP/7K w - - 0 1',
          line: ['Qg5+', 'Kh8', 'Qf6+'],
          prompt: 'Chiếu vĩnh viễn (Perpetual Check): Trắng kém hai Xe nhưng Vua Đen thiếu tốt g7. Cứu hòa ngay!',
          explanation:
            'Qg5+ buộc Kh8 (Rf8 đã chắn f8), rồi Qf6+ buộc Kg8 lặp lại vô hạn. Không để Đen kịp đưa quân về bảo vệ.',
        },
        {
          type: 'tactical-puzzle',
          fen: '4r1k1/5ppp/8/2p5/8/4Q2P/1B2rPP1/6K1 w - - 0 1',
          line: ['Qc3'],
          prompt: 'Phòng thủ kèm phản đòn: Tượng b2 đang bị Xe e2 tấn công. Chọn nước vừa giữ Tượng vừa dọa bí!',
          explanation:
            'Qc3 vừa bảo vệ chắc chắn Tượng b2, vừa ghép pháo với Tượng dọa Qxg7# khiến Đen phải lập tức co về thủ (tránh mất Tượng hoặc bị phản công).',
        },
      ],
    },
  ],
} satisfies UnitDefinition

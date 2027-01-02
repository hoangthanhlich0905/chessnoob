import type { UnitDefinition } from '@models/track.types'

export default {
  id: 'italian-w-middlegame',
  title: 'Chiến thuật, Tàn cuộc & Thực chiến Ý',
  lessons: [
    {
      id: 'italian-w-tac-drill',
      title: 'Đòn chiến thuật đặc sản Khai cuộc Ý',
      body: [
        'Nguyên tắc: Học khai cuộc mà chỉ nhớ 6 nước đầu thì vẫn dễ hòa hoặc thua ở trung cuộc — bạn cần nhìn ra ngay các mô-típ chiến thuật lặp đi lặp lại trong Khai cuộc Ý.',
        'Cách thực hiện: 4 mô-típ chiến thuật bắt buộc phải thành phản xạ: (1) Đòn hy sinh Nxh6 phá thành khi Mã đã cắm f5; (2) Đòn Bxf7+ trừng phạt khi Đen bỏ ngỏ đường chéo (…Nb6?? hoặc tham ăn Xe a1); (3) Đòn thí Hậu Légal chiếu bí Nd5# khi Đen ham ghim Mã f3.',
        'Sai lầm hay gặp: Thấy thế cờ quen nhưng lại rút quân phòng thủ thụ động, bỏ lỡ thời khắc tung đòn kết liễu.',
        'Mẹo nhớ: "Luôn quét 3 mục tiêu vàng của Khai cuộc Ý: f7 – h6 – cột e mở!"',
      ].join('\n'),
      activities: [
        {
          type: 'tactical-puzzle',
          fen: 'e4 e5 Nf3 Nc6 Bc4 Bc5 c3 Nf6 d3 d6 O-O a6 Bb3 Ba7 Re1 O-O h3 h6 Nbd2 Re8 Nf1 Bb6 Ng3 Be6 Bxe6 Rxe6 Nf5 Kh7 N3h4 g6',
          side: 'white',
          line: ['Nxh6', 'Qd7', 'Ng4'],
          prompt:
            'Mô-típ 1 (Cánh Vua): Đen vừa đẩy …g6 định đuổi Mã f5. Phá tung lá chắn tốt quanh Vua Đen!',
          explanation:
            'Nxh6! ăn gọn tốt bảo vệ Vua, sau …Qd7 thì Ng4 tiếp tục khống chế toàn bộ ô yếu cánh Vua Đen với ưu thế áp đảo.',
        },
        {
          type: 'tactical-puzzle',
          fen: 'e4 e5 Nf3 Nc6 Bc4 Bc5 c3 Nf6 d4 exd4 cxd4 Bb4+ Bd2 Bxd2+ Nbxd2 d5 exd5 Nxd5 Qb3 Nb6',
          side: 'white',
          line: ['Bxf7+', 'Kf8', 'O-O'],
          prompt:
            'Mô-típ 2 (Điểm yếu f7): Đen vội rút Mã …Nb6 để tránh Qb3 nhưng bỏ ngỏ hoàn toàn ô f7. Trừng phạt ngay!',
          explanation:
            'Bxf7+! đoạt tốt quan trọng nhất, tước quyền nhập thành của Vua Đen, sau đó O-O đưa Xe f1 vào trận với thế công vượt trội.',
        },
        {
          type: 'tactical-puzzle',
          fen: 'e4 e5 Nf3 Nc6 Bc4 Bc5 c3 Nf6 d4 exd4 cxd4 Bb4+ Nc3 Nxe4 O-O Nxc3 bxc3 Bxc3 Qb3 Bxa1',
          side: 'white',
          line: ['Bxf7+', 'Kf8', 'Bg5'],
          prompt:
            'Mô-típ 3 (Gambit Greco): Đen tham ăn Xe góc a1. Tung hai nước liên tiếp kéo Vua Đen vào thế kẹt và ghim Hậu!',
          explanation:
            'Bxf7+! Kf8 Bg5! chặn đường thoát Vua và tấn công Hậu d8 — dù kém Xe nhưng toàn bộ quân Trắng đã vây kín Vua Đen.',
        },
        {
          type: 'tactical-puzzle',
          fen: 'e4 e5 Nf3 Nc6 Bc4 d6 Nc3 Bg4 h3 Bh5 Nxe5 Bxd1',
          side: 'white',
          line: ['Bxf7+', 'Ke7', 'Nd5#'],
          prompt:
            'Mô-típ 4 (Chiếu bí Légal): Đen cắn câu ăn Hậu d1. Kết liễu Vua Đen trong 2 nước!',
          explanation:
            'Bxf7+ Ke7 Nd5# — đòn chiếu bí kinh điển nhất lịch sử Khai cuộc Ý chứng minh sức mạnh chết người của Tượng c4 + cặp Mã!',
        },
      ],
    },
    {
      id: 'italian-w-endgame',
      title: 'Chuyển đổi Tàn cuộc có lợi từ Khai cuộc Ý',
      body: [
        'Nguyên tắc: Rất nhiều ván Khai cuộc Ý hiện đại (Giuoco Pianissimo) không kết thúc bằng chiếu bí ở nước 20 mà chuyển sang tàn cuộc nơi Trắng ép đối thủ nhờ cấu trúc tốt sạch hơn và Tượng cơ động hơn.',
        'Cách thực hiện: Trước khi đổi Hậu hay đổi Tượng vào tàn cuộc, kiểm tra 3 câu hỏi: (1) Đen có tốt chồng hoặc tốt cô lập (như c6, d5) để bạn nhắm đánh lâu dài không? (2) Tượng Ý ô sáng của bạn có đứng thoáng ngoài chuỗi tốt không? (3) Bạn có chiếm được không gian cánh Hậu bằng b4–a5 để cố định tốt yếu đối thủ không?',
        'Sai lầm hay gặp: Đổi hết quân khi mình đang giữ ưu thế không gian hoặc đổi mất Tượng mạnh lấy Mã yếu của Đen làm ván cờ hòa nhạt.',
        'Mẹo nhớ: "Đổi quân khi nó làm lộ điểm yếu tốt của Đen — giữ Tượng Ý khi bàn cờ còn tốt ở cả hai cánh!"',
      ].join('\n'),
      activities: [
        {
          type: 'board-quiz',
          fen: 'e4 e5 Nf3 Nc6 Bc4 Bc5 d3 d6 Be3 Bxe3 fxe3 Nf6 O-O O-O Nc3 Be6 Nd5 Bxd5 exd5 Ne7 e4 c6 dxc6 bxc6 Bb3 d5 exd5 cxd5 Nxe5 Qd6 d4 Nc6 Nxc6 Qxc6 Qf3 Rad8 Rae1 Rfe8 Rxe8+ Rxe8 c3 Qd6 Bc2 Qe6',
          side: 'white',
          prompt:
            'Hai bên đã đổi một đôi Xe trong thế cờ Ý. Tại sao Trắng ưu thế rõ rệt khi kéo dài ván đấu sang tàn cuộc?',
          options: [
            'Trắng có đa số tốt cánh Hậu gọn gàng (a2–b2–c3), Tượng c2 kiểm soát cả hai cánh trong khi Đen có tốt cô lập d5 và cánh Hậu mỏng',
            'Vì Trắng đang hơn hẳn một quân Xe',
            'Vì Vua Đen sắp bị chiếu bí ở nước tiếp theo',
          ],
          correct: 0,
          explanation:
            'Tàn cuộc Khai cuộc Ý thắng nhờ lợi thế cấu trúc bền bỉ: giữ tốt d5 Đen làm mục tiêu và dùng đa số tốt cánh hậu đẩy b4–a4 tạo tốt thông.',
        },
        {
          type: 'compare-moves',
          fen: 'e4 e5 Nf3 Nc6 Bc4 Bc5 d3 d6 Be3 Bxe3 fxe3 Nf6 O-O O-O Nc3 Be6 Nd5 Bxd5 exd5 Ne7 e4 c6 dxc6 bxc6 Bb3 d5 exd5 cxd5 Nxe5 Qd6 d4 Nc6 Nxc6 Qxc6 Qf3 Rad8 Rae1 Rfe8 Rxe8+ Rxe8 c3 Qd6 Bc2 Qe6',
          side: 'white',
          arrows: ['b4', 'Qf4', 'Kh1'],
          prompt:
            'Trắng có đa số tốt cánh Hậu 3 đánh 2. Chọn nước tiến tốt chủ động nhất để giành không gian cánh Hậu và mở đường tạo tốt thông!',
          options: ['b4', 'Qf4', 'Kh1'],
          correct: 0,
          explanation:
            'b4! (Stockfish #1) lập tức khởi động đa số tốt cánh Hậu, kiểm soát c5 và chuẩn bị b5/a4 gây áp lực không ngừng lên cánh Hậu Đen.',
        },
        {
          type: 'board-spotter',
          fen: 'e4 e5 Nf3 Nc6 Bc4 Bc5 d3 d6 Be3 Bxe3 fxe3 Nf6 O-O O-O Nc3 Be6 Nd5 Bxd5 exd5 Ne7 e4 c6 dxc6 bxc6 Bb3 d5 exd5 cxd5 Nxe5 Qd6 d4 Nc6 Nxc6 Qxc6 Qf3 Rad8 Rae1 Rfe8 Rxe8+ Rxe8 c3 Qd6 Bc2 Qe6',
          side: 'white',
          prompt:
            'Chạm vào quân tốt trung tâm cô lập của Đen đang trở thành mục tiêu dài hạn trong tàn cuộc.',
          targets: ['d5'],
          explanation:
            'Tốt d5 không còn tốt c hay tốt e bên cạnh che chắn — quân Đen buộc phải đứng thụ động để bảo vệ nó trong suốt trung–tàn cuộc.',
        },
        {
          type: 'live-stockfish',
          fen: 'e4 e5 Nf3 Nc6 Bc4 Bc5 d3 d6 Be3 Bxe3 fxe3 Nf6 O-O O-O Nc3 Be6 Nd5 Bxd5 exd5 Ne7 e4 c6 dxc6 bxc6 Bb3 d5 exd5 cxd5 Nxe5 Qd6 d4 Nc6 Nxc6 Qxc6 Qf3 Rad8 Rae1 Rfe8 Rxe8+ Rxe8 c3 Qd6 Bc2 Qe6',
          side: 'white',
          plies: 6,
          prompt:
            'Đấu thực chiến 6 nước với Stockfish: giữ lợi thế cấu trúc tốt, tránh đổi quân vội và đẩy đa số tốt cánh Hậu!',
          explanation:
            'Rất tốt! Khi chơi tàn cuộc từ Khai cuộc Ý, hãy kiên nhẫn đẩy đa số tốt cánh Hậu (b4–a4) và giữ áp lực lên điểm yếu d5.',
        },
      ],
    },
    {
      id: 'italian-w-gm-carlsen',
      title: 'Ván mẫu Đại kiện tướng: Carlsen ép sân Khai cuộc Ý',
      body: [
        'Nguyên tắc: Cách nhanh nhất để hiểu "sau nước 10 của Khai cuộc Ý làm gì tiếp?" là trực tiếp đi lại và tự đoán nước ở các bước ngoặt của một ván đấu Đại kiện tướng.',
        'Tư duy thực chiến: Trong ván Carlsen – Caruana (2025), bạn sẽ thấy trọn vẹn nghệ thuật chuyển từ hình cờ Ý cơ bản sang trung cuộc: đóng trung tâm d5 khi có lợi, cố định cánh Hậu bằng a4, đổi Tượng xấu lấy quân bảo vệ của Đen, rồi tung đòn phá f4 mở cột f công thành Vua!',
        'Cách thực hiện: Ở mỗi bước dừng, dừng lại 10 giây tự hỏi: quân nào đang xấu nhất? đối thủ dọa gì? có đòn phá tốt nào không? rồi mới đi nước trên bàn cờ.',
        'Mẹo nhớ: "Đọc kế hoạch đằng sau nước đi của GM — đừng chỉ nhớ từng nước rời rạc!"',
      ].join('\n'),
      activities: [
        {
          type: 'board-quiz',
          fen: 'e4 e5 Nf3 Nc6 Bc4 d6 O-O Be7 d4 Nf6 d5 Nb8 Nc3 O-O a4 a5 h3',
          side: 'white',
          prompt:
            'Khi trung tâm đã khóa bởi d5–e4 vs d6–e5 và cánh Hậu cố định bởi a4–a5, Trắng thường mở mặt trận quyết định ở đâu?',
          options: [
            'Chuẩn bị đẩy f4 bên cánh Vua để mở cột f cho Xe tấn công thành Vua Đen',
            'Đẩy b3 rồi giữ nguyên toàn bộ quân phòng thủ',
            'Đưa Vua đi bộ sang cánh Hậu',
          ],
          correct: 0,
          explanation:
            'Khi cánh Hậu đã khóa (a4–a5) và trung tâm ổn định (d5–e4), đòn phá f4 chính là chìa khóa mở cột f cho đôi Xe Trắng xung trận!',
        },
        {
          type: 'guess-move',
          fen: 'rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1',
          side: 'white',
          prompt: 'Đoán nước trung cuộc: Carlsen – Caruana (2025)',
          explanation:
            'Tuyệt vời! Bạn vừa đi qua đúng mạch tư duy từ Khai cuộc Ý sang trung cuộc: khóa trung tâm d5 → cố định a4 → mở cột f bằng f4 → tràn Xe f7 kết liễu!',
          line: [
            'e4',
            'e5',
            'Nf3',
            'Nc6',
            'Bc4',
            'd6',
            'O-O',
            'Be7',
            'd4',
            'Nf6',
            'd5',
            'Nb8',
            'Nc3',
            'O-O',
            'a4',
            'a5',
            'h3',
            'Na6',
            'Be3',
            'Nd7',
            'Qe2',
            'Ndc5',
            'Nd2',
            'Bg5',
            'Bxa6',
            'Bxe3',
            'Qxe3',
            'Nxa6',
            'f4',
            'exf4',
            'Rxf4',
            'Nb4',
            'Rc1',
            'Qg5',
            'Nf3',
            'Qh6',
            'Nd4',
            'Bd7',
            'Rcf1',
            'c5',
            'Ndb5',
            'Nxc2',
            'Qf2',
            'Bxb5',
            'Nxb5',
            'Nd4',
            'Rxf7',
          ],
          decisions: [10, 14, 24, 28, 34, 38, 46],
        },
      ],
    },
    {
      id: 'italian-w-spar-italian',
      title: 'Thực chiến Trung cuộc Khai cuộc Ý với Stockfish',
      body: [
        'Nguyên tắc: Học thuộc biến và giải bài tập chỉ là bước đệm — muốn không bị "đứng hình sau nước 10" ngoài thực chiến, bạn phải tự cầm quân điều khiển kế hoạch trước máy cờ.',
        'Lưu ý thực chiến: Ngay khi hết lý thuyết Khai cuộc Ý, luôn chạy nhanh 4 câu hỏi: (1) Tượng Ý đã có chỗ trốn b3/c2 chưa? (2) Đen có dọa …d5 hay …Bg4 không? (3) Mã b1 đã đi sang cánh Vua (Nbd2–f1–g3) hay trung tâm chưa? (4) Có thể đẩy d4 phá trung tâm hay cắm Nf5 chưa?',
        'Cách thực hiện: Đấu trực tiếp 2 thế trung cuộc tiêu biểu nhất của Khai cuộc Ý — một thế chậm (Giuoco Pianissimo) và một thế mở (Giuoco Piano sau c3–d4).',
        'Mẹo nhớ: "Hết nước khai cuộc → Chạy ngay 4 câu hỏi: An toàn Tượng Ý · Ngăn …d5 · Cải thiện Mã · Chọn mũi phá d4 hoặc f5!"',
      ].join('\n'),
      activities: [
        {
          type: 'board-quiz',
          fen: 'e4 e5 Nf3 Nc6 Bc4 Bc5 c3 Nf6 d3 d6 O-O a6 Bb3 Ba7 Re1 O-O h3 h6 Nbd2 Re8 Nf1 Bb6 Ng3',
          side: 'white',
          prompt:
            'Bạn vừa hoàn tất xong 12 nước đầu của Giuoco Pianissimo. Kế hoạch thực chiến hợp lý nhất trong 3–4 nước tới là gì?',
          options: [
            'Hoàn tất phát triển Tượng c1 (Be3), chuẩn bị chiếm f5 bằng Nf5 hoặc đẩy d4 mở trung tâm khi thuận lợi',
            'Chạy Vua sang cánh Hậu ngay lập tức',
            'Đẩy tất cả tốt g4–h4–f4 cùng lúc bỏ mặc trung tâm',
          ],
          correct: 0,
          explanation:
            'Ở thế cờ cân bằng năng động này, Be3 nối hai Xe, sẵn sàng kiểm soát f5 và chuẩn bị d4 đúng nhịp là lối đánh chuẩn Đại kiện tướng.',
        },
        {
          type: 'live-stockfish',
          fen: 'e4 e5 Nf3 Nc6 Bc4 Bc5 c3 Nf6 d3 d6 O-O a6 Bb3 Ba7 Re1 O-O h3 h6 Nbd2 Re8 Nf1 Bb6 Ng3',
          side: 'white',
          plies: 8,
          prompt:
            'Thực chiến 1 (Giuoco Pianissimo): Tự cầm Trắng đánh 8 nước trung cuộc với Stockfish — triển khai Be3, giữ trung tâm và tìm cơ hội đánh f5 hoặc d4!',
          explanation:
            'Tuyệt vời! Bạn đã thực hành chuyển nhịp mượt mà từ thế Ý chậm sang trung cuộc chủ động.',
        },
        {
          type: 'live-stockfish',
          fen: 'e4 e5 Nf3 Nc6 Bc4 Bc5 c3 Nf6 d4 exd4 cxd4 Bb4+ Bd2 Bxd2+ Nbxd2 d5 exd5 Nxd5 Qb3 Nce7 O-O O-O Rfe1',
          side: 'white',
          plies: 8,
          prompt:
            'Thực chiến 2 (Giuoco Piano trung tâm mở): Đánh 8 nước với Stockfish — tận dụng cột mở e, gây sức ép lên b7/d5 và phối hợp đôi Xe!',
          explanation:
            'Xuất sắc! Bạn đã biết cách biến lợi thế phát triển sau c3–d4 thành sức ép thực tế ở trung cuộc.',
        },
      ],
    },
  ],
} satisfies UnitDefinition

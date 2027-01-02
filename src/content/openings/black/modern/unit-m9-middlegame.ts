import type { UnitDefinition } from '@models/track.types'

export default {
  id: 'modern-b-middlegame',
  title: 'Chiến thuật, Tàn cuộc & Thực chiến 1…g6',
  lessons: [
    {
      id: 'modern-b-tac-drill',
      title: 'Đòn chiến thuật đặc sản Phòng thủ Hiện đại',
      body: [
        'Nguyên tắc: Nhường trung tâm ở nước 1–3 là để tạo ra những đòn phản công chiến thuật bùng nổ ở nước 6–15 khi Tượng Rồng g7 và cặp tốt cánh Hậu đồng loạt khai hỏa!',
        'Cách thực hiện: Thành thạo 4 mô-típ chiến thuật thương hiệu của Phòng thủ Hiện đại: (1) Bẫy bắt trọn Hậu Trắng …Nxh6! khi Trắng đi Bh6??–Qxh6?? quên Mã g8; (2) Đòn kép cánh Hậu …c4–…b4 phá sập trung tâm e4; (3) Đòn phá tốt …c4! đánh lạc hướng Tượng d3 ăn gọn e4 trong Pterodactyl; (4) Cú chĩa trung tâm …d5! sau …Nxe4 chống 4. Bc4.',
        'Sai lầm hay gặp: Chơi quá rụt rè chỉ lo phòng thủ mà bỏ lỡ đòn phản công khi Trắng vừa dồn quân tiến lên quá cao.',
        'Mẹo nhớ: "Canh Mã g8 giữ h6 · Thấy c3–d3 quá tải tung …c4/…b4 · Thấy Bc4 + Nc3 kiểm tra ngay …Nxe4 + …d5!"',
      ].join('\n'),
      activities: [
        {
          type: 'tactical-puzzle',
          fen: 'e4 g6 d4 Bg7 Nc3 d6 Be3 a6 Qd2 Nd7 Bh6 Bxh6 Qxh6',
          side: 'black',
          line: ['Nxh6'],
          prompt:
            'Mô-típ 1 (Bẫy trì hoãn …Nf6): Trắng tự động ăn lại Qxh6 theo thói quen chống Pirc mà quên mất Mã g8 của bạn! Chớp ngay phần thưởng lớn nhất!',
          explanation:
            '7…Nxh6! (+651 cp!) ăn trọn Hậu Trắng — minh chứng sống động nhất vì sao Phòng thủ Hiện đại không đi …Nf6 sớm!',
        },
        {
          type: 'tactical-puzzle',
          fen: 'e4 g6 d4 Bg7 Nc3 d6 Be3 a6 Qd2 b5 Nf3 Bb7 Bd3 Nd7 O-O-O Rc8 h4 c5 d5 c4 Be2',
          side: 'black',
          line: ['b4', 'Na4', 'Qa5'],
          prompt:
            'Mô-típ 2 (Bão tốt công O-O-O): Đen vừa đẩy …c4 đẩy lùi Tượng Trắng. Tung hai nước liên hoàn hất Mã c3 ra biên và ghim chặt thành Vua O-O-O!',
          explanation:
            'b4! Na4 Qa5! (+205 cp!) — Mã a4 bị cô lập hoàn toàn, tốt a2 và e4 đều chao đảo trước hỏa lực của Hậu a5 và cặp Tượng Đen!',
        },
        {
          type: 'tactical-puzzle',
          fen: 'e4 g6 d4 Bg7 Nc3 c5 d5 Bxc3+ bxc3 Qa5 Bd2 Nf6 Bd3',
          side: 'black',
          line: ['c4', 'Bxc4', 'Nxe4'],
          prompt:
            'Mô-típ 3 (Đánh lạc hướng Pterodactyl): Tượng d3 của Trắng đang gánh nhiệm vụ bảo vệ tốt e4. Tung đòn phá tốt …c4! đánh sập trung tâm Trắng!',
          explanation:
            'c4! kéo Tượng d3 rời khỏi đường bảo vệ e4, mở đường cho …Nxe4 ăn gọn tốt trung tâm và kích hoạt toàn bộ quân Đen!',
        },
        {
          type: 'tactical-puzzle',
          fen: 'e4 g6 d4 Bg7 Nf3 d6 Bc4 Nf6 Nc3 O-O O-O Nxe4 Nxe4',
          side: 'black',
          line: ['d5'],
          prompt:
            'Mô-típ 4 (Chĩa đôi trung tâm): Đen vừa hy sinh tạm …Nxe4 để nhử Trắng ăn lại Nxe4. Tung cú đấm chĩa đôi đòi lại quân và phá tan trung tâm!',
          explanation:
            'd5! chĩa đồng thời Tượng c4 và Mã e4 — Đen lấy lại quân nhẹ gọn gàng với thế trung tâm cực kỳ thoải mái!',
        },
      ],
    },
    {
      id: 'modern-b-endgame',
      title: 'Chuyển đổi Trung–Tàn cuộc với Tượng Rồng g7',
      body: [
        'Nguyên tắc: Khi ván cờ Phòng thủ Hiện đại bước vào giai đoạn tàn cuộc, Tượng Rồng g7 thường trở thành "quái vật" thống trị toàn bàn cờ nhờ đường chéo dài không còn vật cản, đặc biệt khi cánh Hậu Trắng bị hỏng cấu trúc tốt!',
        'Cách thực hiện: 3 ưu thế tàn cuộc quen thuộc của 1…g6: (1) Trong Pterodactyl/Benoni sau …Bxc3+ bxc3, Trắng bị đôi tốt chồng c rất dễ bị Xe và Vua Đen săn bắt khi Hậu đã đổi; (2) Sau khi phá …c5 và …b4, Đen thường sở hữu tốt thông cánh Hậu hoặc cột c mở cho Xe xâm nhập hàng 2; (3) Khi Trắng đổi Hậu sớm (Qd4) để né tấn công, phát triển gọn …Nf6 bảo vệ Xe h8 và chuẩn bị …Nc6 đuổi Hậu lấy nhịp vào tàn cuộc!',
        'Sai lầm hay gặp: Hoảng loạn đẩy …d5?? hoặc …f6 yếu cánh Vua khi Hậu Trắng nhảy ra d4 đe dọa Xe h8 (thay vì phát triển tự nhiên …Nf6!).',
        'Mẹo nhớ: "Tàn cuộc Phòng thủ Hiện đại: Bảo vệ đường chéo g7 · Săn tốt chồng c của Trắng · Đẩy tốt thông cánh Hậu!"',
      ].join('\n'),
      activities: [
        {
          type: 'board-quiz',
          fen: 'e4 g6 d4 Bg7 Nc3 c5 dxc5 Bxc3+ bxc3 Qa5 Qd4',
          side: 'black',
          prompt:
            'Trong biến Pterodactyl, Trắng vừa tung 6. Qd4 tấn công đồng thời Xe h8 và ngăn Đen ăn ngay tốt c5. Nước phát triển kiêm phòng thủ chuẩn nhất của Đen là gì?',
          options: [
            '6…Nf6! chặn gọn đường Hậu đánh h8, chuẩn bị …Nc6 đuổi Hậu và bước vào thế cờ có cấu trúc tốt vượt trội hoàn toàn',
            '6…d5?? bỏ rơi Xe h8 cho Trắng ăn Qxh8',
            '6…f6 làm yếu sạch cánh Vua và chặn đường Mã g8',
          ],
          correct: 0,
          explanation:
            '6…Nf6! (Stockfish #1) vừa che chắn Xe h8 vừa phát triển quân đúng nhịp — dù đổi Hậu, cặp tốt chồng c3–c5 của Trắng là mục tiêu béo bở cho Đen ở tàn cuộc!',
        },
        {
          type: 'compare-moves',
          fen: 'e4 g6 d4 Bg7 Nc3 c5 dxc5 Bxc3+ bxc3 Qa5 Qd4',
          side: 'black',
          arrows: ['Nf6', 'f6', 'd5'],
          prompt:
            'Hậu Trắng ở d4 đang nhắm thẳng Xe h8. Chọn nước phát triển tự nhiên và chắc chắn nhất để giữ trọn ưu thế cấu trúc tàn cuộc!',
          options: ['Nf6', 'f6', 'd5'],
          correct: 0,
          explanation:
            'Nf6! (Stockfish #1) chặn đường chéo gọn gàng và chuẩn bị …Nc6–…Qxc5. Đi f6 làm hổng cánh Vua còn d5?? mất trắng Xe h8!',
        },
        {
          type: 'board-spotter',
          fen: 'e4 g6 d4 Bg7 Nc3 c5 dxc5 Bxc3+ bxc3 Qa5 Qd4 Nf6',
          side: 'black',
          prompt:
            'Chạm vào quân tốt cánh Hậu bị cô lập phía sau (tốt chồng yếu) của Trắng mà Đen sẽ nhắm đánh xuyên suốt trung–tàn cuộc.',
          targets: ['c3'],
          explanation:
            'Cặp tốt chồng c3–c5 cùng tốt cô lập a2 là vết thương vĩnh viễn bên cánh Hậu Trắng — càng vào tàn cuộc Đen càng dễ khai thác!',
        },
        {
          type: 'live-stockfish',
          fen: 'e4 g6 d4 Bg7 Nc3 c5 dxc5 Bxc3+ bxc3 Qa5 Qd4 Nf6',
          side: 'black',
          plies: 6,
          prompt:
            'Đấu thực chiến 6 nước với Stockfish: phát triển …Nc6, thu hồi tốt c5 và khai thác cấu trúc tốt cánh Hậu bị vỡ của Trắng!',
          explanation:
            'Rất gọn! Biết cách chuyển Pterodactyl sang trung–tàn cuộc sạch sẽ giúp bạn áp đảo mọi đối thủ thích đánh 1. e4.',
        },
      ],
    },
    {
      id: 'modern-b-gm-model',
      title: 'Ván mẫu Đại kiện tướng: Bẻ gãy Đòn Áo bằng Tiger’s Modern',
      body: [
        'Nguyên tắc: Đòn Tấn công Áo (4. f4) là vũ khí đáng sợ nhất mà người chơi 1. e4 hay mang ra hù dọa Phòng thủ Hiện đại — nhưng trong ván mẫu chuẩn GM này, bạn sẽ thấy cách Đen dùng đúng khung …a6–…b5–…Bb7–…Nd7–…c5 đánh sập hoàn toàn trung tâm 3 tốt của Trắng!',
        'Tư duy thực chiến: Theo dõi nhịp phản công mẫu mực: (1) Trắng đẩy 4. f4, Đen bình tĩnh dựng …a6–…b5–…Bb7–…Nd7; (2) Đấm …c5 phá d4 rồi chốt khóa bằng …c4! + …b4! hất văng Mã c3; (3) Ăn gọn tốt trung tâm …Nxe4 và phối hợp cặp Tượng đôi b7–g7 + Xe …Rb8 nghiền nát bàn cờ!',
        'Cách thực hiện: Tự đoán nước của bên Đen tại 6 bước ngoặt phản công quan trọng nhất trong ván đấu!',
        'Mẹo nhớ: "Trung tâm 3 tốt cồng kềnh càng tiến cao càng dễ bị …c5–…c4–…b4 chặt đứt gốc!"',
      ].join('\n'),
      activities: [
        {
          type: 'board-quiz',
          fen: 'e4 g6 d4 Bg7 Nc3 d6 f4 a6 Nf3 b5 Bd3 Bb7 O-O Nd7 Be3 c5 d5 Ngf6 h3 O-O Qd2 c4 Be2 b4 Nd1',
          side: 'black',
          prompt:
            'Sau chuỗi nước phản công …c5 → …c4 → …b4 đuổi Mã Trắng về d1, phần thưởng trung tâm trực tiếp mà Đen vừa mở ra để ăn ngay là quân nào?',
          options: [
            'Ăn ngay tốt trung tâm …Nxe4! vì Mã c3 đã bị đuổi đi không còn ai bảo vệ e4',
            'Lùi Tượng về c8 phòng thủ',
            'Đẩy …h6 chờ đợi',
          ],
          correct: 0,
          explanation:
            'Chính xác! Toàn bộ đòn bão tốt …b5–…c5–…c4–…b4 đều nhằm mục tiêu làm sập gốc bảo vệ của tốt e4 để tung cú đấm …Nxe4!',
        },
        {
          type: 'guess-move',
          fen: 'rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1',
          side: 'black',
          prompt: 'Đoán nước phản công: Tiger’s Modern bẻ gãy Đòn Tấn công Áo',
          explanation:
            'Quá đỉnh! Bạn vừa thực hiện trọn vẹn kịch bản mơ ước của Phòng thủ Hiện đại: …a6–…b5–…Bb7 → …c5 → …c4 → …b4 → …Nxe4 → …Bxd5 → …Rb8 → …Nec5–…Bxc4 thắng áp đảo!',
          line: [
            'e4',
            'g6',
            'd4',
            'Bg7',
            'Nc3',
            'd6',
            'f4',
            'a6',
            'Nf3',
            'b5',
            'Bd3',
            'Bb7',
            'O-O',
            'Nd7',
            'Be3',
            'c5',
            'd5',
            'Ngf6',
            'h3',
            'O-O',
            'Qd2',
            'c4',
            'Be2',
            'b4',
            'Nd1',
            'Nxe4',
            'Qxb4',
            'Bxd5',
            'Bxc4',
            'Rb8',
            'Qa4',
            'Nec5',
            'Qa3',
            'Bxc4',
          ],
          decisions: [15, 21, 23, 25, 29, 31],
        },
      ],
    },
    {
      id: 'modern-b-spar-modern',
      title: 'Thực chiến Trung cuộc Phòng thủ Hiện đại với Stockfish',
      body: [
        'Nguyên tắc: Phòng thủ Hiện đại là khai cuộc của cảm giác phản công và nhịp điệu — thực chiến trực tiếp trước Stockfish sẽ rèn cho bạn bản năng tung đòn …c5/…b4/…f5 đúng tích tắc!',
        'Lưu ý thực chiến: Ngay khi hết nước khai cuộc 1…g6, chạy nhanh 4 câu hỏi: (1) Vua Trắng đã O-O-O hay O-O? (2) Nếu Trắng đẩy h4, mình đã khóa …h5 chưa? (3) Tượng Rồng g7 có đang bị quân mình chắn không? (4) Đòn phá nào đang chín muồi nhất: …c5, …b4 hay …f5?',
        'Cách thực hiện: Đấu thực chiến 8 nước với Stockfish từ 2 thế trung cuộc phổ biến nhất của Phòng thủ Hiện đại: Chống Đòn 150 (O-O-O) và Chống Hệ Averbakh / 1. d4.',
        'Mẹo nhớ: "Kiểm tra Vua địch · Khóa h4 bằng …h5 · Mở Tượng Rồng g7 · Tung …c5/…b4 hoặc …f5!"',
      ].join('\n'),
      activities: [
        {
          type: 'board-quiz',
          fen: 'e4 g6 d4 Bg7 Nc3 d6 Be3 a6 Qd2 b5 f3 Nd7 O-O-O Bb7 h4 h5 Nh3 Rc8',
          side: 'black',
          prompt:
            'Cánh Vua đã khóa cứng bằng …h5, Xe Đen đã ra c8 và Tượng đôi b7–g7 sẵn sàng. Đòn phá quyết định mà Đen cần tìm cơ hội tung ra trong 1–2 nước tới là gì?',
          options: [
            'Tung …c5! mở toang cột c và đường chéo Tượng Rồng g7 bắn thẳng vào thành Vua O-O-O của Trắng',
            'Nhập thành ngắn …O-O ngay lập tức vào cánh đang yếu',
            'Rút Tượng b7 về c8 rồi ngồi phòng thủ',
          ],
          correct: 0,
          explanation:
            '…c5! chính là ngòi nổ của toàn bộ kế hoạch: phá vỡ lá chắn trước mặt Vua c1 và mở đường cho cả Xe c8 lẫn Tượng Rồng g7 cùng nổ súng!',
        },
        {
          type: 'live-stockfish',
          fen: 'e4 g6 d4 Bg7 Nc3 d6 Be3 a6 Qd2 b5 f3 Nd7 O-O-O Bb7 h4 h5 Nh3 Rc8',
          side: 'black',
          plies: 8,
          prompt:
            'Thực chiến 1 (Chống Đòn 150): Cầm Đen đánh 8 nước với Stockfish — tung …c5, phối hợp Xe c8 cùng cặp Tượng b7–g7 đánh sập thành O-O-O!',
          explanation:
            'Rất bén! Bạn đã vận hành trọn vẹn đòn phản công cánh Hậu thương hiệu của Tiger’s Modern.',
        },
        {
          type: 'live-stockfish',
          fen: 'd4 g6 c4 Bg7 Nc3 d6 e4 e5 d5 Nd7 Nf3 Ne7 Be2 O-O',
          side: 'black',
          plies: 8,
          prompt:
            'Thực chiến 2 (Chống 1. d4 / Averbakh): Đánh 8 nước với Stockfish — giữ trung tâm vững chắc và chuẩn bị cú đấm cánh Vua …f5 đúng thời điểm!',
          explanation:
            'Xuất sắc! Bạn đã biết cách dùng 1…g6 chống gọn cả 1. e4 lẫn 1. d4 bằng cùng một tư duy nhất quán.',
        },
      ],
    },
  ],
} satisfies UnitDefinition

import type { UnitDefinition } from '@models/track.types'

export default {
  id: 'italian-w-strategy',
  title: 'Chiến lược Tấn công, Phòng thủ & Điểm yếu',
  lessons: [
    {
      id: 'italian-w-atk-kingside',
      title: 'Ý tưởng tấn công cánh Vua (Mã f5 & Thí phá thành)',
      body: [
        'Nguyên tắc: Trong Khai cuộc Ý chậm (Giuoco Pianissimo), Trắng không lao đầu tấn công ở nước 5 mà tích lũy quân bền bỉ: giữ trung tâm vững chắc bằng c3–d3–Re1, rồi dồn Mã (f5), Tượng (c1 nhắm h6) và Hậu cùng lúc sang cánh Vua Đen.',
        'Ý tưởng tấn công: Điểm nóng nhất là tiền đồn f5. Khi Mã Trắng cắm được vào f5 (sau khi đã đổi Tượng e6 hoặc khi Đen để trống f5), hai đòn đánh chí mạng lập tức xuất hiện: (1) Đẩy g4–Ng3 rồi hy sinh Nxh6 phá tung lá chắn tốt quanh Vua Đen; (2) Kéo Hậu sang g4/f3 chồng hỏa lực đánh điểm g7.',
        'Cách thực hiện: Chỉ tung đòn cánh Vua khi trung tâm đã ổn định (tốt e4 được bảo vệ, Đen không có cú đấm …d5 phản công ngay). Nếu Đen đẩy …g6 đuổi Mã f5, kiểm tra ngay đòn thí Nxh6! phá hủy lá chắn cánh Vua.',
        'Sai lầm hay gặp: Đẩy g4 quá sớm khi Vua Trắng đã nhập thành ngắn mà trung tâm còn mở (tự phá lá chắn Vua mình), hoặc nhảy Nh4–Nf5 khi Đen vẫn còn Tượng c8/e6 sẵn sàng ăn gọn.',
        'Mẹo nhớ: "Trung tâm khóa chắc → Đổi quân canh f5 → Cắm Mã f5 → Chớp thời cơ Nxh6 / Qg4!"',
      ].join('\n'),
      activities: [
        {
          type: 'board-quiz',
          fen: 'e4 e5 Nf3 Nc6 Bc4 Bc5 c3 Nf6 d3 d6 O-O a6 Bb3 Ba7 Re1 O-O h3 h6 Nbd2 Re8 Nf1 Bb6 Ng3 Be6 Bxe6 Rxe6',
          side: 'white',
          prompt:
            'Sau 14…Rxe6, quân canh ô f5 của Đen đã bị đổi mất. Ý đồ tấn công chủ lực tiếp theo của Trắng là gì?',
          options: [
            'Cắm Mã Nf5 chiếm tiền đồn cánh Vua rồi tiếp tục dồn Hậu và Mã thứ hai sang công g7/h6',
            'Đẩy ngay f4 để mở cột f cho Xe Đen phản công',
            'Đổi hết quân nhẹ để vào tàn cuộc sớm',
          ],
          correct: 0,
          explanation:
            'Đổi Bxe6 chính là để loại bỏ Tượng ô sáng canh ô f5 của Đen. Giờ Mã f5 đứng vững như bàn thạch, tạo sức ép liên tục lên g7 và h6.',
        },
        {
          type: 'board-spotter',
          fen: 'e4 e5 Nf3 Nc6 Bc4 Bc5 c3 Nf6 d3 d6 O-O a6 Bb3 Ba7 Re1 O-O h3 h6 Nbd2 Re8 Nf1 Bb6 Ng3 Be6 Bxe6 Rxe6',
          side: 'white',
          prompt:
            'Chạm vào ô tiền đồn vàng bên cánh Vua Đen mà Mã g3 vừa mở đường để nhảy vào thống trị.',
          targets: ['f5'],
          explanation:
            'Ô f5 là trái tim của đòn công cánh Vua trong Khai cuộc Ý: từ f5, Mã gây áp lực thẳng lên g7, h6 và d6 mà tốt e5 của Đen không thể đuổi.',
        },
        {
          type: 'compare-moves',
          fen: 'e4 e5 Nf3 Nc6 Bc4 Bc5 c3 Nf6 d3 d6 O-O a6 Bb3 Ba7 Re1 O-O h3 h6 Nbd2 Re8 Nf1 Bb6 Ng3 Be6 Bxe6 Rxe6 Nf5 Kh7 N3h4 g6',
          side: 'white',
          arrows: ['Nxh6', 'Ng3', 'Bxh6'],
          prompt:
            'Đen vừa đẩy …g6 định đuổi Mã f5 của Trắng. Đòn phá thành chính xác nhất để trừng phạt cánh Vua Đen là nước nào?',
          options: ['Nxh6', 'Ng3', 'Bxh6'],
          correct: 0,
          explanation:
            'Nxh6! là đòn công phá chuẩn xác nhất (ăn tốt h6, mở toang thành Vua và buộc Đen phòng thủ bị động). Rút Ng3 bỏ lỡ toàn bộ thế công, còn Bxh6 dính …gxf5 mất quân.',
        },
        {
          type: 'priority-sort',
          prompt:
            'Sắp xếp đúng thứ tự 4 bước chuẩn bị cuộc tấn công cánh Vua trong Khai cuộc Ý chậm:',
          items: [
            'Hoàn tất nhập thành ngắn và giữ chắc tốt trung tâm e4 bằng d3–Re1',
            'Lùi Tượng c4 về b3/c2 để không bị …Na5 đổi mất quân mạnh',
            'Xoay Mã cánh Hậu theo tuyến Nbd2–Nf1–Ng3 hướng sang cánh Vua',
            'Đổi quân canh f5 rồi cắm Nf5 mở màn đòn đánh cánh Vua',
          ],
          explanation:
            'Tấn công bền vững trong Khai cuộc Ý luôn đi từ gốc đến ngọn: an toàn Vua & trung tâm → giữ Tượng Ý → xoay Mã tiếp viện → chiếm tiền đồn f5 rồi mới tung đòn quyết định.',
        },
      ],
    },
    {
      id: 'italian-w-atk-center',
      title: 'Đột phá trung tâm d4 & Khai thác cột mở',
      body: [
        'Nguyên tắc: Tốt c3 trong Khai cuộc Ý không chỉ để mở đường rút cho Tượng c4 — mục đích chiến lược tối thượng của c3 là chuẩn bị cú đấm d4 phá trung tâm đúng lúc quân Trắng đã sẵn sàng.',
        'Ý tưởng tấn công: Khi trung tâm mở ra sau d4 exd4 cxd4 (hoặc exd5), Trắng lập tức có 3 mũi nhọn: (1) Cột e mở cho Xe e1 bắn thẳng Vua e8 nếu Đen chưa nhập thành; (2) Đường chéo c4–f7 phối hợp với Hậu b3 gây áp lực kép lên b7 và f7; (3) Cặp tốt trung tâm d4–e4 sẵn sàng tiến e5 hoặc d5 đuổi quân Đen.',
        'Cách thực hiện: Hãy đẩy d4 ngay khi Đen bỏ lơi trung tâm (như xoay Mã …Ne7–Ng6, chưa nhập thành, hoặc rút Tượng …Bb6 thụ động). Ngược lại, nếu Đen đẩy …d5 quá sớm khi trung tâm còn hở, lập tức đổi exd5 rồi tung Qb3 đánh kép b7 và d5!',
        'Sai lầm hay gặp: Đẩy d4 quá vội khi Xe chưa ra e1 và Vua chưa nhập thành (để Đen chiếu …Bb4+ hoặc mở cột phản công thẳng vào Vua e1).',
        'Mẹo nhớ: "Thấy Đen rút quân khỏi trung tâm hoặc chưa nhập thành → Kiểm tra ngay cú đấm d4!"',
      ].join('\n'),
      activities: [
        {
          type: 'board-quiz',
          fen: 'e4 e5 Nf3 Nc6 Bc4 Bc5 c3 Nf6 d3 d6 O-O a6 Bb3 Ne7 Re1 Ng6',
          side: 'white',
          prompt:
            'Đen vừa tốn hai nhịp xoay Mã …Ne7–Ng6 sang cánh Vua mà chưa nhập thành. Tại sao đây là thời điểm vàng để Trắng đẩy d4?',
          options: [
            'Vua Đen vẫn còn ở e8 và Mã đã rời c6, nên mở trung tâm giúp Xe e1 cùng cặp Tượng Trắng áp đảo ngay lập tức',
            'Vì Trắng muốn đổi hết tốt để nhanh hòa cờ',
            'Vì Tượng b3 cần đổi lấy Tượng c5 ngay',
          ],
          correct: 0,
          explanation:
            'Nguyên tắc vàng của cờ vua: khi đối thủ tấn công cánh hoặc xoay quân chậm mà Vua chưa nhập thành, hãy mở trung tâm bằng d4!',
        },
        {
          type: 'compare-moves',
          fen: 'e4 e5 Nf3 Nc6 Bc4 Bc5 c3 Nf6 d3 d6 O-O a6 Bb3 Ne7 Re1 Ng6',
          side: 'white',
          arrows: ['d4', 'a3', 'Kh1'],
          prompt:
            'Vua Đen chưa nhập thành và Mã Đen vừa rời trung tâm sang g6. Chọn nước trừng phạt chủ động nhất cho Trắng!',
          options: ['d4', 'a3', 'Kh1'],
          correct: 0,
          explanation:
            'd4! lập tức tấn công Tượng c5, mở trung tâm khi Vua Đen còn kẹt ở e8 và Xe Trắng đã phục sẵn ở e1. Các nước chờ như a3 hay Kh1 cho Đen kịp nhập thành an toàn.',
        },
        {
          type: 'tactical-puzzle',
          fen: 'e4 e5 Nf3 Nc6 Bc4 Bc5 c3 Nf6 d3 d5 exd5 Nxd5 Qb3 Be6 Qxb7 Na5',
          side: 'white',
          line: ['Qb5+', 'Qd7', 'Qxa5'],
          prompt:
            'Đen vội đẩy …d5 sớm nên dính đòn Qb3–Qxb7 và vừa nhảy …Na5 định bắt Hậu lẫn Tượng c4. Tung đòn chiếu đôi ăn gọn quân Đen!',
          explanation:
            'Qb5+! vừa chiếu Vua Đen, vừa tấn công đồng thời Mã a5 lẫn Tượng c5 — Đen buộc che chiếu và mất trắng một quân nhẹ!',
        },
        {
          type: 'real-intuition',
          fen: 'e4 e5 Nf3 Nc6 Bc4 Bc5 c3 Nf6 d4 exd4 cxd4 Bb4+ Nc3 Nxe4 O-O Nxc3 bxc3 Bxc3 Qb3 Bxa1',
          side: 'white',
          options: ['Bxf7+', 'Rxa1', 'Ba3', 'd5'],
          correct: 0,
          explanation:
            'Trong Gambit Greco, bỏ mặc Xe a1 làm mồi nhử! Bxf7+! kéo Vua Đen chạy vào f8 (mất nhập thành vĩnh viễn) rồi Bg5 mở đợt công kích hủy diệt.',
          prompt:
            'Đen vừa tham ăn Xe a1 trong biến Greco. Trắng không thèm ăn lại Tượng mà tung ngay nước tấn công chí mạng nào?',
        },
      ],
    },
    {
      id: 'italian-w-improve',
      title: 'Cải thiện quân, Xoay Mã & Nghệ thuật giữ Tượng Ý',
      body: [
        'Nguyên tắc: Khi ván cờ chuyển sang trung cuộc thế trận (không có đòn chiếu bí ngay), người thắng là người cải thiện được quân xấu nhất của mình nhanh hơn đối thủ.',
        'Cải thiện quân: Khai cuộc Ý có 3 bài học cải thiện quân kinh điển: (1) Tượng ô sáng (c4–b3–c2) là "quân VIP" — luôn lùi Bb3 trước đe dọa …b5/…Na5, hoặc đẩy a4 khóa cánh hậu và mở ô trốn a2; (2) Mã b1 ở thế chậm không đi c3 (chắn tốt c) mà xoay vòng Nbd2–Nf1–Ng3–Nf5 (hoặc Na3–Nc2–Ne3 khi d2 chật); (3) Chỉ đổi Bxe6 khi bạn khai thác được ngay ô f5 hoặc điểm yếu trung tâm, vì …fxe6 mở cột f cho Xe Đen!',
        'Cách thực hiện: Nếu Đen đẩy …a6 rồi …a5 sau khi bạn đi a4, ghi nhớ ngay ô b5 vừa trở thành "lỗ hổng vĩnh viễn" không còn tốt nào của Đen canh được — đây là chỗ cắm Tượng Bb5 hoặc Mã sau này.',
        'Sai lầm hay gặp: Để Đen nhảy …Na5 đổi mất Tượng Ý miễn phí, hoặc vội vàng ăn Bxe6 khi chưa có quân nào sẵn sàng chiếm ô f5 (giúp Đen mở cột f miễn phí!).',
        'Mẹo nhớ: "Giữ sống Tượng Ý → Xoay Mã b1 sang cánh Vua → Đừng đổi Bxe6 miễn phí!"',
      ].join('\n'),
      activities: [
        {
          type: 'board-quiz',
          fen: 'e4 e5 Nf3 Nc6 Bc4 Bc5 c3 Nf6 d3 d6 O-O a6 Bb3 Be6',
          side: 'white',
          prompt:
            'Đen vừa đi …Be6 mời đổi Tượng Ý. Nếu bạn ăn ngay Bxe6 fxe6, cái giá chiến lược phải cân nhắc là gì?',
          options: [
            'Đen bị đôi tốt e nhưng lại được mở thông cột f cho Xe f8 và có thêm tốt e6 bảo vệ ô trung tâm d5',
            'Trắng chắc chắn thắng ngay 1 tốt ở nước sau',
            'Vua Đen bị chiếu bí không đỡ được',
          ],
          correct: 0,
          explanation:
            'Đổi Bxe6 là con dao hai lưỡi: chỉ thật sự có lợi khi Mã Trắng đã sẵn sàng nhảy vào ô f5 hoặc khi Đen không khai thác được cột f mở.',
        },
        {
          type: 'board-spotter',
          fen: 'e4 e5 Nf3 Nc6 Bc4 Bc5 c3 Nf6 d3 d6 O-O a6 a4 a5 Re1',
          side: 'white',
          prompt:
            'Đen vừa đẩy …a5 để cố định tốt a4 của Trắng. Chạm vào ô yếu vĩnh viễn bên cánh hậu Đen vừa bị bỏ trống không còn tốt nào bảo vệ.',
          targets: ['b5'],
          explanation:
            'Khi cả tốt a và tốt c đều không còn giữ được b5 (hoặc sau …a5 thì tốt a6 đã đi qua), ô b5 trở thành tiền đồn tuyệt đẹp cho Tượng/Mã Trắng.',
        },
        {
          type: 'compare-moves',
          fen: 'e4 e5 Nf3 Nc6 Bc4 Bc5 c3 Nf6 d3 d6 O-O a6',
          side: 'white',
          arrows: ['Bb3', 'Na3', 'Kh1'],
          prompt:
            'Đen vừa đi …a6 chuẩn bị …b5 và …Na5 săn Tượng Ý c4. Nước cải thiện và bảo toàn quân chủ lực chuẩn nhất là gì?',
          options: ['Bb3', 'Na3', 'Kh1'],
          correct: 0,
          explanation:
            'Bb3! chủ động rút Tượng khỏi tầm đẩy …b5 và mở sẵn cửa thoát c2 nếu Đen nhảy …Na5. Đi Na3 hay Kh1 quá sớm để Tượng c4 bị đuổi mất nhịp.',
        },
        {
          type: 'priority-sort',
          prompt:
            'Sắp xếp đúng 4 chặng hành trình kinh điển đưa Mã cánh Hậu Trắng sang thống trị cánh Vua trong Giuoco Pianissimo:',
          items: [
            'Nbd2 — phát triển Mã giữ tốt e4 mà không chặn tốt c3',
            'Nf1 — nhường chỗ cho Tượng c1 và bước sang cánh Vua (sau khi Xe đã ra e1)',
            'Ng3 — áp sát thành Vua Đen, nhắm thẳng tiền đồn f5',
            'Nf5 — cắm tiền đồn vàng gây áp lực trực diện lên g7 và h6',
          ],
          explanation:
            'Tuyến Nbd2 → Nf1 → Ng3 → Nf5 là "đặc sản" nổi tiếng nhất của Khai cuộc Ý và Tây Ban Nha mà mọi kỳ thủ 2000+ đều thuộc nằm lòng.',
        },
      ],
    },
    {
      id: 'italian-w-def-weak',
      title: 'Phòng thủ, Điểm yếu cố hữu & Bẫy chí mạng của Ý',
      body: [
        'Nguyên tắc: Hiểu điểm yếu của chính khai cuộc mình chơi quan trọng không kém việc biết đòn tấn công. Trong Khai cuộc Ý, 90% ván thua sớm của Trắng đều đến từ 4 cái bẫy cố hữu.',
        'Phòng thủ & Phòng ngừa: (1) Trước Phòng thủ Hai Mã (3…Nf6), KHÔNG đi máy móc 4. Nc3?? vì dính cú chĩa trung tâm 4…Nxe4! 5. Nxe4 d5!; (2) Trong đòn 4. Ng5 gặp Traxler 4…Bc5, TUYỆT ĐỐI không tham ăn 5. Nxf7?? vì dính 5…Bxf2+! phá tan thành Vua Trắng — phải đi 5. Bxf7+! trước; (3) Khi Đen ghim Mã f3 bằng …Bg4 hoặc nhảy …Ng4 giăng bẫy Cần Câu (…h5), KHÔNG ăn tham hxg4 khi cột h mở thẳng vào Vua g1!',
        'Điểm yếu cần nhớ: Ô f2 (ngay cạnh Vua g1 sau nhập thành hoặc lúc chưa nhập thành), tốt e4 nếu bỏ ngỏ bảo vệ, và nguy cơ mở cột h/f thẳng vào thành Vua nếu ham đẩy g4 hoặc ăn Mã g4.',
        'Sai lầm hay gặp: Chơi theo thói quen "phát triển Mã c3 trước" gặp 3…Nf6, hoặc ham bắt tốt/quân bằng Nxf7?? / hxg4?? mà quên quét đòn chiếu ngược của Đen.',
        'Mẹo nhớ: "Gặp 3…Nf6 giữ e4 bằng d3 (đừng Nc3!) · Gặp Traxler đi Bxf7+ (đừng Nxf7!) · Thấy Ng4 + h5 tuyệt đối đừng ăn hxg4!"',
      ].join('\n'),
      activities: [
        {
          type: 'board-quiz',
          fen: 'e4 e5 Nf3 Nc6 Bc4 Bc5 O-O Nf6 d3 Ng4 h3 h5',
          side: 'white',
          prompt:
            'Đen vừa tung bẫy Cần Câu (…Ng4 rồi …h5) để mồi Trắng ăn Mã ở g4. Nếu Trắng tham ăn hxg4??, điều gì sẽ xảy ra?',
          options: [
            'Đen ăn lại …hxg4 mở toang cột h, đuổi Mã f3 rồi đưa Hậu lên h4 đe dọa chiếu bí không thể đỡ',
            'Trắng lời hẳn một quân Mã mà không gặp nguy hiểm gì',
            'Đen buộc phải đổi Hậu vào tàn cuộc',
          ],
          correct: 0,
          explanation:
            'Tuyệt đối không cắn câu hxg4! Hãy lờ đi Mã g4, phát triển trung tâm (c3, d4) — Mã g4 đứng lơ lửng không làm gì được khi cột h vẫn đóng kín.',
        },
        {
          type: 'blunder-timer',
          fen: 'e4 e5 Nf3 Nc6 Bc4 Nf6',
          side: 'white',
          candidateSan: 'Nc3',
          seconds: 15,
          options: [
            'An toàn — phát triển quân tự nhiên',
            'Mắc bẫy — Đen có cú ăn trung tâm phá đội hình!',
          ],
          correct: 1,
          line: ['Nxe4'],
          prompt:
            'Đen vừa chơi Phòng thủ Hai Mã (3…Nf6). Nếu Trắng đi tự động 4. Nc3, nước này có an toàn không?',
          explanation:
            '4. Nc3?? dính ngay thủ thuật chĩa trung tâm 4…Nxe4! 5. Nxe4 d5! lấy lại quân và cướp luôn trung tâm. Thay vào đó hãy bảo vệ e4 bằng 4. d3 (hoặc phản công 4. Ng5 / 4. d4).',
        },
        {
          type: 'blunder-timer',
          fen: 'e4 e5 Nf3 Nc6 Bc4 Nf6 Ng5 Bc5',
          side: 'white',
          candidateSan: 'Nxf7',
          seconds: 15,
          options: [
            'An toàn — chĩa đôi Hậu d8 và Xe h8 thắng ngay',
            'Nguy hiểm — dính phản đòn Traxler phá thành Vua Trắng!',
          ],
          correct: 1,
          line: ['Bxf2+'],
          prompt:
            'Đen chơi Phản công Traxler (4…Bc5) bỏ mặc f7. Nếu Trắng đi ngay 5. Nxf7, có nên không?',
          explanation:
            '5. Nxf7?? rơi thẳng vào bẫy 5…Bxf2+! kéo Vua Trắng ra giữa bàn. Câu trả lời chuẩn xác là 5. Bxf7+! chiếu trước ép Vua chạy e7, rồi rút Bb3 và nhập thành an toàn.',
        },
        {
          type: 'board-spotter',
          fen: 'e4 e5 Nf3 Nc6 Bc4 Nf6 Ng5 Bc5',
          side: 'white',
          prompt:
            'Trước Phản công Traxler (4…Bc5), chạm vào ô tử huyệt quanh Vua Trắng mà Tượng c5 Đen đang nhắm sẵn nếu bạn đi nhầm Nxf7??.',
          targets: ['f2'],
          explanation:
            'Ô f2 là điểm yếu đối xứng của Trắng trong Khai cuộc Ý — mọi đòn phản công kiểu Traxler hay Blackburne đều xoay quanh điểm f2.',
        },
      ],
    },
  ],
} satisfies UnitDefinition

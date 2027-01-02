import type { UnitDefinition } from '@models/track.types'

export default {
  id: 'modern-b-strategy',
  title: 'Chiến lược Phản công, Phòng thủ & Điểm yếu',
  lessons: [
    {
      id: 'modern-b-atk-qside',
      title: 'Bão tốt cánh Hậu (…a6–…b5–…b4) & Đánh sập thành O-O-O',
      body: [
        'Nguyên tắc: Phòng thủ Hiện đại (1…g6) KHÔNG phải là phòng thủ bị động ngồi chờ chết — trái lại, đây là khai cuộc phản công cực bén: bạn tạm nhường trung tâm e4–d4 cho Trắng rồi đánh tan nát cánh Hậu nơi Vua Trắng thường nhập thành xa (O-O-O)!',
        'Ý tưởng tấn công: Trong Tiger’s Modern (…d6, …a6, …b5, …Bb7, …Nd7), Đen có hai mũi công phá liên hoàn: (1) Đẩy …b4 hất văng Mã c3 khỏi trung tâm làm sập luôn tốt e4; (2) Kết hợp Xe cột c (…Rc8) + cú đấm …c5–…c4 mở toang cột c và đường chéo Tượng Rồng h8–a1 bắn thẳng vào Vua Trắng ở c1!',
        'Cách thực hiện: Đừng vội nhập thành ngắn làm bia tập bắn cho bão tốt h4–h5 của Đòn 150! Hãy tung …a6–…b5–…Bb7–…Nd7 trước, khóa h4 bằng …h5 nếu cần, rồi dồn Xe …Rc8 + …c5–…b4 đánh úp cánh Hậu!',
        'Sai lầm hay gặp: Nhập thành ngắn …O-O ngay nước 5–6 khi Trắng đã dựng Be3–Qd2–O-O-O (tự đưa Vua vào họng pháo h4–h5–Bh6!), hoặc ngồi im không đẩy …b5/…c5 để Trắng thong thả ép nghẹt cả bàn cờ.',
        'Mẹo nhớ: "Trắng nhập thành xa O-O-O → Đen khoan O-O, tung ngay …a6–…b5–…Bb7–…Rc8–…c5–…b4 phá thành!"',
      ].join('\n'),
      activities: [
        {
          type: 'board-quiz',
          fen: 'e4 g6 d4 Bg7 Nc3 d6 Be3 a6 Qd2 b5 f3 Nd7 O-O-O Bb7',
          side: 'black',
          prompt:
            'Trong thế cờ Tiger’s Modern chống Đòn 150 (Trắng vừa nhập thành xa O-O-O), tại sao Đen KHÔNG vội nhập thành ngắn mà lại phát triển cánh Hậu …a6–…b5–…Bb7 trước?',
          options: [
            'Để không đưa Vua Đen vào họng pháo h4–h5 của Trắng, đồng thời phản công siêu nhanh vào thành O-O-O bằng …Rc8, …c5 và …b4',
            'Vì Vua Đen không còn quyền nhập thành',
            'Vì Đen muốn đổi hết tốt bên cánh Vua trước',
          ],
          correct: 0,
          explanation:
            'Giữ Vua linh hoạt ở e8 (chưa vội O-O) chính là điểm ăn tiền của Tiger’s Modern: đòn đánh h4–h5 của Trắng đánh vào khoảng không, còn bão tốt …b5–…c5 của Đen đánh trúng thẳng Vua Trắng ở c1!',
        },
        {
          type: 'compare-moves',
          fen: 'e4 g6 d4 Bg7 Nc3 d6 Be3 a6 Qd2 b5 Nf3 Bb7 Bd3 Nd7 O-O-O Rc8 h4 c5 d5 c4 Be2',
          side: 'black',
          arrows: ['b4', 'h5', 'Qc7'],
          prompt:
            'Đen đã khóa trung tâm và đẩy …c4 ép Tượng Trắng lui e2. Chọn nước bão tốt cánh Hậu sắc bén nhất phá nát phòng tuyến trước mặt Vua Trắng!',
          options: ['b4', 'h5', 'Qc7'],
          correct: 0,
          explanation:
            'b4! (Stockfish #1, +205 cp!) lập tức hất văng Mã c3 ra biên a4, mở đường cho Hậu …Qa5 và cặp Tượng b7–g7 bắn nát thành O-O-O!',
        },
        {
          type: 'board-spotter',
          fen: 'e4 g6 d4 Bg7 Nc3 d6 Be3 a6 Qd2 b5 f3 Nd7 O-O-O Bb7',
          side: 'black',
          prompt:
            'Khi Trắng dựng trung tâm e4–d4 và nhập thành xa, chạm vào quân bảo vệ chủ chốt của tốt e4 mà tốt …b5–…b4 của Đen luôn nhắm tới để đuổi đi!',
          targets: ['c3'],
          explanation:
            'Mã c3 là trụ cột giữ cả tốt e4 lẫn thành Vua c1. Đẩy …b4 đuổi Mã c3 vừa làm sập tốt e4, vừa xé toạc hàng rào trước mặt Vua Trắng!',
        },
        {
          type: 'priority-sort',
          prompt:
            'Sắp xếp đúng 4 bước thực hiện cuộc đua tấn công cánh Hậu chống Đòn 150 trong Phòng thủ Hiện đại:',
          items: [
            'Hoàn tất khung …g6–…Bg7–…d6 và trì hoãn …Nf6 (tránh bị e5/Bh6 dễ dàng)',
            'Lập tức mở rộng cánh Hậu bằng …a6–…b5 để chuẩn bị …Bb7 và …b4',
            'Nếu Trắng phóng h4 sớm, chặn cứng cánh Vua bằng …h5 để rảnh tay công cánh Hậu',
            'Đưa Xe …Rc8 rồi tung cú đấm …c5–…b4 mở toang cột c và đường chéo Tượng Rồng g7!',
          ],
          explanation:
            'Chuỗi 4 bước này biến Đòn 150 từ nỗi ám ảnh của người chơi Pirc thành mỏ điểm béo bở cho người chơi Phòng thủ Hiện đại!',
        },
      ],
    },
    {
      id: 'modern-b-atk-breaks',
      title: 'Phá trung tâm đúng thời điểm (…c5 vs …e5 vs …f5)',
      body: [
        'Nguyên tắc: Sau khi Tượng Rồng g7 đã lên bệ phóng, câu hỏi quan trọng nhất của Đen ở nước 6–12 là: "Nên đấm tốt nào để phá trung tâm Trắng: …c5, …e5 hay …f5?"',
        'Ý tưởng tấn công: Chọn đúng 1 trong 3 cú đấm theo hình cờ của Trắng: (1) Đấm …c5! (kiểu Sicilia/Benoni) khi Trắng có tốt d4 — phá gốc d4, mở cột c cho Xe và dọn sạch đường chéo h8–a1 cho Tượng Rồng g7; (2) Đấm …e5! khi Trắng đánh 1. d4 + 2. c4 (Averbakh) để tranh tâm ngay; (3) Đấm …f5! khi trung tâm đã đóng kín (Trắng đẩy d5) và Đen đã xoay Mã …Ne7 — đánh thẳng vào gốc tốt e4!',
        'Cách thực hiện: Đừng đấm trung tâm khi quân Đen chưa phát triển hoặc khi Trắng ăn vào sẽ mở cột thẳng vào Vua e8! Luôn phối hợp đòn phá với Tượng g7 và Mã d7/e7 đứng sau.',
        'Sai lầm hay gặp: Cố đánh …e5 khi Trắng chưa đóng trung tâm và đang có sẵn thế công vào f7, hoặc đánh …c5 nhưng lại chắn Tượng g7 bằng Mã c6 thụ động.',
        'Mẹo nhớ: "Thấy tốt d4 mở → Đấm …c5 mở Tượng Rồng · Thấy 1. d4 c4 → Chọn …e5 hoặc …c5 · Thấy trung tâm khóa d5 → Xoay …Ne7 rồi đấm …f5!"',
      ].join('\n'),
      activities: [
        {
          type: 'board-quiz',
          fen: 'e4 g6 d4 Bg7 c4 d6 Nc3 Nc6 Be3 e5 d5 Nce7',
          side: 'black',
          prompt:
            'Trong biến Averbakh (3. c4), Trắng vừa đẩy d5 khóa chặt trung tâm và Đen vừa rút Mã …Nce7. Đòn phá tốt kinh điển tiếp theo Đen chuẩn bị là gì?',
          options: [
            'Đẩy …f5! đánh thẳng vào gốc tốt trung tâm e4 và mở cột f bên cánh Vua',
            'Đẩy …a6–…b5 dù cánh Hậu đã bị đóng kín',
            'Đổi Tượng g7 lấy Mã c3',
          ],
          correct: 0,
          explanation:
            'Khi trung tâm khóa d5 vs e5, mũi nhọn tự nhiên của Đen nằm bên cánh Vua với …f5! — đó chính là lý do Đen rút Mã …Nce7 nhường đường cho tốt f!',
        },
        {
          type: 'compare-moves',
          fen: 'e4 g6 d4 Bg7 Nc3 d6 f4 a6 Nf3 b5 Bd3 Bb7 O-O Nd7 Qe2',
          side: 'black',
          arrows: ['c5', 'Nh6', 'Rc8'],
          prompt:
            'Trước Đòn Tấn công Áo (4. f4), Đen đã dàn xong khung …a6–…b5–…Bb7–…Nd7. Chọn cú đấm phá trung tâm mạnh nhất khiến cặp tốt d4–e4 lung lay ngay lập tức!',
          options: ['c5', 'Nh6', 'Rc8'],
          correct: 0,
          explanation:
            'c5! (Stockfish #1, +29 cp cho Đen!) đập thẳng vào trung tâm d4, mở đường chéo Tượng Rồng g7 và tranh quyền chủ động hoàn toàn trước Đòn Áo.',
        },
        {
          type: 'tactical-puzzle',
          fen: 'e4 g6 d4 Bg7 Nc3 d6 f4 a6 Nf3 b5 Bd3 Bb7 O-O Nd7 Be3 c5 d5 Ngf6 h3 O-O Qd2',
          side: 'black',
          line: ['c4', 'Be2', 'b4'],
          prompt:
            'Trắng vừa đóng d5 nhưng lại lơ là cánh Hậu với Qd2. Tung đòn phá tốt kép đuổi cả Tượng d3 lẫn Mã c3 để làm sập hoàn toàn trung tâm e4!',
          explanation:
            'c4! Be2 b4! (+180 cp cho Đen!) — đòn phá thương hiệu của Tiger’s Modern: ép Mã c3 rút về hàng 1 rồi ăn gọn tốt trung tâm …Nxe4!',
        },
        {
          type: 'board-spotter',
          fen: 'e4 g6 d4 Bg7 c4 d6 Nc3 Nc6 Be3 e5 d5 Nce7 g4',
          side: 'black',
          prompt:
            'Trắng vội đẩy g4 tấn công cánh Vua khi chưa phát triển xong. Chạm vào ô tốt phản công (…f5!) xé toang cánh Vua và trung tâm Trắng ngay lập tức!',
          targets: ['f5'],
          explanation:
            '7…f5! (Stockfish #1) trừng phạt ngay nước g4 vội vàng của Trắng, mở cột f và kích hoạt Tượng g7!',
        },
      ],
    },
    {
      id: 'modern-b-improve',
      title: 'Cải thiện quân: Tượng Rồng g7, Mã d7/e7 & Phối hợp quân',
      body: [
        'Nguyên tắc: Khác biệt lớn nhất giữa kỳ thủ 1400 và kỳ thủ 2000+ khi cầm Phòng thủ Hiện đại nằm ở cách xếp 3 quân nhẹ: Tượng g7, Mã cánh Hậu và Mã cánh Vua.',
        'Cải thiện quân: (1) Tượng Rồng g7 là linh hồn cả ván cờ — bình thường TUYỆT ĐỐI giữ sống nó (chỉ đổi …Bxc3+ trong biến Pterodactyl hoặc Benoni khi bạn phá nát được cặp tốt cánh Hậu Trắng và chiếm được Hậu …Qa5!); (2) Ưu tiên đặt Mã cánh Hậu ở d7 (thay vì c6) để KHÔNG chắn đường chéo Tượng g7 và hỗ trợ cả hai đòn phá …c5 lẫn …e5; (3) Trì hoãn …Nf6 (hoặc đặt Mã cánh Vua ở e7/h6) để không bị e5 đuổi nhịp, không chặn Tượng g7, và giữ mở đòn …f5!',
        'Cách thực hiện: Khi gặp Hệ thống London (1. d4 g6 2. Bf4), nhớ đưa Hậu lên b6 đánh thẳng vào điểm yếu b2 do Tượng f4 bỏ lại sau khi đã phá …c5 cxd4 exd4!',
        'Sai lầm hay gặp: Phát triển máy móc …Nc6 + …Nf6 ở nước 3–4 (tự tay khóa chặt đường chéo Tượng Rồng g7 và biến thành Phòng thủ Pirc bị động!).',
        'Mẹo nhớ: "Tượng g7 bắn thông đường chéo · Mã đặt d7 (đừng chặn c6) · Mã cánh Vua trì hoãn ở e7/g8!"',
      ].join('\n'),
      activities: [
        {
          type: 'board-quiz',
          fen: 'e4 g6 d4 Bg7 Nc3 d6 Be3 a6 Qd2 b5 f3',
          side: 'black',
          prompt:
            'Trong Tiger’s Modern, vì sao Đen ưu tiên phát triển Mã cánh Hậu lên d7 thay vì c6?',
          options: [
            'Nd7 giữ đường chéo Tượng Rồng g7 mở thông suốt tới b2, hỗ trợ đòn phá …c5/…e5 và tránh bị đẩy d5 đuổi mất nhịp',
            'Vì ô c6 đang bị tốt Trắng tấn công',
            'Vì Mã d7 không bao giờ cần di chuyển nữa',
          ],
          correct: 0,
          explanation:
            'Nd7 là chìa khóa phối hợp quân của Phòng thủ Hiện đại: không chặn đường chéo g7, không chặn tốt c5, và sẵn sàng nhảy vào c5 hoặc b6!',
        },
        {
          type: 'compare-moves',
          fen: 'd4 g6 Bf4 Bg7 e3 d6 Nf3 Nf6 h3 O-O Be2 c5 c3 cxd4 exd4',
          side: 'black',
          arrows: ['Qb6', 'Na6', 'Re8'],
          prompt:
            'Chống Hệ thống London, Đen vừa đổi …cxd4 mở đường. Chọn nước cải thiện Hậu đánh thẳng vào điểm yếu cánh Hậu mà Tượng f4 của Trắng bỏ lại!',
          options: ['Qb6', 'Na6', 'Re8'],
          correct: 0,
          explanation:
            'Qb6! (Stockfish #1) tấn công ngay tốt yếu b2 và gây sức ép lên trung tâm d4, buộc Trắng phải co cụm phòng thủ cánh Hậu.',
        },
        {
          type: 'board-spotter',
          fen: 'e4 g6 d4 Bg7 Nc3 c5 dxc5 Bxc3+ bxc3 Qa5',
          side: 'black',
          prompt:
            'Trong biến Pterodactyl, Đen vừa chấp nhận đổi Tượng Rồng …Bxc3+ để phá vỡ cánh Hậu Trắng rồi tung …Qa5. Chạm vào quân tốt yếu nhất bên cánh Hậu mà Hậu a5 đang tấn công trực tiếp!',
          targets: ['c5'],
          explanation:
            'Hậu a5 vừa tấn công tốt c5, vừa gây áp lực lên cặp tốt chồng c3–c5 và ô a2 — đây là trường hợp đặc biệt mà việc đổi Tượng g7 lấy cấu trúc tốt Trắng hoàn toàn xứng đáng!',
        },
        {
          type: 'priority-sort',
          prompt:
            'Sắp xếp đúng 4 nguyên tắc vàng khi cải thiện quân trong Phòng thủ Hiện đại:',
          items: [
            'Đặt Tượng Rồng g7 lên đường chéo h8–a1 và bảo vệ nó khỏi bị đổi vô ích',
            'Phát triển Mã cánh Hậu ở d7 (hoặc a6) để không chắn đường Tượng g7 và tốt c5',
            'Trì hoãn …Nf6 (hoặc chọn …Ne7) để vô hiệu hóa đòn e5 và giữ đường đẩy …f5',
            'Đưa Xe ra cột c (…Rc8) và Hậu ra a5/b6/c7 phối hợp đánh sập cánh Hậu Trắng',
          ],
          explanation:
            'Khi cả 4 quân nhẹ–nặng Đen đều đứng đúng vị trí không giẫm chân nhau, trung tâm cồng kềnh của Trắng sẽ tự sụp đổ dưới sức ép từ xa!',
        },
      ],
    },
    {
      id: 'modern-b-def-weak',
      title: 'Phòng thủ cánh Vua, Điểm yếu ô đen & Cạm bẫy chí mạng',
      body: [
        'Nguyên tắc: Phòng thủ Hiện đại cho bạn sự linh hoạt tuyệt đối, nhưng nếu vi phạm 4 lưu ý sống còn dưới đây, bạn sẽ thua cháy máy chỉ trong 15 nước!',
        'Điểm yếu cần nhớ: (1) Ô đen quanh Vua Đen (f6, g7, h6) sẽ trở nên cực kỳ mong manh nếu bạn nhập thành ngắn …O-O sớm rồi để Trắng đổi mất Tượng Rồng bằng Bh6!; (2) Mở cột h bằng h4–h5: nếu thấy Trắng đẩy h4 sớm trong Đòn 150, Đen PHẢI phản xạ kiểm tra ngay nước khóa …h5!; (3) Chơi máy móc 1…g6 trước 1. b3 (Nimzo–Larsen) là sai lầm chiến lược vì 2. Bb2 sẽ đè nát đường chéo a1–h8 — gặp 1. b3 phải chiếm ngay 1…e5!; (4) Mất nhịp phát triển nếu ăn tham tốt sớm khi Vua còn kẹt giữa bàn.',
        'Phòng thủ & Phòng ngừa: Trì hoãn …Nf6 không chỉ tránh e5 mà còn giăng bẫy tử thần: vì Mã g8 vẫn đang canh ô h6, nếu Trắng quen tay đi Bh6?? định đổi Tượng Rồng, Đen ăn ngay …Nxh6! (hoặc …Bxh6 Qxh6?? Nxh6!) lời trắng một quân!',
        'Sai lầm hay gặp: Đi …O-O theo quán tính khi Trắng đang chuẩn bị Be3–Qd2–h4–h5, hoặc đi máy móc 1…g6 khi Trắng mở 1. b3.',
        'Mẹo nhớ: "Thấy h4 sớm → Khóa …h5 · Thấy Bh6?? khi chưa đi …Nf6 → Ăn gọn …Nxh6! · Gặp 1. b3 → Đi 1…e5 (đừng …g6)!"',
      ].join('\n'),
      activities: [
        {
          type: 'board-quiz',
          fen: 'b3',
          side: 'black',
          prompt:
            'Đối thủ mở màn bằng 1. b3 (Nimzo–Larsen). Tại sao người chơi Phòng thủ Hiện đại KHÔNG nên đi máy móc 1…g6?',
          options: [
            'Vì 2. Bb2 sẽ chiếm ngay đường chéo dài a1–h8, gây áp lực trực tiếp vào g7 và Xe h8 — thay vào đó hãy chiếm trung tâm 1…e5!',
            'Vì nước 1…g6 không hợp lệ sau 1. b3',
            'Vì Trắng dọa chiếu bí ở nước 2',
          ],
          correct: 0,
          explanation:
            'Đừng bao giờ chơi khai cuộc như robot! Trước 1. b3, nước 1…e5! vừa chiếm trung tâm vừa dựng bức tường chắn ngang đường chéo Tượng b2.',
        },
        {
          type: 'blunder-timer',
          fen: 'e4 g6 d4 Bg7 Nc3 d6 Be3 a6 Qd2 Nd7',
          side: 'black',
          candidateSan: 'Bh6',
          seconds: 15,
          options: [
            'Trắng đi chuẩn — buộc đổi mất Tượng Rồng g7 của Đen',
            'Trắng mắc bẫy chí mạng — quên Mã g8 của Đen vẫn đang canh h6!',
          ],
          correct: 1,
          line: ['Nxh6'],
          prompt:
            'Trắng vừa đi 6. Bh6 (mũi tên vàng) theo thói quen chống Pirc, muốn đổi Tượng Rồng g7. Trắng có mắc bẫy không?',
          explanation:
            '6. Bh6?? là cái bẫy kinh điển nhất của Phòng thủ Hiện đại (+464 cp cho Đen!): vì Đen CHƯA đi …Nf6 nên Mã g8 vẫn đứng canh ô h6 — Đen ăn ngay 6…Nxh6! (hoặc 6…Bxh6! 7. Qxh6?? Nxh6!) lời trắng một quân!',
        },
        {
          type: 'compare-moves',
          fen: 'e4 g6 d4 Bg7 Nc3 d6 Be3 a6 Qd2 b5 h4',
          side: 'black',
          arrows: ['h5', 'e6', 'c6'],
          prompt:
            'Trắng lập tức phóng 6. h4 định mở toang cột h tấn công cánh Vua. Chọn nước phòng ngừa khóa cột h chuẩn xác nhất trước khi Trắng đẩy tiếp h5!',
          options: ['h5', 'e6', 'c6'],
          correct: 0,
          explanation:
            '6…h5! khóa cứng bão tốt cánh Vua của Trắng ngay từ trong trứng nước. Nếu đi chậm …e6 hay …c6, Trắng sẽ tung ngay 7. h5 xé nát cánh Vua Đen!',
        },
        {
          type: 'board-spotter',
          fen: 'e4 g6 d4 Bg7 Nc3 d6 Be3 Nf6 Qd2 O-O Bh6',
          side: 'black',
          prompt:
            'Ở thế cờ cảnh báo này, Đen đã đi …Nf6 và …O-O quá sớm nên bị Trắng tung Bh6 đổi mất Tượng Rồng. Chạm vào ô yếu màu đen trọng yếu trước mặt Vua Đen sẽ bị bỏ hở ngay sau khi Tượng g7 bị đổi mất!',
          targets: ['g7'],
          explanation:
            'Mất Tượng Rồng ở g7 khi đã nhập thành ngắn để lại lỗ hổng ô đen chết người (g7, f6, h6) cho Hậu Trắng chui thẳng vào chiếu bí!',
        },
      ],
    },
  ],
} satisfies UnitDefinition

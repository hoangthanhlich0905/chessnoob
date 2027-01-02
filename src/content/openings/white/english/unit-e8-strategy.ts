import type { UnitDefinition } from '@models/track.types'

export default {
  id: 'english-w-strategy',
  title: 'Chiến lược Tấn công, Phòng thủ & Điểm yếu',
  lessons: [
    {
      id: 'english-w-atk-qside',
      title: 'Tấn công cánh Hậu (a3–Rb1–b4) & Khẩu pháo Tượng g2',
      body: [
        'Nguyên tắc: Khai cuộc Anh (1. c4) là "Sicilia có thêm một nhịp" — thay vì lao vào trung tâm từ nước 2, Trắng dựng khẩu pháo đường chéo dài Bg2 (h1–a8) bắn xuyên qua d5 tới b7/a8, rồi tung bão tốt cánh Hậu a3–Rb1–b4–b5 bóp nghẹt toàn bộ cánh Hậu Đen!',
        'Ý tưởng tấn công: Trong Rồng Đảo ngược (1. c4 e5 2. Nc3 Nf6 3. g3 d5 4. cxd5 Nxd5 5. Bg2), Trắng có 2 lợi thế cấu trúc khủng: (1) Đổi tốt cánh c lấy tốt trung tâm d của Đen và mở cột c cho Xe; (2) Sau a3–b4–Ne4–Nc5 (hoặc b5 đuổi Mã c6), Trắng đánh thẳng vào ô yếu c5, c6 và b7 cùng lúc với tia bắn Tượng g2!',
        'Cách thực hiện: Luôn đặt Xe ra b1 (hoặc chuẩn bị a3) trước khi đẩy b4 để tránh bị Tượng g7 của Đen bắt hở Xe góc a1, đồng thời mở đường chéo g2 bằng cách xoay Mã Ne4 hoặc Nd2 đúng lúc.',
        'Sai lầm hay gặp: Nhốt chết Tượng g2 sau chuỗi tốt của chính mình hoặc đánh chậm bên cánh Hậu để Đen kịp đẩy …a5 khóa chết b4 và phản công cánh Vua bằng …f5–f4.',
        'Mẹo nhớ: "Tượng g2 bắn đường chéo h1–a8 + Xe cột c/b + Bão tốt a3–b4–b5 = Nghiền nát cánh Hậu!"',
      ].join('\n'),
      activities: [
        {
          type: 'board-quiz',
          fen: 'c4 e5 Nc3 Nf6 g3 d5 cxd5 Nxd5 Bg2 Nb6 Nf3 Nc6 O-O Be7 a3 O-O',
          side: 'white',
          prompt:
            'Trong thế Rồng Đảo ngược sau 8…O-O, vì sao nước 9. b4 lại là kế hoạch tấn công chủ lực của Khai cuộc Anh?',
          options: [
            'Mở rộng không gian cánh Hậu, đe dọa đẩy tiếp b5 đuổi Mã c6 (làm suy yếu tốt e5) và phối hợp cùng đường chéo dài Tượng g2',
            'Để thí tốt miễn phí nhằm đổi Hậu sớm',
            'Để đưa Vua Trắng chạy sang cánh Hậu',
          ],
          correct: 0,
          explanation:
            'b4 là mũi khoan kinh điển của Sicilia Đảo ngược: vừa lấn đất cánh Hậu, vừa đe dọa b5 hất Mã c6 khỏi chốt bảo vệ e5, mở đường cho c5/d6 yếu đi.',
        },
        {
          type: 'compare-moves',
          fen: 'c4 e5 Nc3 Nf6 g3 d5 cxd5 Nxd5 Bg2 Nb6 Nf3 Nc6 O-O Be7 a3 O-O',
          side: 'white',
          arrows: ['b4', 'h3', 'Kh1'],
          prompt:
            'Trắng đã chuẩn bị sẵn a3 và nhập thành xong. Chọn nước khởi động chiến dịch tấn công cánh Hậu chuẩn xác nhất!',
          options: ['b4', 'h3', 'Kh1'],
          correct: 0,
          explanation:
            'b4! (Stockfish #1) chiếm ngay không gian cánh Hậu trước khi Đen kịp đi …a5 khóa chặt. Các nước chờ như h3 hay Kh1 trao lại thế chủ động cho Đen.',
        },
        {
          type: 'board-spotter',
          fen: 'c4 e5 Nc3 Nf6 g3 d5 cxd5 Nxd5 Bg2 Nb6 Nf3 Nc6 O-O Be7 a3 O-O b4 Be6 d3 f6',
          side: 'white',
          prompt:
            'Trắng chuẩn bị nhảy Mã Ne4 để mở lại đường chéo Tượng g2. Chạm vào ô tiền đồn cánh Hậu (được tốt b4 yểm trợ) mà Mã e4 sắp nhảy tiếp tới để khóa chết cánh Hậu Đen.',
          targets: ['c5'],
          explanation:
            'Tuyến Nc3 → Ne4 → Nc5 là đòn đánh thương hiệu của Rồng Đảo ngược: từ c5, Mã tấn công b7, d7 và Tượng e6 cùng lúc!',
        },
        {
          type: 'priority-sort',
          prompt:
            'Sắp xếp đúng 4 bước thực hiện chiến dịch tấn công cánh Hậu chuẩn GM trong Khai cuộc Anh:',
          items: [
            'Hoàn tất fianchetto g3–Bg2 và nhập thành ngắn an toàn',
            'Chuẩn bị bệ phóng cánh Hậu bằng a3 và/hoặc Rb1 (tránh đường chéo Tượng Đen)',
            'Đẩy b4 giành đất cánh Hậu và đe dọa b5 đuổi Mã c6',
            'Mở thông đường chéo Bg2 và cắm Mã vào tiền đồn c5/d5 hoặc đẩy b5 đánh sập cánh Hậu',
          ],
          explanation:
            'Nhịp điệu g3–Bg2 → O-O → a3/Rb1 → b4 → b5/Nc5 là công thức giúp Botvinnik, Kasparov và Carlsen thắng hàng trăm ván Khai cuộc Anh.',
        },
      ],
    },
    {
      id: 'english-w-atk-botvinnik',
      title: 'Hai gọng kìm Botvinnik (Đột phá f4 vs Đột phá b4)',
      body: [
        'Nguyên tắc: Hệ thống Botvinnik (c4–d3–e4 + g3–Bg2 + Nc3–Nge2) là vũ khí dễ áp dụng và đáng sợ nhất của Khai cuộc Anh vì bạn có sẵn HAI mũi phá ở hai cánh khác nhau để chọn theo cách phòng thủ của Đen.',
        'Ý tưởng tấn công: (1) Nếu Đen phòng thủ cánh Vua hoặc đi …f5, Trắng đổi exf5 rồi tung đòn f4! mở cột f và đánh thẳng thành Vua Đen (vì Mã đặt ở e2 nên KHÔNG chặn tốt f!); (2) Nếu Đen đóng cánh Vua bằng …c5–…e5, Trắng chuyển sang cánh Hậu đánh a3–Rb1–b4 phá nát tốt c5–d6!',
        'Cách thực hiện: Luôn phát triển Mã cánh Vua lên e2 (Nge2) thay vì f3 trong Hệ Botvinnik — điều đó vừa giữ đường chéo Tượng g2 luôn thông suốt, vừa chừa đường cho tốt f2 đẩy lên f4!',
        'Sai lầm hay gặp: Phát triển Mã lên f3 theo thói quen (tự chặn cả Tượng g2 lẫn đường đẩy f4!), hoặc vội đẩy f4 khi Vua chưa nhập thành và trung tâm còn lỏng.',
        'Mẹo nhớ: "Tam giác c4–d3–e4 + Nge2 = Khóa chết d5, giữ thoáng g2, thích thì đánh f4, cần thì đánh b4!"',
      ].join('\n'),
      activities: [
        {
          type: 'board-quiz',
          fen: 'c4 e5 Nc3 Nc6 g3 g6 Bg2 Bg7 e4 d6',
          side: 'white',
          prompt:
            'Trong Hệ thống Botvinnik (c4–d3–e4 + Bg2), tại sao Trắng gần như luôn phát triển Mã cánh Vua lên e2 thay vì f3?',
          options: [
            'Để không chắn đường chéo Tượng g2 và giữ mở đường đẩy tốt f2–f4 tấn công cánh Vua',
            'Vì ô f3 bị tốt Đen tấn công',
            'Vì Mã e2 sắp đi về g1 ngay nước sau',
          ],
          correct: 0,
          explanation:
            'Nge2 chính là bí quyết của Botvinnik: giữ đường chéo h1–a8 mở toang cho Tượng g2 và chuẩn bị sẵn cú đấm f4!',
        },
        {
          type: 'compare-moves',
          fen: 'c4 e5 Nc3 Nc6 g3 g6 Bg2 Bg7 e4 d6',
          side: 'white',
          arrows: ['Nge2', 'Nf3', 'Nh3'],
          prompt:
            'Trắng đã dựng khung Botvinnik (c4–e4 + Bg2). Chọn ô phát triển Mã cánh Vua tối ưu nhất để giữ toàn bộ ý đồ f4 và đường chéo g2!',
          options: ['Nge2', 'Nf3', 'Nh3'],
          correct: 0,
          explanation:
            'Nge2! (Stockfish #1) hỗ trợ cả d4 lẫn c3, không chặn Tượng g2 và giữ ngỏ đòn phá cánh Vua f4.',
        },
        {
          type: 'board-spotter',
          fen: 'c4 e5 Nc3 Nc6 g3 g6 Bg2 Bg7 e4 d6 Nge2 f5 d3 Nf6 O-O O-O',
          side: 'white',
          prompt:
            'Trong khung Botvinnik, hai tốt c4–e4 cùng Tượng g2 đều kiểm soát chặt một ô trung tâm không còn tốt nào của Đen canh được. Chạm vào ô tiền đồn đó!',
          targets: ['d5'],
          explanation:
            'Ô d5 là trái tim của Hệ Botvinnik: Trắng có thể cắm Nd5 bất cứ lúc nào để bóp nghẹt trung tâm và ép Đen đổi quân bất lợi.',
        },
        {
          type: 'compare-moves',
          fen: 'c4 e5 Nc3 Nc6 g3 g6 Bg2 Bg7 e4 d6 Nge2 f5 d3 Nf6 O-O O-O',
          side: 'white',
          arrows: ['Nd5', 'a3', 'Rb1'],
          prompt:
            'Đen vừa nhập thành ngắn. Nước chiếm lĩnh tiền đồn trung tâm mạnh nhất của Hệ Botvinnik là gì?',
          options: ['Nd5', 'a3', 'Rb1'],
          correct: 0,
          explanation:
            'Nd5! (Stockfish #1, +35 cp) lập tức thống trị trung tâm d5, gây sức ép lên f6 và c7, chuẩn bị mở cuộc đánh f4 hoặc Bg5.',
        },
      ],
    },
    {
      id: 'english-w-improve',
      title: 'Cải thiện quân, Tiền đồn d5 & Đổi quân chiến lược',
      body: [
        'Nguyên tắc: Khai cuộc Anh là vương quốc của thế trận sâu — bạn thường thắng không phải bằng chiếu bí nước 15 mà nhờ 3 kỹ năng cải thiện quân: chiếm tiền đồn d5, giữ sạch cấu trúc tốt c và quyết định chuẩn xác khi nào đổi Tượng fianchetto.',
        'Cải thiện quân: (1) Nếu Đen ghim Mã c3 bằng …Bb4, đặt Hậu Qc2 (hoặc lùi Nc2 trong biến Bốn Mã) để tránh bị đôi tốt c vô ích — chỉ nhận bxc3 khi nó kéo thêm tốt về trung tâm hỗ trợ d4!; (2) Luôn đặt câu hỏi: có nên đổi Tượng g7 của Đen không? Khi cánh Vua Đen nhập thành với …g6–…Bg7, đổi mất Tượng g7 bằng Bh6/Be3–Qd2 sẽ để hở hàng loạt ô đen quanh Vua Đen!; (3) Đưa Xe vào cột mở c hoặc cột d sau khi phá d4.',
        'Cách thực hiện: Khi Đen đánh Đối xứng (1. c4 c5) và đổi tốt trung tâm, kiểm tra ngay nước Ndb5 (khi Hậu Đen ra b6 sớm) hoặc cxd5 để biến tốt d của Đen thành tốt cô lập yếu!',
        'Sai lầm hay gặp: Tự động để Đen đổi …Bxc3 làm vỡ cánh Hậu mà không thu lại được ưu thế trung tâm d4, hoặc đổi mất Tượng sáng g2 quý giá của mình quá sớm.',
        'Mẹo nhớ: "Tượng g2 là báu vật · Tiền đồn d5 là trái tim · Đổi …Bxc3 chỉ có lợi khi bạn đánh d4!"',
      ].join('\n'),
      activities: [
        {
          type: 'board-quiz',
          fen: 'c4 e5 Nc3 Nf6 g3 Bb4 Bg2 O-O Nf3 Re8 O-O e4',
          side: 'white',
          prompt:
            'Trong biến Bốn Mã (1. c4 e5 2. Nc3 Nf6 3. g3 Bb4 ... 6…e4), Đen vừa đẩy …e4 đuổi Mã f3. Tại sao Trắng rút Nd4 rồi Nc2 thay vì để bị kẹt hay đổi vội?',
          options: [
            'Nd4–Nc2 đưa Mã về ô cực đẹp vừa giữ trung tâm, vừa chuẩn bị đánh vào Tượng b4 (bằng a3) hoặc đẩy tốt f3/d3 phá tốt e4 nhô cao',
            'Vì Mã f3 không còn ô nào khác ngoài h4',
            'Vì Trắng muốn đổi hết quân để hòa',
          ],
          correct: 0,
          explanation:
            'Lộ trình Nf3 → Nd4 → Nc2 là nước cải thiện quân mẫu mực trong Khai cuộc Anh: tránh mất nhịp, củng cố c3/d4 và biến tốt e4 của Đen thành mục tiêu tấn công.',
        },
        {
          type: 'compare-moves',
          fen: 'c4 e5 Nc3 Nf6 g3 Bb4 Bg2 O-O Nf3 Re8 O-O e4',
          side: 'white',
          arrows: ['Nd4', 'Ng5', 'Ne1'],
          prompt:
            'Đen vừa đẩy …e4 đuổi Mã f3 trong biến Bốn Mã. Chọn ô rút Mã linh hoạt và chủ động nhất theo chuẩn Đại kiện tướng!',
          options: ['Nd4', 'Ng5', 'Ne1'],
          correct: 0,
          explanation:
            'Nd4! (Stockfish #1) chiếm tâm bàn cờ và sẵn sàng xoay sang c2 để bảo vệ Mã c3 khỏi bị đôi tốt xấu. Ng5 bị dính …Bxc3 rồi …h6 mất nhịp.',
        },
        {
          type: 'board-spotter',
          fen: 'c4 c5 Nf3 Nf6 Nc3 Nc6 d4 cxd4 Nxd4 e6 g3 Qb6',
          side: 'white',
          prompt:
            'Đen vừa đưa Hậu lên b6 quá sớm để tấn công b2 và Mã d4. Chạm vào ô nhảy Mã (Ndb5) uy hiếp cả d6 lẫn c7 mà Trắng nên chớp lấy ngay!',
          targets: ['b5'],
          explanation:
            'Ndb5! (Stockfish #1) bảo vệ c4 gián tiếp, né đòn của Hậu b6 và lập tức dọa xâm nhập d6/c7 hoặc phản công d5!',
        },
        {
          type: 'priority-sort',
          prompt:
            'Sắp xếp đúng 4 nguyên tắc cải thiện quân & cấu trúc khi chơi Khai cuộc Anh ở trung cuộc:',
          items: [
            'Giữ sống Tượng fianchetto g2 trên đường chéo h1–a8',
            'Kiểm soát chặt tiền đồn trung tâm d5 (không để Đen dễ dàng đẩy …d5)',
            'Chuyển Xe ra cột mở c hoặc cột d và bảo vệ tốt c4 không bị cô lập',
            'Đổi quân xấu của mình lấy quân mạnh nhất của Đen (như Tượng g7 hoặc Mã d4)',
          ],
          explanation:
            'Nắm chắc 4 nguyên tắc này giúp bạn luôn biết mình cần làm gì ở trung cuộc Khai cuộc Anh ngay cả khi đối thủ đánh biến lạ.',
        },
      ],
    },
    {
      id: 'english-w-def-weak',
      title: 'Phòng thủ, Điểm yếu ô d4 & Lưu ý sống còn của 1. c4',
      body: [
        'Nguyên tắc: Khai cuộc Anh cực kỳ vững chắc, nhưng lại có 3 điểm yếu cấu trúc rất đặc trưng mà nếu chủ quan, Trắng sẽ rơi vào thế bị động cả ván.',
        'Điểm yếu cần nhớ: (1) Hố ô d4 trong Hệ Botvinnik (vì tốt c và e đều đã lên hàng 4, không còn tốt nào bảo vệ d4 — Đen luôn nhăm nhe nhảy …Nd4 cắm tiền đồn!); (2) Để Đen tung bão tốt cánh Vua …f5–f4–g5 khi Trắng mải mê đẩy b4 mà quên trung tâm/cánh Vua; (3) Đổi dxe4 quá vội trong biến Bốn Mã (…Bb4 + …e4) để Đen ăn …Bxc3 bxc3 …Nxe4 cướp trắng tốt trung tâm và phá nát cánh Hậu!',
        'Phòng thủ & Phòng ngừa: Trong Hệ Botvinnik, dùng Nge2 và Be3 canh chặt d4 — chỉ đổi quân ở d4 khi Đen mất lợi thế hoặc bạn đã sẵn sàng phản công f4/Nd5. Trước đòn …e4 trong biến Bốn Mã, rút Nd4–Nc2 rồi mới xử lý tốt e4 bằng f3/d3, KHÔNG vội ăn dxe4?? khi Mã c3 đang bị ghim!',
        'Sai lầm hay gặp: Đi máy móc dxe4?? khi Mã c3 đang bị Tượng b4 nhắm, hoặc bỏ quên ô d4 khiến Mã Đen cắm vào d4 vĩnh viễn.',
        'Mẹo nhớ: "Trong Botvinnik luôn canh hố d4 · Gặp …Bb4 + …e4 đừng vội ăn dxe4 · Thấy …f5–f4 hãy đánh trả trung tâm ngay!"',
      ].join('\n'),
      activities: [
        {
          type: 'board-quiz',
          fen: 'c4 e5 Nc3 Nc6 g3 g6 Bg2 Bg7 e4 d6 Nge2 f5 d3 Nf6 O-O O-O',
          side: 'white',
          prompt:
            'Khi Trắng dựng khung Botvinnik (c4–d3–e4), Trắng kiểm soát tuyệt đối ô d5 nhưng phải chấp nhận điểm yếu cấu trúc cố hữu nào?',
          options: [
            'Ô d4 không còn tốt Trắng nào bảo vệ được, nên phải luôn dùng quân nhẹ (Nge2, Be3) canh giữ không cho Mã Đen cắm vào d4',
            'Ô h1 bị bỏ trống hoàn toàn',
            'Tốt a2 không thể di chuyển nữa',
          ],
          correct: 0,
          explanation:
            'Mọi cấu trúc đều có giá phải trả: c4–e4 khóa cứng d5 nhưng tạo hố d4. Biết rõ điều này giúp bạn chủ động giữ Nge2/Be3 kiểm soát d4 cả ván.',
        },
        {
          type: 'board-spotter',
          fen: 'c4 e5 Nc3 Nc6 g3 g6 Bg2 Bg7 e4 d6 Nge2 f5 d3 Nf6 O-O O-O',
          side: 'white',
          prompt:
            'Chạm vào ô "hố yếu" cố hữu trong khung Botvinnik mà Trắng bắt buộc phải dùng quân nhẹ canh giữ để ngăn Mã Đen xâm nhập.',
          targets: ['d4'],
          explanation:
            'Vì tốt c đã lên c4 và tốt e đã lên e4, không còn tốt Trắng nào giữ được ô d4 — luôn kiểm soát d4 bằng quân nhẹ và đừng để Đen đặt Mã bất tử tại đây!',
        },
        {
          type: 'blunder-timer',
          fen: 'c4 e5 Nc3 Nf6 Nf3 Nc6 g3 Bb4 Bg2 O-O O-O Re8 d3 e4',
          side: 'white',
          candidateSan: 'dxe4',
          seconds: 15,
          options: [
            'An toàn — ăn gọn tốt trung tâm e4 của Đen',
            'Sai lầm — Đen đổi …Bxc3 phá cấu trúc rồi ăn lại …Nxe4 vượt trội!',
          ],
          correct: 1,
          line: ['Bxc3'],
          prompt:
            'Đen vừa đẩy …e4 trong biến Bốn Mã khi Tượng b4 đang nhắm Mã c3. Nếu Trắng vội ăn 8. dxe4, nước này có an toàn không?',
          explanation:
            '8. dxe4? dính ngay 8…Bxc3! 9. bxc3 Nxe4 — Đen phá nát cặp tốt cánh Hậu Trắng và lấy lại tốt e4 cực dễ. Nước đúng là 8. Nd4 hoặc 8. Ne1 giữ chắc cấu trúc!',
        },
        {
          type: 'blunder-timer',
          fen: 'c4 e5 Nc3 Nc6 g3 Nf6 Bg2 Bb4 Nd5 Nxd5 cxd5 Ne7 Nf3',
          side: 'white',
          candidateSan: 'd6',
          seconds: 15,
          options: [
            'Đen an toàn — chỉ là nước mở đường phát triển Tượng c8',
            'Đen mắc bẫy lớn — Trắng có đòn chiếu đôi ăn sống Tượng b4!',
          ],
          correct: 1,
          line: ['Qa4+'],
          prompt:
            'Giả sử Đen vừa đẩy nước tự động 7…d6 (mũi tên vàng) mà quên Tượng b4 đang đứng không có quân giữ. Đen có dính bẫy không?',
          explanation:
            '7…d6?? là cái bẫy siêu phổ biến trong Khai cuộc Anh: 8. Qa4+! chiếu Vua e8 và bắt sống Tượng b4 không thể cứu! Đây cũng là lý do khi cầm Trắng bạn luôn phải canh đòn Qa4+!',
        },
      ],
    },
  ],
} satisfies UnitDefinition

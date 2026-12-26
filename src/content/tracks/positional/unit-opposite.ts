import type { UnitDefinition } from '@models/track.types'
export default {
  id: 'positional-opposite',
  title: 'Nhập thành trái chiều & Bão tốt',
  lessons: [
    {
      id: 'positional-opposite-lesson',
      title: 'Nhập thành trái chiều & Bão tốt',
      body: [
        'Nguyên tắc: Khi hai Vua nhập thành khác cánh (O-O đối đầu O-O-O), ván cờ lập tức biến thành một CUỘC ĐUA TỐC ĐỘ sinh tử. Quy tắc số 1 của cuộc đua: bên nào mở cột dọc vào thành Vua đối phương TRƯỚC sẽ thắng — một nhịp (1 tempo) ở đây quý hơn cả một quân tốt!',
        'Cách thực hiện: (1) Săn "Điểm móc tốt" (Pawn Hook) — hễ đối thủ đã đẩy tốt trước Vua (như ...g6 hoặc ...h6), hãy lao tốt mình lên đâm thẳng vào điểm móc đó (h4–h5 hxg6) để mở cột nhanh nhất, sẵn sàng thí 1–2 tốt để mở đường cho Xe và Hậu; (2) Hạn chế tối đa việc đẩy tốt trước Vua MÌNH khi chưa thật sự bắt buộc, vì mỗi nước đẩy tốt lại tự tạo điểm móc cho địch công phá; (3) Nếu trung tâm chưa khóa chặt, luôn cân nhắc đòn phản kích trung tâm (...d5! hoặc ...e5!) để đánh vỡ cuộc tấn công cánh của địch.',
        'Sai lầm hay gặp: Co cụm đẩy tốt b3/a3 phòng thủ thụ động khi đối thủ đang lao bão tốt tới (vừa mất nhịp đua, vừa tự dâng điểm móc mở cột cho địch!).',
        'Mẹo nhớ: "Nhập thành trái chiều là cuộc đua mở cột — Săn điểm móc của địch, đừng tạo điểm móc trước Vua mình, và sẵn sàng thí tốt để mở cột trước!"',
      ].join('\n'),
      activities: [
        {
          type: 'board-quiz',
          prompt:
            'Trong thế cờ Nhập thành trái chiều (O-O-O đấu O-O), tại sao việc tùy tiện đẩy tốt trước Vua của chính mình (như …h6 hay a3) lại thường là sai lầm nghiêm trọng?',
          options: [
            'Vì nó vừa tốn một nhịp quý giá trong cuộc đua, vừa tạo "điểm móc tốt" giúp đối thủ đổi tốt mở cột nhanh hơn',
            'Vì nó làm Vua không được đi sang cột khác',
            'Vì đẩy tốt sẽ khiến Xe mất quyền đi dọc cột',
          ],
          correct: 0,
          explanation:
            'Một hàng tốt nguyên vẹn (f7–g7–h7) khó mở cột hơn rất nhiều so với hàng tốt đã nhô lên ở g6 hay h6. Đừng tự tạo điểm móc trừ khi thật cần thiết!',
        },
        {
          type: 'board-spotter',
          fen: 'r2q1rk1/pp1bppb1/3p1npp/n6P/3NP3/2N1BP2/PPP1Q1P1/2KR1B1R w - - 0 12',
          prompt: 'Chạm vào "điểm móc tốt" trước thành Vua Đen mà tốt h5 của Trắng vừa chạm tới để xé toang cột h.',
          targets: ['g6'],
          explanation:
            'Tốt g6 (trong thế Rồng Sicilia) là điểm móc kinh điển: chỉ cần Trắng đẩy h4–h5 và hxg6 là toàn bộ cột h mở toang thẳng vào Vua g8.',
        },
        {
          type: 'compare-moves',
          fen: 'r2q1rk1/pp1bppb1/3p1npp/n6P/3NP3/2N1BP2/PPP1Q1P1/2KR1B1R w - - 0 12',
          arrows: ['hxg6', 'Kb1', 'a3'],
          prompt: 'Cuộc đua Nhập thành trái chiều đang căng thẳng! Chọn nước mạnh nhất để mở cột công thành trước đối thủ:',
          explanation:
            'hxg6! lập tức xé toang lá chắn Vua Đen và mở đường cho Xe h1 + Tượng e3 đánh thẳng vào h6/g7. Các nước chậm như a3 hay Kb1 sẽ biếu nhịp cho Đen phản công ở cột c.',
          options: ['hxg6', 'Kb1', 'a3'],
          correct: 0,
        },
        {
          type: 'tactical-puzzle',
          fen: 'r2q1rk1/pp1bppb1/3p1npp/n6P/3NP3/2N1BP2/PPP1Q1P1/2KR1B1R w - - 0 12',
          line: ['hxg6', 'fxg6', 'Bxh6'],
          prompt: 'Mở cột h trong cuộc đua nhập thành trái chiều: Đổi tốt điểm móc và dọn sạch lớp bảo vệ ô đen!',
          explanation:
            'hxg6 fxg6 Bxh6! vừa mở toang cột h cho Xe h1, vừa loại bỏ Tượng fianchetto g7 — lá chắn duy nhất bảo vệ các ô đen quanh Vua g8.',
        },
      ],
    },
  ],
} satisfies UnitDefinition

import type { UnitDefinition } from '@models/track.types'
export default {
  id: 'endgames-vancura',
  title: 'Phòng thủ Vancura',
  lessons: [
    {
      id: 'endgames-vancura-lesson',
      title: 'Phòng thủ Vancura',
      body: [
        "Nguyên tắc: Khi phải phòng thủ tàn cuộc Xe chống TỐT BIÊN (cột a hoặc h) đã tiến lên hàng 6 và Xe đối phương đứng ngay trước tốt (tại a8), thế Philidor không dùng được — nhưng PHÒNG THỦ VANCURA giúp bạn cứu hòa chuẩn xác 100%!",
        "Cách thực hiện: Đặt Vua bên thủ ở cánh an toàn (thường g7/h7) và đặt Xe bên thủ ở HÀNG 6 TỪ XA (ví dụ Rf6 tấn công ngang vào tốt a6). Khi đối thủ đẩy Vua tiến lên hỗ trợ tốt, dùng Xe chiếu ngang từ cột f/g để đẩy Vua địch lùi lại, rồi quay ngay về tấn công ngang tốt a6! Với các tàn Xe khác, luôn nhớ quy tắc vàng: đặt Vua mình ở CÁNH NGẮN (Short Side) để nhường CÁNH DÀI (Long Side) cho Xe chiếu từ xa!",
        "Sai lầm hay gặp: Kéo Xe về sau lưng tốt a6 thụ động hoặc đẩy Vua sang cánh dài làm vướng đường chiếu ngang của chính Xe mình.",
        "Mẹo nhớ: \"Vancura: Đánh NGANG vào tốt biên hàng 6 từ xa; Các tàn Xe khác: Vua về cánh ngắn — Xe chiếu từ cánh dài!\"",
      ].join('\n'),
      activities: [
        {
          type: 'board-quiz',
          prompt: 'Cách gây sức ép điển hình của Vancura?',
          options: [
            'Xe đánh ngang tốt biên',
            'Nhốt xe trong góc',
            'Đổi xe bằng mọi giá',
          ],
          correct: 0,
          explanation:
            'Gặp tốt biên còn ở hàng sáu và xe chặn trước nó, dùng xe đánh ngang vào tốt từ xa. Giữ khoảng cách chiếu bên sườn. Trong thế khác, vua thường về cánh ngắn để xe có cánh dài.',
        },
        {
          type: 'board-spotter',
          fen: 'R7/6k1/P4r2/1K6/8/8/8/8 w - - 0 1',
          prompt: 'Xe đen đang tấn công ngang tốt nào?',
          targets: ['a6'],
          explanation:
            'Gặp tốt biên còn ở hàng sáu và xe chặn trước nó, dùng xe đánh ngang vào tốt từ xa. Giữ khoảng cách chiếu bên sườn. Trong thế khác, vua thường về cánh ngắn để xe có cánh dài.',
          skeleton: false,
        },
        {
          type: 'live-stockfish',
          fen: 'R7/6k1/P4r2/1K6/8/8/8/8 w - - 0 1',
          plies: 8,
          prompt: 'Giữ thế trong 4 nước hoặc chiếu bí sớm.',
          explanation: 'Đừng để mất lợi thế sau một nước sơ suất.',
        },
        {
          type: 'tactical-puzzle',
          line: ['Rf5+'],
          fen: 'R7/6k1/P4r2/1K6/8/8/8/8 b - - 0 1',
          prompt: 'Giữ khoảng cách trên cột f, chiếu ngang để ngăn vua tới c6.',
          explanation:
            'Xe f5 chiếu từ bên sườn. Sau khi vua né, hãy tính đường quay về hàng sáu để lại công kích tốt biên.',
        },
      ],
    },
  ],
} satisfies UnitDefinition

import type { UnitDefinition } from '@models/track.types'
export default {
  id: 'pawn-structures-centres',
  title: 'Bốn kiểu trung tâm',
  lessons: [
    {
      id: 'pawn-structures-centres-lesson',
      title: 'Bốn kiểu trung tâm',
      body: [
        "Nguyên tắc: Kế hoạch trung cuộc của bạn phụ thuộc 100% vào KIỂU TRUNG TÂM hiện tại. Có 4 kiểu trung tâm cốt lõi: Trung tâm Mở (Open), Trung tâm Kín (Closed), Trung tâm Di động (Mobile) và Trung tâm Còn căng (Tension).",
        "Cách thực hiện: Đọc đúng kiểu trung tâm để chọn ngay vũ khí chuẩn: (1) Trung tâm MỞ → ưu tiên nhịp phát triển, cột mở cho Xe và sức mạnh đường chéo của Cặp Tượng; (2) Trung tâm KÍN (xích tốt khóa chặt) → tấn công hai cánh theo hướng mũi tên tốt, điều Mã dài hơi không sợ mất nhịp; (3) Trung tâm DI ĐỘNG (như cặp d4–e4) → hỗ trợ đẩy tiến ép nghẹt địch; (4) Trung tâm CÒN CĂNG → giữ vững quân trung tâm và chọn đúng thời điểm mở khóa.",
        "Sai lầm hay gặp: Áp dụng lối đánh chậm xoay Mã vào trung tâm mở (bị nghiền nát vì mất nhịp), hoặc cố lao quân tấn công trực diện trung tâm khi nó đã khóa cứng bằng xích tốt.",
        "Mẹo nhớ: \"Trung tâm MỞ đánh bằng nhịp & Tượng — Trung tâm KÍN đánh vào hai cánh & xoay Mã!\"",
      ].join('\n'),
      activities: [
        {
          type: 'board-spotter',
          fen: 'e4 e6 d4 d5 e5 c5 c3',
          prompt:
            'Tìm đầu xích tốt trắng. Khi trung tâm khóa chặt, kế hoạch nào hợp lý hơn?',
          targets: ['e5'],
          explanation:
            'Trung tâm mở ưu tiên nhịp và tượng. Trung tâm kín cho phép xoay mã và đánh biên. Trung tâm di động có thể tiến ép. Trung tâm còn căng đòi hỏi tính thời điểm đổi.',
          skeleton: true,
          options: [
            'Cơ động quân sang cánh có lợi',
            'Đưa cả hai xe ra giữa tốt khóa',
            'Chiếu liên tục bằng hậu',
          ],
          correct: 0,
        },
        {
          type: 'board-spotter',
          fen: 'e4 e6 d4 d5 e5 c5 c3',
          prompt: 'Tìm đầu xích tốt trắng.',
          targets: ['e5'],
          explanation:
            'Trung tâm mở ưu tiên nhịp và tượng. Trung tâm kín cho phép xoay mã và đánh biên. Trung tâm di động có thể tiến ép. Trung tâm còn căng đòi hỏi tính thời điểm đổi.',
          skeleton: false,
        },
        {
          type: 'tactical-puzzle',
          line: ['c5'],
          fen: 'e4 e6 d4 d5 e5',
          prompt: 'Trung tâm đã khóa. Dùng tốt c tấn công chân xích trắng.',
          explanation:
            'Tốt e5 lấy không gian nhưng dựa vào d4. Đen có thể tăng sức ép bằng mã c6 và hậu b6.',
        },
        {
          type: 'tactical-puzzle',
          line: ['exd4', 'Nxd4'],
          fen: 'e4 e5 Nf3 Nc6 d4',
          prompt: 'Mở trung tâm bằng cách đổi tốt e5.',
          explanation:
            'Hai tốt trung tâm rời bàn. Cột d và e nửa mở khiến việc chậm phát triển quân nguy hiểm hơn.',
        },
      ],
    },
  ],
} satisfies UnitDefinition

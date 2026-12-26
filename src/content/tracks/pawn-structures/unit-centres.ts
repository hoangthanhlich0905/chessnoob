import type { UnitDefinition } from '@models/track.types'
export default {
  id: 'pawn-structures-centres',
  title: 'Bốn kiểu trung tâm',
  lessons: [
    {
      id: 'pawn-structures-centres-lesson',
      title: 'Bốn kiểu trung tâm',
      body: 'Trung tâm mở ưu tiên nhịp và tượng. Trung tâm kín cho phép xoay mã và đánh biên. Trung tâm di động có thể tiến ép. Trung tâm còn căng đòi hỏi tính thời điểm đổi.',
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

import type { UnitDefinition } from '@models/track.types'
export default {
  id: 'mental-os-clock',
  title: 'Dùng đồng hồ như quân thứ mười bảy',
  lessons: [
    {
      id: 'mental-os-clock-lesson',
      title: 'Dùng đồng hồ như quân thứ mười bảy',
      body: 'Đi nhanh ở thế quen, đều ở thế bình thường, đầu tư thời gian khi cấu trúc sắp đổi. Với cộng giây hãy tích lại thời gian, còn khi không cộng hãy giữ một khoảng dự phòng.',
      activities: [
        {
          type: 'board-quiz',
          prompt: 'Trong ván 15+10, bạn nhận gì sau mỗi nước?',
          options: ['Thêm mười giây', 'Thêm mười phút', 'Không cộng giờ'],
          correct: 0,
          explanation:
            'Đi nhanh ở thế quen, đều ở thế bình thường, đầu tư thời gian khi cấu trúc sắp đổi. Với cộng giây hãy tích lại thời gian, còn khi không cộng hãy giữ một khoảng dự phòng.',
        },
        {
          type: 'blunder-timer',
          seconds: 8,
          fen: 'e4 e5',
          candidateSan: 'Nf3',
          line: [],
          prompt: 'Nf3 có làm mất quân hoặc bị chiếu bí ngay?',
          explanation: 'Mã vừa ra, vừa đánh e5.',
          options: ['An toàn', 'Sai lầm'],
          correct: 0,
        },
        {
          type: 'tactical-puzzle',
          fen: '6k1/5ppp/8/8/8/8/5PPP/R5K1 w - - 0 1',
          line: ['Ra8#'],
          prompt: 'Tìm nước quyết định.',
          explanation: 'Xe khóa hàng cuối, ba tốt chặn lối thoát.',
        },
      ],
    },
  ],
} satisfies UnitDefinition

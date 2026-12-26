import type { UnitDefinition } from '@models/track.types'
export default {
  id: 'mental-os-count',
  title: 'Đếm chuỗi ăn đổi',
  lessons: [
    {
      id: 'mental-os-count-lesson',
      title: 'Đếm chuỗi ăn đổi',
      body: 'Tính tới khi không bên nào muốn bắt tiếp. So tổng giá trị mất đi, lần lượt tốt 1, quân nhẹ 3, xe 5, hậu 9. Loại quân bị ghim tuyệt đối và thêm quân hỗ trợ từ xa sau khi đường mở.',
      activities: [
        {
          type: 'board-quiz',
          prompt:
            'Đổi xe lấy mã và một tốt, chênh lệch danh nghĩa là bao nhiêu?',
          options: ['Thiệt một tốt', 'Hòa vật chất', 'Lời một tốt'],
          correct: 0,
          explanation:
            'Tính tới khi không bên nào muốn bắt tiếp. So tổng giá trị mất đi, lần lượt tốt 1, quân nhẹ 3, xe 5, hậu 9. Loại quân bị ghim tuyệt đối và thêm quân hỗ trợ từ xa sau khi đường mở.',
        },
        {
          type: 'blunder-timer',
          seconds: 8,
          fen: 'f3 e5',
          candidateSan: 'g4',
          line: ['Qh4#'],
          prompt: 'g4 có làm mất quân hoặc bị chiếu bí ngay?',
          explanation: 'Đường chéo tới e1 đã mở.',
          options: ['An toàn', 'Sai lầm'],
          correct: 1,
        },
        {
          type: 'capture-math',
          seconds: 10,
          fen: '3q1k2/8/2n5/3p4/4P3/2N5/8/3Q2K1 w - - 0 1',
          line: ['exd5', 'Qxd5', 'Nxd5'],
          options: ['Trắng hơn', 'Đen hơn', 'Cân bằng'],
          correct: 0,
          prompt: 'Sau exd5 Qxd5 Nxd5, bên nào lời quân?',
          explanation:
            'Hai tốt đổi nhau. Hậu Đen lên d5 mà quên mã c3 đang khống chế ô đó.',
        },
        {
          type: 'capture-math',
          seconds: 10,
          fen: '3q1k2/8/5n2/3p4/4P3/2N5/8/3Q2K1 w - - 0 1',
          line: ['exd5', 'Nxd5', 'Nxd5', 'Qxd5', 'Qxd5'],
          options: ['Trắng hơn', 'Đen hơn', 'Cân bằng'],
          correct: 0,
          prompt: 'Tính exd5 Nxd5 Nxd5 Qxd5 Qxd5. Ai lời quân?',
          explanation:
            'Tốt và mã đã đổi hết. Hậu Trắng ăn cuối cùng nên Trắng lời hậu.',
        },
      ],
    },
  ],
} satisfies UnitDefinition

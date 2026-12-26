import type { UnitDefinition } from '@models/track.types'
export default {
  id: 'calculation-blind',
  title: 'Tính mù từng lớp',
  lessons: [
    {
      id: 'calculation-blind-lesson',
      title: 'Tính mù từng lớp',
      body: 'Sau mỗi nửa nước, xóa hình quân ở ô cũ rồi đặt lại tại ô mới trong đầu. Kiểm tra đường vừa mở trước khi tính sâu thêm.',
      activities: [
        {
          type: 'board-quiz',
          prompt: 'Sau một nước ăn, lỗi hình ảnh lưu lại là gì?',
          options: [
            'Quên thời gian ván đấu',
            'Vẫn tưởng quân cũ ở đó',
            'Nhầm điểm thưởng',
          ],
          correct: 1,
          explanation:
            'Sau mỗi nửa nước, xóa hình quân ở ô cũ rồi đặt lại tại ô mới trong đầu. Kiểm tra đường vừa mở trước khi tính sâu thêm.',
        },
        {
          type: 'blind-calc',
          fen: 'e4 e5 Nf3 Nc6 Bc4 Nf6 Ng5 d5 exd5',
          line: ['Nxd5', 'Nxf7', 'Kxf7', 'Qf3+', 'Ke6'],
          prompt: 'Tính …Nxd5 Nxf7 Kxf7 Qf3+ Ke6. Mã Đen ở đâu?',
          options: ['c6 và d5', 'c6 và f6'],
          correct: 0,
          explanation:
            'Sau mỗi nửa nước, xóa hình quân ở ô cũ rồi đặt lại tại ô mới trong đầu. Kiểm tra đường vừa mở trước khi tính sâu thêm.',
        },
        {
          type: 'tactical-puzzle',
          fen: '6rk/6pp/8/4N3/8/8/8/6K1 w - - 0 1',
          line: ['Nf7#'],
          prompt: 'Tìm nước quyết định.',
          explanation: 'Mã chiếu khi vua bị chính xe và tốt của mình vây kín.',
        },
      ],
    },
  ],
} satisfies UnitDefinition

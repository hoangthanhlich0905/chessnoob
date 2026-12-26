import type { UnitDefinition } from '@models/track.types'
export default {
  id: 'positional-exchange',
  title: 'Nghệ thuật đổi quân',
  lessons: [
    {
      id: 'positional-exchange-lesson',
      title: 'Nghệ thuật đổi quân',
      body: 'Trước khi đổi hậu, hãy đánh giá tàn cuộc còn lại. Petrosian có thể nhường xe lấy quân nhẹ để loại mũi tấn công và giữ ô phong tỏa lâu dài.',
      activities: [
        {
          type: 'board-quiz',
          prompt: 'Khi nào phế chất có cơ sở?',
          options: [
            'Chỉ vì xe chưa di chuyển',
            'Đổi lấy phong tỏa bền và loại mối đe dọa',
            'Mọi khi hơn giờ',
          ],
          correct: 1,
          explanation:
            'Trước khi đổi hậu, hãy đánh giá tàn cuộc còn lại. Petrosian có thể nhường xe lấy quân nhẹ để loại mũi tấn công và giữ ô phong tỏa lâu dài.',
        },
        {
          type: 'compare-moves',
          fen: 'e4 e5 Nf3 d6 d4 exd4',
          arrows: ['Nxd4', 'Bb5+', 'Qxd4'],
          prompt: 'Muốn đề nghị đổi hậu ngay trên cột d. Chọn cách bắt lại.',
          explanation:
            'Qxd4 đặt hai hậu trên cùng cột mở, Đen có thể đổi lấy nhịp.',
          options: ['Nxd4', 'Bb5+', 'Qxd4'],
          correct: 2,
        },
        {
          type: 'board-spotter',
          fen: 'e4 e5 Nf3 d6 d4 exd4',
          prompt: 'Chạm quân sắp được bắt lại.',
          targets: ['d4'],
          explanation:
            'Qxd4 đặt hai hậu trên cùng cột mở, Đen có thể đổi lấy nhịp.',
        },
      ],
    },
  ],
} satisfies UnitDefinition

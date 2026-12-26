import type { UnitDefinition } from '@models/track.types'
export default {
  id: 'tactics-basic',
  title: 'Sáu đòn cơ bản',
  lessons: [
    {
      id: 'tactics-basic-lesson',
      title: 'Sáu đòn cơ bản',
      body: 'Chĩa đôi đánh hai mục tiêu. Ghim giữ quân trước, xiên buộc quân trước chạy. Chiếu mở dùng đường vừa thông, chiếu đôi buộc vua di chuyển, bẫy quân khóa mọi ô lui.',
      activities: [
        {
          type: 'board-quiz',
          prompt: 'Khi bị chiếu đôi, quân nào phải di chuyển?',
          options: ['Hậu', 'Vua', 'Xe'],
          correct: 1,
          explanation:
            'Chĩa đôi đánh hai mục tiêu. Ghim giữ quân trước, xiên buộc quân trước chạy. Chiếu mở dùng đường vừa thông, chiếu đôi buộc vua di chuyển, bẫy quân khóa mọi ô lui.',
        },
        {
          type: 'tactical-puzzle',
          fen: '4k2r/8/8/4N3/8/8/8/6K1 w - - 0 1',
          line: ['Nf7'],
          prompt: 'Chĩa xe h8 và ô d8.',
          explanation: 'Mã cùng lúc đánh h8 và d8.',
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

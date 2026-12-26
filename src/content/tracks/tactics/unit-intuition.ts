import type { UnitDefinition } from '@models/track.types'
export default {
  id: 'tactics-intuition',
  title: 'Có đòn hay không?',
  lessons: [
    {
      id: 'tactics-intuition-lesson',
      title: 'Có đòn hay không?',
      body: 'Tính cả phương án đối thủ từ chối nhận quân thí. Nếu không thấy kết quả cụ thể, ưu tiên cải thiện vị trí.',
      activities: [
        {
          type: 'board-quiz',
          prompt: 'Một đòn thí chỉ thắng nếu đối thủ ăn ngay. Bạn cần xét gì?',
          options: [
            'Mọi cách từ chối',
            'Chỉ cách bắt bằng vua',
            'Chỉ vật chất ban đầu',
          ],
          correct: 0,
          explanation:
            'Tính cả phương án đối thủ từ chối nhận quân thí. Nếu không thấy kết quả cụ thể, ưu tiên cải thiện vị trí.',
        },
        {
          type: 'real-intuition',
          fen: 'e4 e5 Bc4 Nc6 Qh5 Nf6',
          candidateSan: 'Qxf7#',
          line: [],
          prompt: 'Qxf7# có chiếu bí ngay không?',
          explanation: 'Tượng c4 bảo vệ hậu ở f7.',
          options: ['Có', 'Không'],
          correct: 0,
        },
        {
          type: 'real-intuition',
          fen: 'e4 e5 Bc4 Nc6 Qh5 g6',
          candidateSan: 'Qxh7',
          line: ['Rxh7'],
          prompt: 'Qxh7 có chiếu bí ngay không?',
          explanation: 'Xe h8 sẽ bắt lại.',
          options: ['Có', 'Không'],
          correct: 1,
        },
        {
          type: 'real-intuition',
          fen: '6k1/5ppp/8/8/8/8/5PPP/R5K1 w - - 0 1',
          candidateSan: 'Ra8#',
          line: [],
          prompt: 'Ra8# có chiếu bí ngay không?',
          explanation: 'Xe khóa hàng cuối, ba tốt chặn lối thoát.',
          options: ['Có', 'Không'],
          correct: 0,
        },
        {
          type: 'real-intuition',
          fen: '6k1/5pp1/7p/8/8/8/5PPP/R5K1 w - - 0 1',
          candidateSan: 'Ra8+',
          line: ['Kh7'],
          prompt: 'Ra8+ có chiếu bí ngay không?',
          explanation: 'Vua chạy đến h7.',
          options: ['Có', 'Không'],
          correct: 1,
        },
      ],
    },
  ],
} satisfies UnitDefinition

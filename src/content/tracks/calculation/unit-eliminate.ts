import type { UnitDefinition } from '@models/track.types'
export default {
  id: 'calculation-eliminate',
  title: 'Loại trừ và so sánh',
  lessons: [
    {
      id: 'calculation-eliminate-lesson',
      title: 'Loại trừ và so sánh',
      body: 'Loại ứng viên khi tìm được phản đòn đủ bác bỏ nó. So các thế cuối còn lại, chú ý quân bị treo sau nước cuối.',
      activities: [
        {
          type: 'board-quiz',
          prompt: 'Đã tìm thấy phản đòn bác bỏ ứng viên đầu. Làm gì tiếp?',
          options: [
            'Chuyển sang ứng viên khác',
            'Chỉ xét nước yếu hơn của địch',
            'Dừng tính mọi nhánh',
          ],
          correct: 0,
          explanation:
            'Loại ứng viên khi tìm được phản đòn đủ bác bỏ nó. So các thế cuối còn lại, chú ý quân bị treo sau nước cuối.',
        },
        {
          type: 'blind-calc',
          fen: 'e4 e5 Nf3',
          line: ['Nc6', 'Bc4', 'Bc5'],
          prompt: 'Sau …Nc6 Bc4 Bc5, hai tượng nằm trên cột nào?',
          options: ['c', 'd'],
          correct: 0,
          explanation:
            'Loại ứng viên khi tìm được phản đòn đủ bác bỏ nó. So các thế cuối còn lại, chú ý quân bị treo sau nước cuối.',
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

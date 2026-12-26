import type { UnitDefinition } from '@models/track.types'
export default {
  id: 'mindset-energy',
  title: 'Kỷ luật trước ván đấu',
  lessons: [
    {
      id: 'mindset-energy-lesson',
      title: 'Kỷ luật trước ván đấu',
      body: 'Khởi động ba phút với năm câu kiểm tra an toàn và năm câu chiếu, ăn, dọa. Khi đang thắng, dừng ba giây trước khi chạm quân. Nếu mệt đến mức bỏ sót nước chiếu, hãy ôn thẻ nhẹ rồi nghỉ.',
      activities: [
        {
          type: 'board-quiz',
          prompt: 'Bạn đang hơn một xe và sắp đổi hậu. Nên kiểm tra gì?',
          options: [
            'Đối phương có nước chiếu xen giữa không',
            'Đối thủ đã mất bao nhiêu điểm',
            'Có thể đi thật nhanh không',
          ],
          correct: 0,
          explanation:
            'Khởi động ba phút với năm câu kiểm tra an toàn và năm câu chiếu, ăn, dọa. Khi đang thắng, dừng ba giây trước khi chạm quân. Nếu mệt đến mức bỏ sót nước chiếu, hãy ôn thẻ nhẹ rồi nghỉ.',
        },
        {
          type: 'priority-sort',
          prompt: 'Chạm theo thứ tự bạn sẽ làm.',
          items: [
            'Kiểm tra mức tập trung',
            'Làm bài khởi động',
            'Bắt đầu ván chậm',
          ],
          explanation:
            'Khởi động ba phút với năm câu kiểm tra an toàn và năm câu chiếu, ăn, dọa. Khi đang thắng, dừng ba giây trước khi chạm quân. Nếu mệt đến mức bỏ sót nước chiếu, hãy ôn thẻ nhẹ rồi nghỉ.',
        },
      ],
    },
  ],
} satisfies UnitDefinition

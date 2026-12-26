import type { UnitDefinition } from '@models/track.types'
export default {
  id: 'mindset-myths',
  title: 'Tám ngộ nhận về tiến bộ',
  lessons: [
    {
      id: 'mindset-myths-lesson',
      title: 'Tám ngộ nhận về tiến bộ',
      body: 'Một hệ khai cuộc hiểu sâu có ích hơn hai mươi hệ học vẹt. Máy giúp thử thế, còn đối thủ thật cho bạn luyện quyết định dưới áp lực. Đan xen bài dễ với bài khó và dành nhiều thời gian hơn cho bước ngoặt.',
      activities: [
        {
          type: 'board-quiz',
          prompt: 'Phải thuộc hai mươi khai cuộc mới tiến bộ được?',
          options: ['Sai', 'Đúng'],
          correct: 0,
          explanation:
            'Một hệ khai cuộc hiểu sâu có ích hơn hai mươi hệ học vẹt. Máy giúp thử thế, còn đối thủ thật cho bạn luyện quyết định dưới áp lực. Đan xen bài dễ với bài khó và dành nhiều thời gian hơn cho bước ngoặt.',
        },
        {
          type: 'board-quiz',
          prompt: 'Chỉ chơi với máy là đủ.',
          explanation: 'Cần tập quyết định dưới áp lực trước người thật.',
          options: ['Đúng', 'Sai'],
          correct: 1,
        },
        {
          type: 'board-quiz',
          prompt: 'Càng nhiều bài khó càng tốt.',
          explanation: 'Trộn cả mẫu dễ để tăng độ nhạy.',
          options: ['Đúng', 'Sai'],
          correct: 1,
        },
        {
          type: 'board-quiz',
          prompt: 'Mọi nước cần tính lâu như nhau.',
          explanation: 'Dành thời gian cho lúc thế cờ thay đổi.',
          options: ['Đúng', 'Sai'],
          correct: 1,
        },
        {
          type: 'board-quiz',
          prompt: 'Thua hai ván nên gỡ ngay.',
          explanation: 'Hãy nghỉ để hạ nhiệt.',
          options: ['Đúng', 'Sai'],
          correct: 1,
        },
        {
          type: 'board-quiz',
          prompt: 'Có thể học từ một ván thắng.',
          explanation: 'Ván thắng vẫn chứa quyết định sai.',
          options: ['Đúng', 'Sai'],
          correct: 0,
        },
        {
          type: 'board-quiz',
          prompt: 'Cờ một phút thay thế hoàn toàn cờ chậm.',
          explanation: 'Cờ chậm cho bạn thời gian kiểm chứng.',
          options: ['Đúng', 'Sai'],
          correct: 1,
        },
        {
          type: 'board-quiz',
          prompt: 'Tự phân tích trước khi bật máy có ích.',
          explanation: 'Làm vậy giúp tìm lỗ hổng tư duy.',
          options: ['Đúng', 'Sai'],
          correct: 0,
        },
      ],
    },
  ],
} satisfies UnitDefinition

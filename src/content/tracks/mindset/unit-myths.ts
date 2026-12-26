import type { UnitDefinition } from '@models/track.types'
export default {
  id: 'mindset-myths',
  title: 'Tám ngộ nhận về tiến bộ',
  lessons: [
    {
      id: 'mindset-myths-lesson',
      title: 'Tám ngộ nhận về tiến bộ',
      body: [
        "Nguyên tắc: Rất nhiều người mắc kẹt mãi ở 1200–1500 vì tin vào những lầm tưởng phổ biến: học vẹt 20 khai cuộc, chỉ cày cờ 1 phút (bullet), chỉ luyện bài siêu khó hoặc đánh cả ngày với bot máy.",
        "Cách thực hiện: Xây chế độ luyện tập chuẩn 2000+: (1) Nắm sâu 1–2 hệ khai cuộc cốt lõi cho mỗi bên thay vì biết lơ mơ 20 khai cuộc; (2) Đan xen bài dễ tăng tốc nhận diện mẫu (Woodpecker) với bài khó rèn tính sâu; (3) Chơi cờ nhanh 10+5 / 15+10 với người thật để rèn bản lĩnh ra quyết định dưới áp lực, và xem lại cả ván THẮNG vì ván thắng cũng ẩn đầy lỗi chiến thuật.",
        "Sai lầm hay gặp: Coi số lượng khai cuộc học thuộc là thước đo trình độ, trong khi thực tế 80% ván đấu phong trào định đoạt ở kỹ năng chiến thuật, tính biến và tàn cuộc.",
        "Mẹo nhớ: \"1 khai cuộc hiểu thấu > 20 khai cuộc học vẹt; Cờ nhanh rèn tư duy, tự phân tích rèn đẳng cấp!\"",
      ].join('\n'),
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

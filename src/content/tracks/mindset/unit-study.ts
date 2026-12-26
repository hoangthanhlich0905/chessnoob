import type { UnitDefinition } from '@models/track.types'
export default {
  id: 'mindset-study',
  title: 'Học cờ thông minh',
  lessons: [
    {
      id: 'mindset-study-lesson',
      title: 'Học cờ thông minh',
      body: 'Sau một ván thua, dành ba phút tự tìm hai nước làm thế cờ xấu đi. Viết lại điều bạn đã tính, rồi mới bật phân tích trên Lichess hoặc Chess.com để đối chiếu. Ghi một lỗi vào Sổ hậu kiểm và luyện lại đúng chỗ đó. Chọn cờ nhanh 15+10 hoặc 10+0 để có thời gian thử cách nghĩ mới.',
      activities: [
        {
          type: 'board-quiz',
          prompt: 'Vừa thua một ván, bạn nên làm gì trước?',
          options: [
            'Tự tìm hai bước ngoặt',
            'Mở ngay gợi ý của máy',
            'Đánh cờ một phút để gỡ',
          ],
          correct: 0,
          explanation:
            'Sau một ván thua, dành ba phút tự tìm hai nước làm thế cờ xấu đi. Viết lại điều bạn đã tính, rồi mới bật phân tích trên Lichess hoặc Chess.com để đối chiếu. Ghi một lỗi vào Sổ hậu kiểm và luyện lại đúng chỗ đó. Chọn cờ nhanh 15+10 hoặc 10+0 để có thời gian thử cách nghĩ mới.',
        },
        {
          type: 'priority-sort',
          prompt: 'Chạm theo thứ tự bạn sẽ làm.',
          items: [
            'Tự tìm hai bước ngoặt',
            'Đối chiếu với máy',
            'Ghi lỗi vào sổ',
            'Luyện lại',
          ],
          explanation:
            'Sau một ván thua, dành ba phút tự tìm hai nước làm thế cờ xấu đi. Viết lại điều bạn đã tính, rồi mới bật phân tích trên Lichess hoặc Chess.com để đối chiếu. Ghi một lỗi vào Sổ hậu kiểm và luyện lại đúng chỗ đó. Chọn cờ nhanh 15+10 hoặc 10+0 để có thời gian thử cách nghĩ mới.',
        },
      ],
    },
  ],
} satisfies UnitDefinition

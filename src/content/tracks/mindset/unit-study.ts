import type { UnitDefinition } from '@models/track.types'
export default {
  id: 'mindset-study',
  title: 'Học cờ thông minh',
  lessons: [
    {
      id: 'mindset-study-lesson',
      title: 'Học cờ thông minh',
      body: [
        "Nguyên tắc: Đánh 20 ván blitz mà không xem lại một ván nào sẽ chỉ lặp đi lặp lại đúng một sai lầm ở mức Elo cũ. Chìa khóa bứt phá lên 2000+ là quy trình hậu kiểm thông minh: tự suy nghĩ TRƯỚC khi nhờ máy chấm điểm.",
        "Cách thực hiện: Ngay sau một ván cờ nhanh (15+10 hoặc 10+0) bị thua, dành đúng 3 phút tự lướt lại ván đấu KHÔNG bật máy, đánh dấu 2 thời điểm bước ngoặt bạn thấy mình bắt đầu yếu đi và ghi ra nước đáng lẽ nên đi. Sau đó mới bật máy phân tích trên Lichess/Chess.com để đối chiếu, rồi ghi đúng 1 nhãn lỗi chính vào Sổ lỗi.",
        "Sai lầm hay gặp: Bật ngay thanh chấm điểm (eval bar) rồi gật gù \"à máy đi nước này hay quá\" mà không hiểu TẠI SAO mình bỏ sót — ngày hôm sau bạn sẽ mắc lại y hệt lỗi cũ.",
        "Mẹo nhớ: \"Tự tìm 2 bước ngoặt → So với máy → Ghi 1 nhãn lỗi → Luyện đúng chương bị hổng\".",
      ].join('\n'),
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

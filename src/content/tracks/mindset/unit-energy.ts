import type { UnitDefinition } from '@models/track.types'
export default {
  id: 'mindset-energy',
  title: 'Kỷ luật trước ván đấu',
  lessons: [
    {
      id: 'mindset-energy-lesson',
      title: 'Kỷ luật trước ván đấu',
      body: [
        "Nguyên tắc: Cờ vua là môn thể thao tiêu hao năng lượng não bộ cực mạnh. Chơi khi mệt mỏi, đói, mất ngủ hoặc thiếu tập trung làm sức tính của bạn tụt ngay 200–300 Elo — và đặc biệt dễ mắc lỗi ở lúc ĐANG THẮNG LỚN.",
        "Cách thực hiện: Trước mỗi phiên đấu xếp hạng, khởi động não đúng 3 phút bằng 5 bài kiểm tra an toàn (blunder check) và 5 câu CCT nhẹ để bật chế độ tập trung. Khi đang hơn lớn vật chất (hơn Hậu/Xe), chủ động đi CHẬM LẠI 3 giây mỗi nước để kiểm tra chiếu bí ngược và bẫy hòa hết nước đi (Stalemate).",
        "Sai lầm hay gặp: Chủ quan \"thắng chắc rồi\" nên đi siêu nhanh ở tàn cuộc rồi tự biếu Hậu hoặc để đối thủ hòa Stalemate, hoặc cố đánh xuyên đêm lúc đã bỏ sót cả nước chiếu 1 bước.",
        "Mẹo nhớ: \"Khởi động 3 phút trước khi đánh — Chậm lại 3 giây lúc sắp thắng — Mệt thì ôn thẻ chứ không đánh rank!\"",
      ].join('\n'),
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

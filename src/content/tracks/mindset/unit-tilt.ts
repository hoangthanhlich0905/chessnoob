import type { UnitDefinition } from '@models/track.types'
export default {
  id: 'mindset-tilt',
  title: 'Giữ bình tĩnh khi thua',
  lessons: [
    {
      id: 'mindset-tilt-lesson',
      title: 'Giữ bình tĩnh khi thua',
      body: [
        "Nguyên tắc: \"Tilt\" (nóng mặt, cay cú muốn gỡ ngay sau khi thua) là kẻ hủy diệt Elo số 1 — nó có thể đốt sạch 100–150 điểm Elo chỉ trong một buổi tối dù trình độ thật của bạn không hề giảm.",
        "Cách thực hiện: Thiết lập quy tắc dừng cứng (Stop-Loss): hễ thua 2 ván xếp hạng liên tiếp hoặc phát hiện mình đang đi nhanh bất thường vì bực tức → đóng ngay bảng xếp hạng, đứng dậy uống nước, chuyển sang giải 5 bài chiến thuật nhẹ hoặc nghỉ hẳn. Trong ván đấu, nếu lỡ biếu quân, hãy chuyển ngay sang tâm thế \"gây khó tối đa\" (tìm chiếu dai, phản công, bẫy hòa).",
        "Sai lầm hay gặp: Thấy đối thủ Elo thấp hơn thì khinh địch đi ẩu, thấy đối thủ Elo cao hơn thì tự co cụm đánh thụ động vì sợ thua, hoặc cố bấm \"Play again\" liên tục để gỡ lại điểm đã mất.",
        "Mẹo nhớ: \"Chơi với bàn cờ, KHÔNG chơi với điểm Elo của đối thủ — Thua 2 ván liên tiếp là dừng ngay!\"",
      ].join('\n'),
      activities: [
        {
          type: 'board-quiz',
          prompt: 'Bạn đang nóng mặt sau hai ván thua. Chọn cách xử lý.',
          options: [
            'Tăng tốc độ để gỡ điểm',
            'Bỏ hết khai cuộc đang học',
            'Nghỉ rồi xem lại một lỗi',
          ],
          correct: 2,
          explanation:
            'Thua hai ván liên tiếp là tín hiệu nghỉ đánh xếp hạng. Đứng dậy uống nước, học một bài nhẹ hoặc giải năm thế cờ. Nếu lỡ mất quân trong ván, hãy tìm cách gây khó bằng chiếu dai, bẫy hết nước đi hoặc phản công. Đừng để tên đối thủ quyết định cách bạn đánh.',
        },
        {
          type: 'priority-sort',
          prompt: 'Chạm theo thứ tự bạn sẽ làm.',
          items: [
            'Dừng đánh xếp hạng',
            'Nghỉ cho bình tĩnh',
            'Giải năm thế cờ',
          ],
          explanation:
            'Thua hai ván liên tiếp là tín hiệu nghỉ đánh xếp hạng. Đứng dậy uống nước, học một bài nhẹ hoặc giải năm thế cờ. Nếu lỡ mất quân trong ván, hãy tìm cách gây khó bằng chiếu dai, bẫy hết nước đi hoặc phản công. Đừng để tên đối thủ quyết định cách bạn đánh.',
        },
      ],
    },
  ],
} satisfies UnitDefinition

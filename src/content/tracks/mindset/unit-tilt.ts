import type { UnitDefinition } from '@models/track.types'
export default {
  id: 'mindset-tilt',
  title: 'Giữ bình tĩnh khi thua',
  lessons: [
    {
      id: 'mindset-tilt-lesson',
      title: 'Giữ bình tĩnh khi thua',
      body: 'Thua hai ván liên tiếp là tín hiệu nghỉ đánh xếp hạng. Đứng dậy uống nước, học một bài nhẹ hoặc giải năm thế cờ. Nếu lỡ mất quân trong ván, hãy tìm cách gây khó bằng chiếu dai, bẫy hết nước đi hoặc phản công. Đừng để tên đối thủ quyết định cách bạn đánh.',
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

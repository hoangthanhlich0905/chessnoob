import type { UnitDefinition } from '@models/track.types'
export default {
  id: 'calculation-vision',
  title: 'Tầm nhìn trong 60 giây',
  lessons: [
    {
      id: 'calculation-vision-lesson',
      title: 'Tầm nhìn trong 60 giây',
      body: [
        "Nguyên tắc: Trước khi tính sâu 4–5 nước, não bạn phải đọc bàn cờ NHANH NHƯ CHỚP không cần liếc viền tọa độ. Tầm nhìn bàn cờ (Board Vision) sắc bén giải phóng dung lượng não để bạn tập trung hoàn toàn vào chiến lược và tính biến.",
        "Cách thực hiện: Luyện đều 4 bài tập tốc độ 60 giây: (1) Tọa độ tức thì (nhận diện ô dưới 1 giây); (2) Màu ô (nhớ mốc a1 là ô ĐEN, h1 là ô TRẮNG — biết màu ô giúp nhìn đường Tượng trong đầu cực nhanh); (3) Săn quân lỏng LPDO (quét sạch quân không có bảo vệ của cả hai bên); (4) Đường nhảy Mã (mỗi bước Mã nhảy LUÔN đổi màu ô!).",
        "Sai lầm hay gặp: Bỏ qua bài tập tầm nhìn vì tưởng \"dễ quá\", trong khi thực tế rất nhiều pha bỏ sót Tượng bắn chéo từ góc a1–h8 hoặc nhầm ô chiếu của Mã đến từ tầm nhìn bàn cờ yếu.",
        "Mẹo nhớ: \"a1 là ô ĐEN — Mã nhảy mỗi nước đổi màu ô — Quét quân lỏng trước khi tính biến!\"",
      ].join('\n'),
      activities: [
        {
          type: 'board-quiz',
          prompt: 'Mã xuất phát từ ô trắng, sau ba lần nhảy ở ô màu gì?',
          options: ['Đen', 'Trắng'],
          correct: 0,
          explanation:
            'Luyện nhận ô không cần nhìn viền, màu ô, quân lỏng và đường mã. Ô a1 màu đen. Mỗi lần mã nhảy, màu ô đích đổi.',
        },
        {
          type: 'vision-gym',
          mode: 'coords',
          prompt: 'Tọa độ',
          explanation: 'Thử đạt ít nhất 5 điểm trong một phút.',
        },
        {
          type: 'vision-gym',
          mode: 'color',
          prompt: 'Màu ô',
          explanation: 'Thử đạt ít nhất 5 điểm trong một phút.',
        },
        {
          type: 'vision-gym',
          mode: 'lpdo',
          prompt: 'Quân lỏng',
          explanation: 'Thử đạt ít nhất 5 điểm trong một phút.',
        },
        {
          type: 'vision-gym',
          mode: 'knight',
          prompt: 'Đường mã',
          explanation: 'Thử đạt ít nhất 5 điểm trong một phút.',
        },
      ],
    },
  ],
} satisfies UnitDefinition

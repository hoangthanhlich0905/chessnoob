import type { UnitDefinition } from '@models/track.types'
export default {
  id: 'mental-os-signals',
  title: 'Bảy dấu hiệu chiến thuật',
  lessons: [
    {
      id: 'mental-os-signals-lesson',
      title: 'Bảy dấu hiệu chiến thuật',
      body: 'Tìm quân lỏng, quân thẳng hàng, quân quá tải, f7 hoặc hàng đáy yếu, vua bí ô, quân ít đường lui và tốt sắp phong cấp. Mỗi dấu hiệu là một giả thuyết cần kiểm chứng.',
      activities: [
        {
          type: 'board-quiz',
          prompt:
            'Một xe phải giữ cả hậu lẫn ô chiếu bí. Dấu hiệu nào xuất hiện?',
          options: ['Thiếu không gian', 'Quá tải', 'Đối vua'],
          correct: 1,
          explanation:
            'Tìm quân lỏng, quân thẳng hàng, quân quá tải, f7 hoặc hàng đáy yếu, vua bí ô, quân ít đường lui và tốt sắp phong cấp. Mỗi dấu hiệu là một giả thuyết cần kiểm chứng.',
        },
        {
          type: 'blunder-timer',
          seconds: 8,
          fen: 'e4 e5 Nf3 Nc6',
          candidateSan: 'Nxe5',
          line: ['Nxe5'],
          prompt: 'Nxe5 có làm mất quân hoặc bị chiếu bí ngay?',
          explanation: 'Mã c6 giữ tốt e5.',
          options: ['An toàn', 'Sai lầm'],
          correct: 1,
        },
        {
          type: 'board-spotter',
          fen: '6k1/5ppp/8/8/8/8/5PPP/R5K1 w - - 0 1',
          prompt: 'Chạm vua đang bí đường thoát.',
          targets: ['g8'],
          explanation:
            'Tìm quân lỏng, quân thẳng hàng, quân quá tải, f7 hoặc hàng đáy yếu, vua bí ô, quân ít đường lui và tốt sắp phong cấp. Mỗi dấu hiệu là một giả thuyết cần kiểm chứng.',
          skeleton: false,
        },
      ],
    },
  ],
} satisfies UnitDefinition

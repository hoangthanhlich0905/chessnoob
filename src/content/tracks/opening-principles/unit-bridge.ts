import type { UnitDefinition } from '@models/track.types'
export default {
  id: 'opening-principles-bridge',
  title: 'Từ khai cuộc sang trung cuộc',
  lessons: [
    {
      id: 'opening-principles-bridge-lesson',
      title: 'Từ khai cuộc sang trung cuộc',
      body: 'Đọc hướng xích tốt và điểm phá. Đặt xe vào cột sắp mở, hậu ở tuyến hai và tìm quân yếu nhất để cải thiện.',
      activities: [
        {
          type: 'board-quiz',
          prompt: 'Nên đưa xe tới đâu khi sắp đổi tốt d?',
          options: [
            'Cột d có thể mở',
            'Sau tốt biên bất động',
            'Trước tượng đang bị ghim',
          ],
          correct: 0,
          explanation:
            'Đọc hướng xích tốt và điểm phá. Đặt xe vào cột sắp mở, hậu ở tuyến hai và tìm quân yếu nhất để cải thiện.',
        },
        {
          type: 'tactical-puzzle',
          fen: 'e4 e5 Nf3 Nc6 Bc4 Bc5 c3 Nf6',
          line: ['d4'],
          prompt: 'Đẩy tốt hai ô để mở trung tâm.',
          explanation:
            'Đọc hướng xích tốt và điểm phá. Đặt xe vào cột sắp mở, hậu ở tuyến hai và tìm quân yếu nhất để cải thiện.',
        },
        {
          type: 'board-spotter',
          fen: 'e4 e5 Nf3 Nc6 Bc4 Bc5 c3 Nf6',
          prompt: 'Tốt c3 chuẩn bị cho tốt d đến đâu?',
          targets: ['d4'],
          explanation:
            'Đọc hướng xích tốt và điểm phá. Đặt xe vào cột sắp mở, hậu ở tuyến hai và tìm quân yếu nhất để cải thiện.',
          skeleton: false,
        },
      ],
    },
  ],
} satisfies UnitDefinition

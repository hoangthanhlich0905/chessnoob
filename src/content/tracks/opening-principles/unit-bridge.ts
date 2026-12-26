import type { UnitDefinition } from '@models/track.types'
export default {
  id: 'opening-principles-bridge',
  title: 'Từ khai cuộc sang trung cuộc',
  lessons: [
    {
      id: 'opening-principles-bridge-lesson',
      title: 'Từ khai cuộc sang trung cuộc',
      body: [
        "Nguyên tắc: Khoảng trống đáng sợ nhất của kỳ thủ 1400–1800 là nước thứ 10–15: vừa hết sách khai cuộc, Vua đã nhập thành, quân đã ra hết… rồi KHÔNG BIẾT ĐI ĐÂU NỮA! Cây cầu Khai cuộc → Trung cuộc giúp bạn luôn có kế hoạch rõ ràng.",
        "Cách thực hiện: Ngay khi nối xong hai Xe, chạy bộ 4 câu hỏi chuyển pha: (1) Cấu trúc tốt trung tâm đang chỉ mũi tên sang cánh nào? (2) Đòn phá tốt tiếp theo (d4, c4, f4 hoặc ...d5, ...c5, ...f5) nằm ở đâu? (3) Cột dọc nào đang mở hoặc SẮP MỞ để đặt Xe vào trước? (4) Quân nào của mình đang đứng tệ nhất (thường là Mã b1 hoặc Tượng c1) cần điều sang ô đẹp hơn?",
        "Sai lầm hay gặp: Hết sách khai cuộc liền đi những nước vô định (như h3, a3, Kh1 liên tiếp) hoặc lao vào tấn công non khi Xe vẫn nằm chết ở a1/h1.",
        "Mẹo nhớ: \"Hết khai cuộc → Đặt Xe vào cột sắp mở → Chuẩn bị đòn phá tốt → Cải thiện quân tệ nhất!\"",
      ].join('\n'),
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

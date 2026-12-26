import type { UnitDefinition } from '@models/track.types'
export default {
  id: 'positional-reroute',
  title: 'Cải thiện quân tệ nhất',
  lessons: [
    {
      id: 'positional-reroute-lesson',
      title: 'Cải thiện quân tệ nhất',
      body: [
        "Nguyên tắc: Câu hỏi chiến lược vĩ đại nhất của các Đại kiện tướng trong thế cờ yên ắng (không có đòn chiến thuật): \"QUÂN NÀO CỦA MÌNH ĐANG ĐỨNG TỆ NHẤT — và nó muốn đến ô nào?\"",
        "Cách thực hiện: Quét toàn bộ quân của bạn tìm ra quân đang \"thất nghiệp\" (bị tốt chắn, đứng ở biên hay hàng 1 như Mã b1 trong Khai cuộc Ý). Chọn cho nó một ô đích mơ ước ở trung tâm hoặc cánh Vua, rồi tính NGƯỢC hành trình 2–3 bước (ví dụ tuyến kinh điển Khai cuộc Ý: Nb1 → d2 → f1 → g3/e3!). Chỉ cần cải thiện đều đặn quân tệ nhất, thế cờ của bạn sẽ tự áp đảo.",
        "Sai lầm hay gặp: Cứ đẩy đi đẩy lại những quân đã đứng đẹp rồi, hoặc đẩy tốt lung tung làm yếu cấu trúc trong khi còn nguyên 1 Mã/Xe đang đứng ngủ ở góc.",
        "Mẹo nhớ: \"Không thấy đòn chiến thuật? Tìm ngay quân tệ nhất trên bàn và vạch tuyến 2–3 bước đưa nó tới ô vàng!\"",
      ].join('\n'),
      activities: [
        {
          type: 'board-quiz',
          prompt: 'Mã b1 trong thế Ý chậm có thể cơ động thế nào sau Re1?',
          options: ['Tới thẳng f5', 'Qua a2 và a3', 'Qua d2 và f1 đến g3'],
          correct: 2,
          explanation:
            'Khi chưa có đòn ép, xác định quân ít ô hoạt động nhất. Chọn ô đích tốt hơn rồi tính ngược từng chặng để đến đó.',
        },
        {
          type: 'compare-moves',
          fen: 'e4 e5 Nf3 Nc6 Bc4 Bc5 c3 Nf6 d3 d6 O-O a6 Bb3 Ba7 Re1 O-O h3 h6',
          arrows: ['Kh1', 'Nbd2', 'g3'],
          prompt: 'Mã b1 cần sang g3 qua f1. Nước nào khởi đầu hành trình?',
          explanation: 'Nbd2 mở b1, rồi Nf1 và Ng3.',
          options: ['Kh1', 'Nbd2', 'g3'],
          correct: 1,
        },
        {
          type: 'board-spotter',
          fen: 'e4 e5 Nf3 Nc6 Bc4 Bc5 c3 Nf6 d3 d6 O-O a6 Bb3 Ba7 Re1 O-O h3 h6',
          prompt: 'Chọn đích cuối đã định của mã b1.',
          targets: ['g3'],
          explanation: 'Nbd2 mở b1, rồi Nf1 và Ng3.',
        },
      ],
    },
  ],
} satisfies UnitDefinition

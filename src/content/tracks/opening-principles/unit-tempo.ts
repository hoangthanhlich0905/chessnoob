import type { UnitDefinition } from '@models/track.types'
export default {
  id: 'opening-principles-tempo',
  title: 'Khai thác nước mất nhịp',
  lessons: [
    {
      id: 'opening-principles-tempo-lesson',
      title: 'Khai thác nước mất nhịp',
      body: [
        "Nguyên tắc: \"Nhịp\" (Tempo) là đơn vị thời gian quý giá nhất trong khai cuộc. Mỗi khi đối thủ đi một nước thừa (đưa Hậu ra sớm, đi lại cùng một quân, đẩy tốt biên vô cớ), bạn có quyền \"biến lợi thế thời gian thành đòn tấn công chí mạng\".",
        "Cách thực hiện: Khi dẫn trước từ 2–3 nhịp phát triển (đã nhập thành trong khi Vua địch còn kẹt giữa), hãy lập tức MỞ TRUNG TÂM bằng các đòn phá tốt (d4, e5, f4) — kể cả sẵn sàng thí 1 tốt — để các cột dọc và đường chéo mở thẳng vào Vua địch trước khi họ kịp nhập thành!",
        "Sai lầm hay gặp: Thấy đối thủ ra quân chậm nhưng mình lại đánh rề rà, đẩy tốt biên hoặc đóng kín trung tâm — vô tình cho đối thủ thêm 3–4 nước miễn phí để đuổi kịp phát triển và nhập thành an toàn.",
        "Mẹo nhớ: \"Hơn phát triển → MỞ TRUNG TÂM NGAY! Đừng đóng kín thế cờ giúp kẻ đi chậm có thời gian sửa sai!\"",
      ].join('\n'),
      activities: [
        {
          type: 'board-quiz',
          prompt: 'Đối thủ vừa đi a6 và h6 vô cớ. Nên ưu tiên gì?',
          options: [
            'Đẩy phá trung tâm khi đã sẵn sàng',
            'Bắt chước cả hai nước',
            'Lùi mã về vị trí cũ',
          ],
          correct: 0,
          explanation:
            'Nếu hậu ra quá sớm, thử phát triển quân có đe dọa. Khi đối thủ liên tục đi tốt biên, mở trung tâm trước khi họ kịp nhập thành.',
        },
        {
          type: 'tactical-puzzle',
          fen: 'e4 h6 d4 a6',
          line: ['Nc3'],
          prompt: 'Phát triển mã cánh hậu giữ e4.',
          explanation:
            'Nếu hậu ra quá sớm, thử phát triển quân có đe dọa. Khi đối thủ liên tục đi tốt biên, mở trung tâm trước khi họ kịp nhập thành.',
        },
        {
          type: 'board-spotter',
          fen: 'e4 h6 d4 a6',
          prompt: 'Mã b1 có thể tới đâu để giữ e4?',
          targets: ['c3'],
          explanation:
            'Nếu hậu ra quá sớm, thử phát triển quân có đe dọa. Khi đối thủ liên tục đi tốt biên, mở trung tâm trước khi họ kịp nhập thành.',
          skeleton: false,
        },
      ],
    },
  ],
} satisfies UnitDefinition

import type { UnitDefinition } from '@models/track.types'
export default {
  id: 'opening-principles-pillars',
  title: 'Bốn nền tảng khai cuộc',
  lessons: [
    {
      id: 'opening-principles-pillars-lesson',
      title: 'Bốn nền tảng khai cuộc',
      body: [
        "Nguyên tắc: Bạn không thể thuộc lòng hết mọi biến khai cuộc trên đời, nhưng chỉ cần tuân thủ 4 Trụ cột Khai cuộc là bạn sẽ luôn bước ra trung cuộc với thế cờ khỏe mạnh trước mọi đối thủ.",
        "Cách thực hiện: Thực hiện đều đặn 4 trụ cột trong 10 nước đầu: (1) Chiếm trung tâm (e4/d4/c4) bằng tốt để mở đường cho quân nhẹ; (2) Phát triển Mã và Tượng ra ô tích cực (ưu tiên Mã trước Tượng khi chưa rõ vị trí Tượng đẹp nhất, mỗi quân chỉ đi 1 lần); (3) Nhập thành sớm đưa Vua về nơi an toàn; (4) Đưa Hậu lên hàng 2 (d2/e2/c2) để NỐI HAI XE trên hàng đáy.",
        "Sai lầm hay gặp: Đẩy quá nhiều tốt biên (a3, h3, a6, h6) vô cớ, đưa Hậu ra quá sớm để bị đối thủ đuổi mất nhịp, hoặc di chuyển lặp đi lặp lại một quân nhẹ khi các quân khác vẫn ngủ yên ở hàng 1.",
        "Mẹo nhớ: \"Chiếm trung tâm → Ra Mã & Tượng → Nhập thành → Nối hai Xe\". Hoàn tất 4 trụ cột trước khi mở chiến dịch tấn công!",
      ].join('\n'),
      activities: [
        {
          type: 'board-quiz',
          prompt: 'Tại sao e4 là một nước mở đầu tự nhiên?',
          options: [
            'Kiểm soát d5 và mở đường cho tượng',
            'Lập tức nối hai xe',
            'Bảo vệ f2 bằng mã',
          ],
          correct: 0,
          explanation:
            'Tranh trung tâm, đưa mã và tượng ra, bảo vệ vua, rồi nối hai xe. Đẩy tốt biên nhiều lần thường khiến bạn chậm phát triển.',
        },
        {
          type: 'tactical-puzzle',
          fen: 'e4 e5',
          line: ['Nf3'],
          prompt: 'Phát triển mã tấn công e5.',
          explanation:
            'Tranh trung tâm, đưa mã và tượng ra, bảo vệ vua, rồi nối hai xe. Đẩy tốt biên nhiều lần thường khiến bạn chậm phát triển.',
        },
        {
          type: 'board-spotter',
          fen: 'e4 e5',
          prompt: 'Ô đích của mã g1 để công e5?',
          targets: ['f3'],
          explanation:
            'Tranh trung tâm, đưa mã và tượng ra, bảo vệ vua, rồi nối hai xe. Đẩy tốt biên nhiều lần thường khiến bạn chậm phát triển.',
          skeleton: false,
        },
      ],
    },
  ],
} satisfies UnitDefinition

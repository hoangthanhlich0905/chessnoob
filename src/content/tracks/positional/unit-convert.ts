import type { UnitDefinition } from '@models/track.types'
export default {
  id: 'positional-convert',
  title: 'Chuyển hóa và cứu cờ',
  lessons: [
    {
      id: 'positional-convert-lesson',
      title: 'Chuyển hóa và cứu cờ',
      body: [
        "Nguyên tắc: \"Khó nhất trong cờ vua là thắng một ván cờ ĐÃ THẮNG\" (Emanuel Lasker). Ở mức 1600–2000, rất nhiều ván ưu thế lớn bị tuột tay vì tâm lý chủ quan hoặc để đối thủ tạo phản công hỗn loạn.",
        "Cách thực hiện: Khi ĐANG HƠN QUÂN/ƯU THẾ LỚN: ưu tiên số 1 là TRIỆT TIÊU PHẢN CÔNG (Prophylaxis), sẵn sàng trả lại một phần lợi thế nhỏ (trả lại 1 tốt hoặc chất) để ép đổi sạch quân mạnh về tàn cuộc thắng 100% không còn rủi ro! Khi ĐANG KÉM THẾ: làm ngược lại — giữ quân phức tạp, tránh đổi về tàn cuộc thua từ từ, tạo tối đa mối đe dọa phản công, pháo đài hoặc bẫy chiếu vĩnh viễn.",
        "Sai lầm hay gặp: Đang hơn một Xe nhưng cứ ham ăn thêm tốt ở biên, để hở Vua dính chiếu vĩnh viễn hoặc đòn chiến thuật lật kèo.",
        "Mẹo nhớ: \"Đang thắng → Triệt tiêu phản công, sẵn sàng trả lại 1 tốt để đổi về tàn cuộc thắng tuyệt đối!\"",
      ].join('\n'),
      activities: [
        {
          type: 'board-quiz',
          prompt: 'Hơn xe nhưng bị chiếu dai, cách nào đáng cân nhắc?',
          options: [
            'Giữ mọi quân bằng mọi giá',
            'Trả chất để đổi hậu vào tàn thắng',
            'Đưa vua ra giữa',
          ],
          correct: 1,
          explanation:
            'Khi hơn quân, sẵn sàng trả một phần để đổi sang tàn cuộc thắng rõ. Khi kém, giữ khả năng gây rối, tìm pháo đài, chiếu dai hoặc nước duy nhất để cứu hòa.',
        },
        {
          type: 'compare-moves',
          fen: '6k1/3q1ppp/8/8/8/3N4/3Q1PPP/6K1 w - - 0 1',
          arrows: ['Qe3', 'Qb4', 'h3'],
          prompt: 'Nước nào lập tức che ô e1 và giữ liên hệ với mã d3?',
          explanation: 'Hậu e3 kiểm soát e1 và bảo vệ d3.',
          options: ['Qe3', 'Qb4', 'h3'],
          correct: 0,
        },
        {
          type: 'live-stockfish',
          fen: '6k1/5ppp/8/8/8/3N4/5PPP/6K1 w - - 0 1',
          plies: 12,
          prompt: 'Giữ thế trong 6 nước hoặc chiếu bí sớm.',
          explanation: 'Đừng để mất lợi thế sau một nước sơ suất.',
        },
        {
          type: 'live-stockfish',
          fen: '6k1/5ppp/8/8/8/8/5P2/6K1 w - - 0 1',
          plies: 12,
          prompt: 'Giữ thế trong 6 nước hoặc chiếu bí sớm.',
          explanation: 'Đừng để mất lợi thế sau một nước sơ suất.',
        },
      ],
    },
  ],
} satisfies UnitDefinition

import type { UnitDefinition } from '@models/track.types'
export default {
  id: 'mental-os-count',
  title: 'Đếm chuỗi ăn đổi',
  lessons: [
    {
      id: 'mental-os-count-lesson',
      title: 'Đếm chuỗi ăn đổi',
      body: [
        'Nguyên tắc: Đừng bao giờ đếm kiểu "ta có 3 quân đánh, địch có 2 quân giữ nên chắc chắn thắng". Phải tính trọn chuỗi ăn đổi theo ĐÚNG THỨ TỰ giá trị quân và chỉ dừng khi không bên nào muốn ăn tiếp.',
        'Cách thực hiện: Gán giá trị chuẩn (Tốt = 1, Mã/Tượng = 3, Xe = 5, Hậu = 9). Khi có nhiều quân cùng nhắm một ô, ăn bằng quân RẺ NHẤT trước (trừ khi cần mở đường chiến thuật). Đặc biệt lưu ý hai yếu tố ẩn: (1) Quân đang bị ghim tuyệt đối = 0 người bảo vệ; (2) Quân đứng phía sau theo kiểu "pháo chồng" (X-ray) vẫn tính là lực hỗ trợ.',
        'Sai lầm hay gặp: Nhẩm sót giá trị khi ăn đổi lệch (như đổi Xe lấy Tượng/Mã và mất thêm tốt), hoặc đếm luôn quân đang bị ghim vào Vua là "người bảo vệ".',
        'Mẹo nhớ: "Rẻ ăn trước — Loại quân ghim — Cộng quân X-ray — So tổng điểm sau nước cuối".',
      ].join('\n'),
      activities: [
        {
          type: 'board-quiz',
          prompt:
            'Đổi 1 Xe (5 điểm) lấy 1 Mã (3 điểm) và 1 Tốt (1 điểm), chênh lệch vật chất danh nghĩa là bao nhiêu?',
          options: ['Thiệt 1 điểm (tương đương 1 tốt)', 'Hòa vật chất', 'Lời 1 điểm'],
          correct: 0,
          explanation:
            'Xe = 5 điểm, Mã + Tốt = 3 + 1 = 4 điểm. Về danh nghĩa bạn thiệt 1 điểm (chỉ nên đổi khi có bù đắp thế trận rõ ràng như ô mạnh hoặc cặp Tượng).',
        },
        {
          type: 'blunder-timer',
          seconds: 8,
          fen: 'f3 e5',
          candidateSan: 'g4',
          line: ['Qh4#'],
          prompt: 'g4 có làm mất quân hoặc bị chiếu bí ngay?',
          explanation: 'Đường chéo h4–e1 đã mở toang cho Qh4# chiếu bí ngay lập tức.',
          options: ['An toàn', 'Sai lầm'],
          correct: 1,
        },
        {
          type: 'capture-math',
          seconds: 10,
          fen: '3q1k2/8/2n5/3p4/4P3/2N5/8/3Q2K1 w - - 0 1',
          line: ['exd5', 'Qxd5', 'Nxd5'],
          options: ['Trắng hơn', 'Đen hơn', 'Cân bằng'],
          correct: 0,
          explanation:
            'Hai tốt đổi nhau (0), nhưng Hậu Đen ăn lên d5 mà quên Mã c3 cũng đang giữ d5 — Trắng ăn gọn Hậu, lời cực lớn.',
          prompt: 'Sau exd5 Qxd5 Nxd5, bên nào lời quân?',
        },
        {
          type: 'capture-math',
          seconds: 10,
          fen: '3q1k2/8/5n2/3p4/4P3/2N5/8/3Q2K1 w - - 0 1',
          line: ['exd5', 'Nxd5', 'Nxd5', 'Qxd5', 'Qxd5'],
          options: ['Trắng hơn', 'Đen hơn', 'Cân bằng'],
          correct: 0,
          prompt: 'Tính exd5 Nxd5 Nxd5 Qxd5 Qxd5. Ai lời quân?',
          explanation:
            'Tốt đổi tốt, Mã đổi Mã, nhưng Trắng có quân đánh thứ 3 là Hậu d1 ăn chốt hạ Hậu d5 — Trắng lời trọn một Hậu.',
        },
      ],
    },
  ],
} satisfies UnitDefinition

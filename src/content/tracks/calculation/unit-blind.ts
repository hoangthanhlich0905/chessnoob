import type { UnitDefinition } from '@models/track.types'
export default {
  id: 'calculation-blind',
  title: 'Tính mù từng lớp',
  lessons: [
    {
      id: 'calculation-blind-lesson',
      title: 'Tính mù từng lớp',
      body: [
        'Nguyên tắc: Lỗi tính biến phổ biến nhất ở mốc 1600–1900 là "ảnh ảo lưu lại" (Residual Image): bạn tính sâu 3–4 nước trong đầu, nhưng não vẫn tưởng quân vừa bị ăn hoặc vừa di chuyển đang đứng ở ô cũ, dẫn tới tính sai hoàn toàn ở nước thứ 3.',
        'Cách thực hiện: Tập kỹ thuật "Tính mù từng lớp": sau mỗi nửa nước (ply), chủ động XÓA quân ở ô xuất phát trong đầu, ĐẶT nó vào ô mới, rồi kiểm tra ngay 2 thứ: (1) Ô cũ vừa trống ra đã mở thông đường chéo/cột dọc nào chưa? (2) Quân mới đặt có vừa chặn đường quân đồng đội nào không? Bắt đầu chắc 3 nửa nước rồi nâng dần lên 5 nửa nước.',
        'Sai lầm hay gặp: Cố nhớ lại toàn bộ 32 quân trên bàn cờ trong đầu — não sẽ quá tải ngay! Chỉ cần cập nhật đúng vị trí của 3–5 quân tham chiến và những đường vừa đóng/mở.',
        'Mẹo nhớ: "Xóa ô cũ — Đặt ô mới — Quét đường vừa mở". Tính chắc từng lớp một để loại sạch ảnh ảo!',
      ].join('\n'),
      activities: [
        {
          type: 'board-quiz',
          prompt: 'Khi tính chuỗi ăn đổi dài trong đầu, lỗi "ảnh ảo lưu lại" (Residual Image) là gì?',
          options: [
            'Quên nhìn đồng hồ thi đấu',
            'Não vẫn tưởng quân vừa di chuyển hoặc bị ăn còn đứng ở ô cũ (làm tính sai đường chiếu/phòng thủ)',
            'Nhầm số điểm vật chất của Tượng và Mã',
          ],
          correct: 1,
          explanation:
            'Mỗi khi di chuyển quân trong tưởng tượng, phải chủ động xóa nó khỏi ô cũ để nhìn thấy các đường vừa mở thông hoặc những ô vừa mất bảo vệ.',
        },
        {
          type: 'blind-calc',
          fen: 'e4 e5 Nf3 Nc6 Bc4 Nf6 Ng5 d5 exd5',
          line: ['Nxd5', 'Nxf7', 'Kxf7', 'Qf3+', 'Ke6'],
          prompt: 'Tính mù 5 nửa nước …Nxd5 Nxf7 Kxf7 Qf3+ Ke6. Lúc này hai quân Mã Đen đang ở đâu?',
          options: ['c6 và d5', 'c6 và f6'],
          correct: 0,
          explanation:
            'Mã f6 đã nhảy lên d5 ăn tốt, còn Mã c6 vẫn đứng nguyên bảo vệ (biến Fried Liver Attack nổi tiếng).',
        },
        {
          type: 'tactical-puzzle',
          fen: '5rk1/5ppp/8/3N4/8/7R/5PPP/3Q2K1 w - - 0 1',
          line: ['Ne7+', 'Kh8', 'Rxh7+', 'Kxh7', 'Qh5#'],
          prompt: 'Tính mù 5 nửa nước (Chiếu bí Anastasia trọn vẹn): Nhìn thấu toàn bộ chuỗi 3 nước chiếu bí trước khi đi nước 1!',
          explanation:
            'Ne7+ (ép Kh8 và khóa sẵn g8, g6) → Rxh7+! (thí Xe phá lớp tốt h7, ép Kxh7) → Qh5# (Hậu lên hàng 5 chiếu bí hoàn hảo vì g7 bị chính tốt Đen chắn!).',
        },
      ],
    },
  ],
} satisfies UnitDefinition

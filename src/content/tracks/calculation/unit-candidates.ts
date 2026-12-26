import type { UnitDefinition } from '@models/track.types'
export default {
  id: 'calculation-candidates',
  title: 'Chọn ứng viên và điểm dừng',
  lessons: [
    {
      id: 'calculation-candidates-lesson',
      title: 'Chọn ứng viên và điểm dừng',
      body: [
        'Nguyên tắc: Bí quyết tính biến sâu của Alexander Kotov (Think Like a Grandmaster) là tách rời 2 bước: Bước 1 liệt kê TẤT CẢ nước đi ứng viên (2–4 nước); Bước 2 mới tính sâu từng nhánh MỘT LẦN DUY NHẤT rồi dừng ở thế cờ lắng (quiescent position) để đánh giá.',
        'Cách thực hiện: Đừng vội lao vào tính nước đầu tiên vừa nảy ra trong đầu (thường là nước ăn quân tự nhiên). Hãy gom đủ 2–3 ứng viên (ưu tiên chiếu, ăn, đe dọa), tính mỗi nhánh tới khi không còn nước chiếu hay ăn quân ép buộc nào nữa, rồi mới so sánh vật chất, độ an toàn Vua và độ hoạt động quân.',
        'Sai lầm hay gặp: Nhảy qua nhảy lại giữa 2 nhánh khi tính ("hội chứng cây tính rối"), hoặc dừng tính giữa chừng khi đối thủ vẫn còn một nước chiếu phản công trên hàng đáy.',
        'Mẹo nhớ: "Gom đủ ứng viên trước — Tính dứt từng nhánh — Chỉ dừng khi hết nước ép buộc".',
      ].join('\n'),
      activities: [
        {
          type: 'board-quiz',
          prompt: 'Khi đang tính một nhánh biến, bạn chỉ được phép dừng tính và đánh giá thế cờ khi nào?',
          options: [
            'Bất cứ lúc nào sau 2 nước đi',
            'Khi thế cờ đã lắng (hết nước chiếu, ăn đổi ép buộc) và có thể so sánh rõ vật chất lẫn vị trí',
            'Ngay sau khi bạn vừa ăn được quân',
          ],
          correct: 1,
          explanation:
            'Dừng tính giữa lúc bàn cờ còn đòn chiếu/ăn trả (hiệu ứng chân trời — horizon effect) sẽ làm bạn bỏ sót đòn phản công ngay nước tiếp theo.',
        },
        {
          type: 'blind-calc',
          fen: 'e4 e5 Nf3 Nc6',
          line: ['Nxe5', 'Nxe5'],
          prompt: 'Mã nào của Đen vừa bắt lại trên ô e5?',
          options: ['Mã c6', 'Mã g8'],
          correct: 0,
          explanation:
            'Mã c6 kiểm soát ô e5 — tập hình dung quân nào vừa di chuyển khỏi vị trí cũ trước khi tính sâu thêm.',
        },
        {
          type: 'tactical-puzzle',
          fen: '3r2k1/pp3ppp/2n5/2b5/4N3/8/PP3PPP/3R2K1 w - - 0 1',
          line: ['Rxd8+', 'Nxd8', 'Nxc5'],
          prompt: 'Liệt kê 2 ứng viên (Nxc5 vs Rxd8+): Nếu tính đủ tới thế lắng, nước nào thắng trọn Tượng?',
          explanation:
            'Ứng viên 1 (Nxc5??) dừng quá sớm — dính ngay Rxd1# chiếu bí hàng đáy! Ứng viên 2 (Rxd8+ Nxd8 Nxc5) loại bỏ đòn phản công trước rồi ăn gọn Tượng c5.',
        },
      ],
    },
  ],
} satisfies UnitDefinition

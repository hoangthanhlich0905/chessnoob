import type { UnitDefinition } from '@models/track.types';

export const mindsetUnit04: UnitDefinition = {
  id: 'mindset-u4',
  title: 'Phá Tan 8 Ngộ Nhận Giết Chết Tiến Bộ',
  subtitle: 'Sàng lọc nhanh những lời khuyên sai lầm phổ biến nhất trên mạng xã hội cờ vua',
  lessons: [
    {
      id: 'mindset-u4-l1',
      title: '4 Ngộ nhận về Khai cuộc & Đánh với Bot',
      subtitle: 'Phản xạ Đúng / Sai tốc độ để dọn sạch tư duy lệch',
      estimatedMin: 3,
      kind: 'drill',
      summaryTakeaway: 'Chỉ cần tinh thông 1–2 vũ khí chuẩn mỗi bên Trắng/Đen; ưu tiên chơi với người thật thay vì cày Bot.',
      exercises: [
        {
          id: 'mindset-u4-l1-myth',
          type: 'priority-sort',
          mode: 'myth-buster',
          prompt: 'Xác định nhanh 4 nhận định sau là NGỘ NHẬN (Sai) hay CHUẨN XÁC (Đúng):',
          items: [],
          mythStatements: [
            {
              statement: 'Muốn lên trình cao bắt buộc phải học thuộc lòng 15–20 khai cuộc khác nhau.',
              isMyth: true,
              truth: 'Ngộ nhận nặng! Học dàn trải khiến bạn nhớ lộn xộn và không hiểu trung cuộc. Chỉ cần tinh thông sâu 1 hệ thống Trắng + 1–2 hệ thống Đen là đủ chinh chiến cực mạnh!',
            },
            {
              statement: 'Đánh liên tục với Bot (AI chỉnh giảm trình) là cách tốt nhất để lên cờ nhanh.',
              isMyth: true,
              truth: 'Ngộ nhận! Bot cấp thấp chơi cực kỳ thiếu tự nhiên (đi 10 nước chuẩn GM rồi tự nhiên biếu Hậu vô lý). Chơi Rapid với người thật mới rèn được thực chiến!',
            },
            {
              statement: 'Trong khai cuộc, hiểu MỤC ĐÍCH & KẾ HOẠCH TRUNG CUỘC quan trọng hơn học vẹt 15 nước máy móc.',
              isMyth: false,
              truth: 'Chuẩn xác 100%! Khi đối thủ đi lệch sách ở nước thứ 4, chính sự hiểu nguyên lý & kế hoạch mới cứu bạn chứ không phải học vẹt.',
            },
            {
              statement: 'Khai cuộc chỉ cần học nước đi của Bên Trắng, còn cầm Đen cứ bắt chước đối xứng là đủ.',
              isMyth: true,
              truth: 'Ngộ nhận nguy hiểm! Cầm Đen chậm hơn 1 nhịp — bắt chước mù quáng rất dễ dính đòn chiến thuật (như các bẫy trong Khai cuộc Ý). Đó là lý do ChessNoob tách riêng lộ trình Trắng & Đen!',
            },
          ],
          explanation: 'Dọn sạch 4 ngộ nhận khai cuộc này giúp bạn tiết kiệm hàng trăm giờ học sai hướng.',
          origin: {
            trackId: 'mindset',
            unitId: 'mindset-u4',
            lessonId: 'mindset-u4-l1',
            conceptLabel: 'Lời Khuyên & Tâm Thế • 4 Ngộ nhận Khai cuộc & Bot',
          },
        },
      ],
    },
    {
      id: 'mindset-u4-l2',
      title: '4 Ngộ nhận về Puzzle, Tàn cuộc & Tính biến',
      subtitle: 'Tại sao giải 5.000 bài Puzzle đoán mò vẫn không nhìn ra đòn trong ván thật?',
      estimatedMin: 3,
      kind: 'drill',
      summaryTakeaway: 'Giải Puzzle phải tính trọn nhánh trước khi chạm quân; học tàn cuộc cơ bản sớm sẽ tăng trực giác phối hợp quân ngay từ trung cuộc.',
      exercises: [
        {
          id: 'mindset-u4-l2-myth',
          type: 'priority-sort',
          mode: 'myth-buster',
          prompt: 'Phân biệt nhanh 4 nhận định kinh điển về luyện Chiến thuật & Tàn cuộc:',
          items: [],
          mythStatements: [
            {
              statement: 'Giải Puzzle càng nhiều, bấm đoán nhanh càng lên phản xạ tốt.',
              isMyth: true,
              truth: 'Ngộ nhận! Đoán bừa nước chiếu đầu tiên tạo thói quen Hope Chess. Nguyên tắc đúng: TÍNH HẾT ĐÁP TRẢ của địch trong đầu trước khi chạm chuột (và luyện chế độ Thế cờ thật có cả bẫy đòn giả)!',
            },
            {
              statement: 'Tàn cuộc toàn để sau này giỏi rồi học, giờ chỉ cần luyện bẫy khai cuộc thắng nhanh.',
              isMyth: true,
              truth: 'Ngộ nhận! Capablanca & Yusupov đều khẳng định học tàn cuộc giúp hiểu sức mạnh thật của từng quân cờ — và giúp bạn tự tin đổi quân chuyển hóa lợi thế +3 thành chiến thắng.',
            },
            {
              statement: 'Nước nào trong ván cũng cần suy nghĩ thật lâu và tính sâu 5 nước mới chắc ăn.',
              isMyth: true,
              truth: 'Ngộ nhận gây cháy giờ! Nước hiển nhiên (ăn lại quân, nhập thành an toàn) nên đi nhanh 5–10 giây để dồn thời gian cho đúng 3–4 Thời Điểm Bước Ngoặt (Critical Moments).',
            },
            {
              statement: 'Lặp lại có chu kỳ một bộ mẫu chiến thuật chuẩn (Woodpecker + FSRS) giúp mắt "bắt sóng" đòn nhanh gấp nhiều lần.',
              isMyth: false,
              truth: 'Chuẩn xác! Trí nhớ mẫu hình (Pattern Recognition) được xây bằng lặp lại ngắt quãng chất lượng cao, không phải xem lướt 1 lần rồi quên.',
            },
          ],
          explanation: 'Khi đã dọn sạch toàn bộ 8 ngộ nhận này, mỗi giờ bạn học trên ChessNoob sẽ cho hiệu quả gấp 3–4 lần cách học tự phát!',
          origin: {
            trackId: 'mindset',
            unitId: 'mindset-u4',
            lessonId: 'mindset-u4-l2',
            conceptLabel: 'Lời Khuyên & Tâm Thế • 4 Ngộ nhận Puzzle & Tính biến',
          },
        },
        {
          id: 'mindset-u4-l2-fc1',
          type: 'flashcard',
          category: 'theory',
          front: {
            heading: 'Quy tắc vàng khi giải bài tập chiến thuật (Puzzle) là gì?',
            body: 'Khác biệt giữa người giải 100 bài tiến bộ vượt bậc và người giải 3.000 bài vẫn dậm chân.',
          },
          back: {
            heading: 'Tính trọn nhánh đáp trả TRƯỚC KHI chạm quân',
            body: 'Không bao giờ "đi thử nước chiếu đầu tiên xem máy đi gì rồi tính tiếp".',
            bullets: [
              'Luôn tìm nước phòng thủ ngoan cố nhất của đối thủ cho từng nhánh.',
              'Kết hợp 2 chế độ: Tính sâu chuẩn 100% + Lặp lại nhanh (Woodpecker / FSRS) để khắc sâu mẫu hình.',
            ],
          },
          origin: {
            trackId: 'mindset',
            unitId: 'mindset-u4',
            lessonId: 'mindset-u4-l2',
            conceptLabel: 'Lời Khuyên & Tâm Thế • Quy tắc giải Puzzle',
          },
        },
      ],
    },
    {
      id: 'mindset-u4-l3',
      title: 'Tổng kết & Khế Ước Kỳ Thủ',
      subtitle: 'Bài sát hạch chốt toàn bộ Tiểu Học Phần Lời Khuyên & Tâm Thế',
      estimatedMin: 4,
      kind: 'boss',
      summaryTakeaway: 'Bạn đã hoàn thành 100% nền tảng Tâm Thế Kỳ Thủ! Luôn nhớ: Chơi chậm • Tự soi 3p trước Engine • Dừng sau 2 ván thua • Ngồi lên tay 3 giây!',
      exercises: [
        {
          id: 'mindset-u4-l3-q1',
          type: 'board-quiz',
          tag: 'Chốt Tổng Hợp 1/2',
          scenario: 'Bạn vừa thua 2 ván Rapid liên tiếp do nước cuối đang thắng to mà vội tay đi biếu hòa Pat. Bạn đang rất bực mình.',
          prompt: 'Combo hành động CHUẨN MỰC NHẤT theo toàn bộ chương Tâm Thế là gì?',
          options: [
            {
              id: 'a',
              label: 'Dừng xếp hạng ngay (Luật 2 ván thua) ➔ Hạ nhiệt ➔ Tự soi 3 phút chưa bật Engine ➔ Ghi 5 giây vào Sổ Hậu Kiểm trên ChessNoob',
              isCorrect: true,
              feedback: 'Xuất sắc! Bạn đã nối tròn toàn bộ vòng lặp từ quản trị cảm xúc ➔ hậu kiểm chủ động ➔ biến lỗi thành dữ liệu luyện tập!',
            },
            {
              id: 'b',
              label: 'Đánh thêm 1 ván Bullet để giải tỏa cơn tức rồi quên luôn 2 ván thua đó',
              isCorrect: false,
              feedback: 'Vừa vi phạm Luật Diệt Tilt vừa bỏ lỡ bài học quý giá nhất về thói quen "Ngồi lên tay 3 giây"!',
            },
            {
              id: 'c',
              label: 'Xóa tài khoản vì thấy mình không có năng khiếu cờ vua',
              isCorrect: false,
              feedback: 'Ngay cả Đại Kiện Tướng cũng từng biếu hòa Pat! Khác biệt nằm ở hệ thống sửa lỗi kỷ luật chứ không phải "năng khiếu bẩm sinh".',
            },
          ],
          explanation: 'Hệ thống chiến thắng cảm xúc: mỗi khi kỷ luật của bạn thắng được cơn nóng giận, bạn đã mạnh hơn phần lớn đối thủ cùng bàn.',
          origin: {
            trackId: 'mindset',
            unitId: 'mindset-u4',
            lessonId: 'mindset-u4-l3',
            conceptLabel: 'Lời Khuyên & Tâm Thế • Tổng kết Khế Ước Kỳ Thủ',
          },
        },
        {
          id: 'mindset-u4-l3-q2',
          type: 'board-quiz',
          tag: 'Chốt Tổng Hợp 2/2',
          prompt: 'Điền mảnh ghép cuối cùng của Khế Ước Kỳ Thủ ChessNoob: "Tôi đo sự tiến bộ của mình bằng..."',
          options: [
            {
              id: 'a',
              label: 'Chất lượng quyết định trên bàn cờ, độ tinh thông từng học phần và số lần giảm lặp lại cùng 1 sai lầm trong Sổ Hậu Kiểm',
              isCorrect: true,
              feedback: 'Chúc mừng bạn đã hoàn thành trọn vẹn Tiểu Học Phần Lời Khuyên & Tâm Thế Kỳ Thủ!',
            },
            {
              id: 'b',
              label: 'Con số Elo dao động lên xuống sau mỗi 15 phút đánh Blitz',
              isCorrect: false,
              feedback: 'Elo ngắn hạn dao động vì nhiễu tâm lý và đối thủ; tập trung vào năng lực thật thì sức cờ và thứ hạng sẽ tự tăng bền vững.',
            },
            {
              id: 'c',
              label: 'Số lượng video cờ vua đã xem trong tuần',
              isCorrect: false,
              feedback: 'Chỉ kiến thức bạn tự áp dụng được trên bàn cờ và nhớ qua FSRS mới thực sự thuộc về bạn!',
            },
          ],
          explanation: 'Chúc mừng bạn đã hoàn thành Tiểu Học Phần 0! Bây giờ hãy ghé Tab Ôn tập (FSRS) để xem các thẻ bạn vừa nạp, hoặc thử Sổ Hậu Kiểm trong Tab Hồ sơ.',
          origin: {
            trackId: 'mindset',
            unitId: 'mindset-u4',
            lessonId: 'mindset-u4-l3',
            conceptLabel: 'Lời Khuyên & Tâm Thế • Thước đo tiến bộ thật',
          },
        },
      ],
    },
  ],
};

import type { UnitDefinition } from '@models/track.types'
export default {
  id: 'calculation-eliminate',
  title: 'Loại trừ và so sánh',
  lessons: [
    {
      id: 'calculation-eliminate-lesson',
      title: 'Loại trừ và so sánh',
      body: [
        'Nguyên tắc: Khi tính biến, bạn không cần chứng minh một nước đi là hoàn hảo ngay lập tức — hãy áp dụng phương pháp LOẠI TRỪ (Process of Elimination): tìm phản đòn mạnh nhất bác bỏ từng ứng viên để loại thẳng tay những nước lỗi, giữ lại nước sống sót cuối cùng.',
        'Cách thực hiện: Với mỗi nước ứng viên, hãy chủ động đóng vai đối thủ đi tìm nước phản bác ĐỘC NHẤT (chiếu ngược, ghim, bí hàng đáy, ăn quân lỏng ở cuối nhánh). Hễ tìm thấy một phản đòn bác bỏ rõ ràng → gạch bỏ ứng viên đó ngay, chuyển sang ứng viên kế tiếp để tiết kiệm thời gian đồng hồ.',
        'Sai lầm hay gặp: "Tư duy cầu may" (Hope Chess) — thấy một nước trông rất đẹp rồi chỉ tính những nước đáp yếu của đối thủ thay vì cố gắng tự bẻ gãy nước đi của chính mình.',
        'Mẹo nhớ: "Hãy làm kẻ thù khắt khe nhất của chính nước đi bạn chọn — loại sớm nước lỗi để giữ lại nước thắng".',
      ].join('\n'),
      activities: [
        {
          type: 'board-quiz',
          prompt: 'Trong lúc tính biến, khi bạn vừa phát hiện một nước phản đòn đủ bác bỏ hoàn toàn ứng viên số 1, nên làm gì tiếp theo?',
          options: [
            'Gạch bỏ ngay ứng viên số 1 và chuyển sang kiểm tra ứng viên tiếp theo',
            'Cố tính thêm các nhánh đối thủ đi yếu hơn để hy vọng họ không thấy',
            'Dừng tính và đi luôn ứng viên số 1',
          ],
          correct: 0,
          explanation:
            'Một phản đòn duy nhất đủ bác bỏ là xong — gạch bỏ ngay để dồn thời gian tính sang ứng viên khả thi khác (trừ khi bạn có thể đảo thứ tự sửa lỗi).',
        },
        {
          type: 'blind-calc',
          fen: 'e4 e5 Nf3',
          line: ['Nc6', 'Bc4', 'Bc5'],
          prompt: 'Sau …Nc6 Bc4 Bc5, cả hai Tượng đang đứng trên cột nào?',
          options: ['Cột c', 'Cột d'],
          correct: 0,
          explanation:
            'Tượng Trắng ở c4 và Tượng Đen ở c5 cùng nằm trên cột c, đối mặt nhau trong thế Khai cuộc Ý cổ điển.',
        },
        {
          type: 'tactical-puzzle',
          fen: '2r3k1/pp3pp1/7p/8/3Qn3/8/PP3PPP/2R3K1 w - - 0 1',
          line: ['Rxc8+', 'Kh7', 'Qxe4+'],
          prompt: 'Loại trừ ứng viên lỗi: 1. Qxe4?? bị bác bỏ ngay bởi Rxc1+! Tìm ứng viên thắng trọn hai quân!',
          explanation:
            'Loại ngay Qxe4?? vì dính Rxc1+ Qe1 Rxe1# chiếu bí hàng đáy. Ứng viên đúng là Rxc8+! ăn Xe có chiếu trước, sau Kh7 mới Qxe4+ ăn nốt Mã.',
        },
      ],
    },
  ],
} satisfies UnitDefinition

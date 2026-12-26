# ChessNoob

Ứng dụng học cờ vua tiếng Việt, chạy tĩnh trong trình duyệt. Bản này dùng React 19, TypeScript, Vite, Chessground, chess.js, chessops, ts-fsrs, Dexie và vite-plugin-pwa. Tất cả tiến độ nằm trong hồ sơ trình duyệt của bạn. Không cần tài khoản, API riêng hay cơ sở dữ liệu trên máy chủ.

## Mở trên máy tính

Từ thư mục chứa `package.json`, dùng Node.js 24 và npm.

```sh
npm ci
npm test
npm run build
npm run preview
```

Mở địa chỉ Vite in ra với đường dẫn `/chessnoob/`. Chạy `npm run dev` nếu đang chỉnh sửa mã. Dùng bản build qua HTTP trên localhost hoặc HTTPS để kiểm tra PWA. Mở trực tiếp `index.html` qua trình quản lý tệp sẽ không chạy được.

## Đưa lên GitHub Pages

1. Tạo kho công khai tên `chessnoob` trong tài khoản GitHub của bạn. Giữ `package.json`, `src`, `public`, `.github` và `LICENSE` ngay ở gốc kho. Nếu sử dụng ZIP, lấy nội dung thư mục `chessnoob` sau khi giải nén. Không đưa `node_modules` và `dist` vào nhánh mã nguồn.
2. Vào **Settings → Pages → Build and deployment** và chọn **GitHub Actions**. Đẩy mã lên nhánh `main`. Có thể chạy thủ công **Actions → ChessNoob Pages → Run workflow** sau khi cấu hình Pages.
3. Workflow chạy test, kiểm định dữ liệu, kiểm tra TypeScript và dựng `dist` trước khi phát hành. Khi bước deploy thành công, mở `https://TEN-TAI-KHOAN.github.io/chessnoob/`. Nếu GitHub hiển thị giao diện cũ, chờ thông báo cập nhật trong ứng dụng rồi chọn tải lại sau khi kết thúc bài.

Nếu đã có kho trống và dùng Git, có thể thực hiện từ thư mục mã nguồn sau khi thay tên tài khoản.

```sh
git init -b main
git add .
git commit -m "Khởi tạo ChessNoob"
git remote add origin https://github.com/TEN-TAI-KHOAN/chessnoob.git
git push -u origin main
```

## Cài trên Android và dùng ngoại tuyến

1. Dùng Chrome thông thường để mở URL HTTPS của Pages lần đầu khi có mạng. Chờ tải xong. Trong menu ba chấm, chọn **Cài đặt ứng dụng** hoặc **Thêm vào màn hình chính** tùy phiên bản Chrome. Cũng có nút trong **Hồ sơ → Cài đặt**.
2. Nếu muốn đấu máy khi không có mạng, vào **Hồ sơ → Cài đặt → Tải máy cờ**, chờ trạng thái **Đã sẵn sàng**. Bản lite-single tải riêng khoảng 7,3 MB. Máy chỉ xử lý từng nước, dùng Hash 16 MB, giới hạn 500 ms mỗi lượt tìm và dừng khi ẩn trang.
3. Bật chế độ máy bay rồi mở ứng dụng từ màn hình chính. Nếu máy cờ chưa có trong bộ nhớ đệm, đề mới sẽ dùng bài ngoại tuyến thay cho thử thách cần máy. Khi không tải được máy ở câu đang làm, bấm **Đổi sang bài ngoại tuyến**.

Chrome quyết định khả năng cài WebAPK và việc cấp bộ nhớ bền vững. Hãy xuất bản sao trước khi xóa dữ liệu, đổi tên miền hoặc chuyển điện thoại. Trang thử cục bộ và GitHub Pages có kho dữ liệu riêng.

## Lần đầu sử dụng

- Lần mở đầu tiên, sáu cảnh giới thiệu ChessNoob trước khi đặt tên. Dùng nút tạm dừng, vuốt ngang, phím mũi tên hoặc chọn vạch tiến trình để tự xem. Chọn **Thiết lập ngay** ở cảnh đầu hoặc **Bắt đầu** ở cảnh cuối để chọn mục tiêu, số lượt học và số đề mỗi ngày. **Bỏ qua** đưa bạn thẳng vào ứng dụng. Chọn **Tôi đã có bản sao lưu** để chuyển máy.
- Sau khi thiết lập, 17 bước hướng dẫn làm nổi bật các thao tác ngay trong ứng dụng. Khi đổi mục, hãy nhấn vào tab hoặc nút Cài đặt đang được khoanh sáng để tiếp tục. Bạn có thể thoát bằng **Bỏ qua** hoặc Esc. Chạm dấu hỏi bên cạnh tính năng để xem giải thích và ví dụ.
- Trong **Hồ sơ → Cài đặt → Hướng dẫn**, bạn có thể xem lại màn hình giới thiệu hoặc hướng dẫn sử dụng mà vẫn giữ nguyên hồ sơ. Đường dẫn `/chessnoob/#/gioi-thieu` mở lại phần giới thiệu. Bật **Giảm chuyển động** để xem từng cảnh tĩnh. Ứng dụng mặc định theo tùy chọn giảm chuyển động của thiết bị. Chọn nút phát trên màn giới thiệu để bật lại hiệu ứng.
- Mỗi học phần có ba cảnh giới thiệu riêng trong lần mở đầu tiên. Chọn dấu hỏi cạnh tiêu đề để mở lại. Dấu đã xem được chuyển theo cả tệp sao lưu lẫn mã ngắn.
- Khi mới học từ cơ bản, có thể thử **Làm quen bàn cờ** với 12 bước từ đi tốt, nhận biết các quân đến nhập thành, bắt tốt qua đường, phong cấp và chiếu bí. Ứng dụng lưu sau từng bước. Chọn **Tôi đã biết luật** để đi thẳng tới bài tư duy. Có thể luyện lại từ Cài đặt.
- Trên trang chủ, chọn một trong ba chặng để xem các chương. Bài gợi ý ưu tiên mục tiêu bạn chọn. **Khởi động** là bài tập chiếu bí ngắn, không tính vào lịch ôn.
- Nút mặt trăng hoặc mặt trời đổi giao diện tức thì. Nút thanh trượt trong bài học cho xem trước sáu màu bàn, ba bộ quân, tọa độ nhỏ, vừa hoặc ẩn, bóng quân và dấu nước đi. Có thể đổi cả màu giao diện trong Cài đặt.
- Dữ liệu bản 1 và 2 được chuyển sang bản 3 khi mở trên cùng trình duyệt và tên miền. Chọn **Tiếp tục lộ trình của tôi** để giữ thiết lập trước đây. Bản chụp trước khi nâng cấp được lưu trong IndexedDB.

## Học và xem lại lỗi

- Mở **Lộ trình** để học theo tên chương. Nhấn khóa để xem điều kiện còn thiếu hoặc thi vượt cấp. Với tám câu, phải đúng ít nhất bảy. **Khám phá tự do** mở các bài mà không ghi nhận hoàn thành giả.
- Trong **Khai cuộc**, chọn bên, chương và biến. Học theo mũi tên rồi tự đi lại. Chọn **Luyện thuộc** để bỏ qua hướng dẫn. Nước thay thế được khai báo sẽ có phản hồi màu hổ phách. Nước ngoài biến không đồng nghĩa với sai theo đánh giá của máy. Chọn **Xem phản đòn** để xem biến viết sẵn hoặc hỏi Stockfish.
- **Giải đề** có độ dài 8, 15 và 25 câu. Chọn **Mở Đại đề sớm** nếu muốn thử ngay. Sau mỗi câu, đáp án được lưu vào IndexedDB. Khi xem báo cáo, chọn câu để mở bài gốc, thử lại hoặc đưa vào lịch ôn. Bảng tám trục phản ánh việc học và kết quả trong ứng dụng.
- Sau khi xem ván bên ngoài, vào **Hồ sơ → Sổ hậu kiểm nhanh** và chọn tối đa hai nguyên nhân. Ứng dụng ưu tiên các nhóm lỗi trong những đề sau. Không có phân tích hàng loạt cả ván.
- **Ôn tập** lên lịch bằng FSRS. Bài trên bàn cờ chấm qua nước đi hoặc ô bạn chạm. Sau khi tự chơi hết biến khai cuộc, bài được ghi nhận ngay. Nếu bài có nhiều biến, có thể thử biến kế tiếp và các lượt ôn sẽ luân phiên giữa chúng. Bài tâm thế vẫn có thẻ tự chấm. Nút tạm nghỉ dời lịch khi bạn tiếp tục. Mốc ngày dùng lịch trên thiết bị. Bài trên bàn đã sửa lỗi được ghi nhận ở mức Khó. Mức Học lại lên lịch ôn sớm.

## Sao lưu và chuyển máy

Từ **Hồ sơ → Sao lưu & chuyển máy**, tải JSON hoặc chia sẻ tệp. Gửi cho chính bạn, mở ứng dụng ở máy mới, chọn tệp và xem trước. **Khôi phục toàn bộ** thay dữ liệu hiện tại. **Gộp tiến độ thông minh** giữ mức tinh thông cao hơn, giữ thẻ ôn mới hơn, gộp lịch sử theo UUID và giữ cài đặt máy nhận. **Hoàn tác khôi phục** quay về ảnh chụp trước lần nhập gần nhất.

Mã nén chỉ dùng khi không vượt 3.500 ký tự và không mang theo đề đã nộp. Mã và tệp có thể chứa PGN riêng của bạn. Chỉ gửi đến nơi tin cậy. SHA-256 giúp phát hiện tệp bị thay đổi hoặc cắt mất. Mã sao lưu không được mã hóa bảo mật.

## Thêm nội dung

- Chỉnh từng chương dưới `src/content/tracks` hoặc `src/content/openings`. Dùng ID có nghĩa và giữ nguyên khi đổi tên hay đảo thứ tự. Luật mở khóa nằm ở `src/content/unlock-rules.ts`. Bảng chuyển ID nằm tại `src/content/id-migrations.ts`.
- Khởi tạo bằng `npm run new:track -- --id=ten-hoc-phan` hoặc `npm run new:opening -- --id=ten-khai-cuoc --side=black`. Điền bài, đăng ký theo hướng dẫn, thêm ba cảnh vào `src/content/guides/stories.ts` cho ID học phần rồi chạy `npm run verify`. Các ví dụ dùng FEN hoặc chuỗi SAN. Bộ kiểm định sẽ kiểm tra cả nước đi trong phần giới thiệu. Nội dung trợ giúp và thứ tự các bước nằm ở `src/content/guides/help.ts`.
- `src/content/catalog.generated.json` là danh mục nhẹ do lệnh kiểm định tạo lại. Không sửa thủ công. Nội dung đầy đủ được tải theo màn hình. Thư mục `public/stockfish` sinh từ gói npm khi chạy dev hoặc build.
- `src/types` định nghĩa hợp đồng dữ liệu. `src/engine` xử lý logic thuần TypeScript. `src/features` chứa màn hình và 14 thành phần bài tập. `src/shared` chứa các thành phần dùng chung và CSS.
- `npm run verify` kiểm tra ID, FEN, SAN, biến thay thế, phản đòn, liên kết mở khóa và nguồn câu hỏi. Tính hợp lệ của nước đi không chứng minh đó là phương án tối ưu. Khi thêm lời giải, nên xem lại ý đồ với kỳ thủ hoặc huấn luyện viên.

## Phạm vi bản hiện tại

Có 4 chương tâm thế, 58 chương thuộc tám học phần chính, 44 nút khai cuộc Ý bên Trắng và 24 nút chống khai cuộc Ý bên Đen. Ba thử thách cuối chương bên Trắng được gộp vào nút cuối của các chương Pianissimo, phản công và cổ điển. Các chương nâng cao hiện là bài ngắn kèm ví dụ. Một phần bài có thể lặp khi chọn đề dài cho một chuyên đề hẹp. Gợi ý theo nước và phản đòn viết tay tập trung vào các biến phổ biến. Điểm thử thách đấu máy ngắn dựa trên biến động đánh giá của máy. Bài đoán nước chấm theo nước thực tế trong biên bản. Từ năm ván mẫu, hệ thống tạo thêm 45 thế cho ngân hàng đề. Không dùng điểm của ứng dụng để suy ra xếp hạng thi đấu.

## Giấy phép và nguồn

Mã dự án phát hành theo GPL-3.0, xem [LICENSE](LICENSE). Khi phát hành, giữ kho mã nguồn tương ứng công khai cùng chỉ dẫn dựng bản. Giữ các thông báo bản quyền của bên thứ ba.

- [Chessground](https://github.com/lichess-org/chessground) hiển thị bàn cờ. Bộ quân SVG riêng của ChessNoob được tạo bằng `node scripts/pieces.mjs`.
- [Stockfish.js](https://github.com/nmrugg/stockfish.js) và [Stockfish](https://github.com/official-stockfish/Stockfish). Tệp JavaScript và WASM được sao chép nguyên bản từ gói `stockfish@17.1.0`.
- [PGN Mentor](https://www.pgnmentor.com/files.html) cung cấp biên bản ván đấu để đối chiếu nước đi. Lời học bằng tiếng Việt được soạn cho dự án.
- Manrope và Lora qua Fontsource, biểu tượng giao diện Lucide và tranh minh họa của ChessNoob đều phục vụ từ chính trang tĩnh.

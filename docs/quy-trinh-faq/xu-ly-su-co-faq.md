# Xử lý sự cố thường gặp (FAQ)

Bảng dưới đây tổng hợp các thông báo cảnh báo, lỗi nhập liệu thường gặp trên màn hình **Pengu Garage** cùng nguyên nhân và cách xử lý nhanh cho nhân viên.

---

## 1. Đăng nhập & Tài khoản

| Thông báo trên màn hình | Nguyên nhân | Cách xử lý nhanh |
| :--- | :--- | :--- |
| **"Vui lòng nhập tên đăng nhập / mã nhân viên."** | Ô Mã nhân viên đang trống. | Nhập đúng mã nhân viên (VD: `NV001`). |
| **"Tên đăng nhập hoặc mật khẩu không chính xác."** | Nhập nhầm mã nhân viên hoặc mật khẩu (do CapsLock/bộ gõ). | Kiểm tra CapsLock, tắt Telex/VNI và nhập lại. Tài khoản mới dùng mật khẩu mặc định `123456`. |
| **"Tài khoản đã bị khóa"** | Tài khoản bị Quản lý tạm khóa quyền truy cập. | Liên hệ **Quản lý Gara** để mở khóa lại. |
| **Quên mật khẩu** | Không nhớ mật khẩu hiện tại. | Liên hệ **Quản lý Gara (mã NV000)** để đặt lại mật khẩu. |

---

## 2. Tiếp nhận xe, Khách hàng & Phương tiện

| Thông báo / Tình huống | Nguyên nhân | Cách xử lý nhanh |
| :--- | :--- | :--- |
| **Nhập sai định dạng số điện thoại** | Số điện thoại khách hàng không đúng chuẩn 10 chữ số bắt đầu bằng `0`. | Nhập đủ 10 số, bắt đầu bằng số `0` (ví dụ: `0912345678`), không chứa khoảng trắng hay chữ cái. |
| **Số điện thoại đã được đăng ký cho khách hàng khác** | SĐT vừa nhập đã tồn tại trong danh sách khách hàng. | Dùng chức năng tìm kiếm theo SĐT để chọn khách hàng cũ thay vì tạo mới. |
| **Nhập sai định dạng biển số xe** | Biển số không đúng định dạng Việt Nam hoặc viết sai ký tự. | Nhập liền hoặc đúng chuẩn biển số Việt Nam (ví dụ: `51A-12345` hoặc `51F-123.45` / `51A12345` tùy theo gợi ý trên form). Hệ thống tự viết hoa. |
| **"Số KM hiện tại không được là số âm!"** / **"...phải là một con số hợp lệ!"** | Nhập chữ cái, ký tự đặc biệt hoặc số âm vào ô ODO (Số KM). | Chỉ nhập số nguyên không âm (ví dụ: `45000`). |
| **"Số chìa khóa phải từ 1 trở lên!"** | Nhập `0` hoặc số âm vào ô Số chìa khóa bàn giao. | Nhập số lượng chìa khóa thực tế nhận từ khách (tối thiểu `1`). |
| **Không thấy ô chọn KTV khi tạo phiếu tiếp nhận** | Toàn bộ dịch vụ bạn chọn đều là dịch vụ **không dùng phụ tùng** (tiếp nhận nhanh). | Đây là cơ chế bình thường: phiếu sẽ bỏ qua bước kiểm tra và chuyển thẳng sang trạng thái `Chờ xác nhận báo giá`. |

---

## 3. Hàng đợi xưởng & Phân công KTV

| Thông báo / Tình huống | Nguyên nhân | Cách xử lý nhanh |
| :--- | :--- | :--- |
| **Chưa phân công đủ KTV khi chốt báo giá** | Có hạng mục dịch vụ trong báo giá chưa được chọn Kỹ thuật viên phụ trách. | Kiểm tra lại cột **KTV Phụ Trách** trên từng dòng dịch vụ trong bảng báo giá và chọn đủ KTV trước khi bấm **Khách Chốt & Phân Công Thợ**. |
| **KTV đang có nhiều việc** | KTV bạn định chọn đang bận xử lý xe khác. | Quan sát ký hiệu trạng thái bên cạnh tên KTV: ưu tiên chọn KTV có nhãn **🟢 (Rảnh tay)** hoặc có số việc ít nhất. |
| **Xe vẫn ở cột `3. ĐANG SỬA CHỮA` dù KTV đã bấm Hoàn thành** | Xe có nhiều hạng mục sửa chữa và vẫn còn hạng mục khác chưa bấm **Hoàn thành**. | Kiểm tra các hạng mục còn lại trong phiếu phân công; khi 100% hạng mục hoàn thành, xe tự chuyển sang cột `4. CHỜ BÀN GIAO`. |

---

## 4. Bán hàng (POS), Kho & Thanh toán

| Thông báo trên màn hình | Nguyên nhân | Cách xử lý nhanh |
| :--- | :--- | :--- |
| **Cảnh báo tồn kho (vượt quá số lượng tồn)** | Số lượng sản phẩm bạn nhập hoặc bấm `+` lớn hơn số lượng hiện có trong kho. | Giảm số lượng bán xuống bằng hoặc nhỏ hơn tồn kho hiện tại; hoặc kiểm tra lại với Thủ kho/Quản lý nếu hàng mới về chưa nhập lên hệ thống. |
| **"Số lượng không hợp lệ! Vui lòng nhập số nguyên dương."** | Nhập `0`, số âm hoặc chữ cái vào ô số lượng sản phẩm trên giỏ hàng POS. | Nhập số nguyên từ `1` trở lên. |
| **"Không tìm thấy sản phẩm"** (khi quét/nhập mã vạch) | Mã sản phẩm/mã vạch không khớp hoặc sản phẩm đã ngừng kinh doanh. | Gõ tên sản phẩm không dấu vào ô tìm kiếm lưới sản phẩm hoặc kiểm tra tại màn hình **Tra cứu sản phẩm**. |
| **Không thấy áp dụng mã khuyến mãi** | Đơn hàng chưa đạt **giá trị đơn tối thiểu** hoặc không có mã nào đang hiệu lực. | Kiểm tra điều kiện đơn tối thiểu tại màn hình **Mã khuyến mãi** (hoặc tư vấn khách mua thêm để đủ mức áp mã). |
| **"Chưa nhập tiền"** / **"Chưa đủ tiền"** (khi thanh toán Tiền mặt) | Ô **Tiền khách đưa** đang trống hoặc nhỏ hơn **Tổng phải thu**. | Nhập số tiền khách đưa lớn hơn hoặc bằng tổng tiền phải thu để hệ thống tính tiền thừa rồi bấm **XÁC NHẬN THANH TOÁN**. |
| **Quét mã QR chưa thấy tự động xác nhận** | Khách vừa chuyển khoản nhưng mạng phản hồi chậm hoặc giao dịch chưa hoàn tất. | Chờ vài giây để hệ thống đối soát; nếu khách đã chuyển khoản thành công và có biên lai, có thể kiểm tra và dùng nút **XÁC NHẬN THỦ CÔNG** theo quy định của gara. |

---

## 5. Khi cần hỗ trợ thêm
Nếu gặp lỗi kết nối mạng nội bộ hoặc các sự cố ngoài danh sách trên, vui lòng chụp ảnh màn hình thông báo lỗi và báo ngay cho **Quản lý Gara** để được hỗ trợ kịp thời.

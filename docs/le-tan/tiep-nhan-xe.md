# Tiếp nhận xe

Màn hình **Tiếp nhận xe** dùng để ghi nhận xe mới vào xưởng, tra cứu thông tin khách hàng/biển số, phân luồng kiểm tra kỹ thuật và quản lý toàn bộ danh sách phiếu tiếp nhận.

---

## 1. Đường dẫn truy cập
- Trên thanh điều hướng (Header), chọn **Tiếp nhận → Tiếp nhận xe**.

<div class="image-placeholder">
📸 <strong>Vị trí chèn ảnh minh họa:</strong> Chụp màn hình danh sách <code>Tiếp nhận xe</code> (<code>docs/public/images/le-tan/tiep-nhan-danh-sach.png</code>) gồm 4 thẻ chỉ số, thanh tìm kiếm/lọc trạng thái và bảng phiếu tiếp nhận.
</div>

---

## 2. Theo dõi danh sách & Tìm kiếm phiếu tiếp nhận

### Bốn thẻ chỉ số nhanh
Phía trên bảng là 4 thẻ thống kê số lượng xe theo từng giai đoạn:
1. **Chờ Kiểm Tra Chẩn Đoán**
2. **Đang Kiểm Tra & Báo Giá**
3. **Đang Sửa Chữa Tại Xưởng**
4. **Hoàn Thành Chờ Bàn Giao**

Bên phải tiêu đề có nhãn **Tiếp nhận hôm nay: X xe**, nút **Tạo Tiếp Nhận** (màu cam) và nút **Làm Mới** (màu xanh đậm).

### Tìm kiếm & Lọc dữ liệu
- **Ô tìm kiếm:** Nhập **biển số xe, mã phiếu, tên hoặc SĐT khách hàng** để lọc nhanh.
- **Bộ lọc trạng thái:** Chọn một trong các trạng thái: `Tất cả trạng thái`, `Chờ kiểm tra`, `Đang kiểm tra`, `Chờ xác nhận báo giá`, `Đang sửa chữa`, `Hoàn thành`, `Đã thanh toán`, `Đã hủy`.
- Nhấn **Đặt lại** để xóa bộ lọc về mặc định.

### Các cột trên bảng danh sách
`STT` | `Mã Tiếp Nhận` | `Biển Số Xe` | `Hãng / Mẫu Xe` | `Thời Gian Vào` | `Trạng Thái`

---

## 3. Tạo Phiếu Tiếp Nhận Xe mới

Nhấn nút **Tạo Tiếp Nhận** ở góc trên bên phải để mở cửa sổ **Phiếu Tiếp Nhận Xe**.

<div class="image-placeholder">
📸 <strong>Vị trí chèn ảnh minh họa:</strong> Chụp cửa sổ modal <code>Phiếu Tiếp Nhận Xe</code> (<code>docs/public/images/le-tan/tao-tiep-nhan.png</code>), đánh số 3 phần: Thông tin xe &amp; chủ xe, Thông số bàn giao, Dịch vụ yêu cầu &amp; KTV kiểm tra.
</div>

### Bước 1: Tra cứu hoặc thêm nhanh Phương tiện & Chủ xe
1. Nhập **Biển số xe** vào ô tìm kiếm rồi bấm nút tìm kiếm bên cạnh.
   - Nếu xe đã có trong hệ thống: thông tin **Phương tiện** (hãng/mẫu xe) và **Chủ xe** (tên, SĐT) tự động hiển thị.
   - Nếu là xe mới chưa có hồ sơ: nhấn nút **Thêm xe nhanh** ngay bên cạnh để tạo nhanh hồ sơ Khách hàng (SĐT 10 số bắt đầu bằng `0`) và Phương tiện (biển số đúng định dạng Việt Nam, hãng xe, mẫu xe...).

### Bước 2: Nhập Thông số bàn giao & Tình trạng xe
- **Số KM hiện tại (ODO):** Nhập số nguyên không âm (ví dụ: `45000`).
- **Số chìa khóa bàn giao:** Nhập số nguyên từ `1` trở lên.
- **Yêu cầu / Hiện tượng khách báo:** Mô tả ngắn gọn vấn đề khách gặp phải.
- **Tình trạng ngoại thất / Tình trạng nội thất:** Ghi chú các vết trầy xước, vật dụng trên xe lúc bàn giao (nếu có).

### Bước 3: Chọn Dịch vụ yêu cầu & Phân luồng tự động
Chọn từng dịch vụ từ danh sách thả xuống rồi nhấn nút thêm vào bảng dịch vụ yêu cầu. Phần mềm tự động phân làm **2 luồng xử lý**:

| Luồng xử lý | Điều kiện kích hoạt | Điều gì xảy ra sau khi tạo phiếu? |
| :--- | :--- | :--- |
| **Luồng tiêu chuẩn** *(Cần KTV kiểm tra)* | Có **ít nhất 1 dịch vụ có sử dụng phụ tùng** (hoặc cần KTV kiểm tra kỹ thuật). | Khung chọn **KTV kiểm tra** hiển thị. Bạn chọn KTV phụ trách kiểm tra. Phiếu tạo ra ở trạng thái **`Đang kiểm tra`** và nằm tại cột 1 trên Hàng đợi xưởng. |
| **Tiếp nhận nhanh** *(Không cần KTV kiểm tra)* | **Toàn bộ dịch vụ** được chọn đều **không sử dụng phụ tùng** (ví dụ: rửa xe, vệ sinh cơ bản). | Bỏ qua bước kiểm tra của KTV. Phiếu tạo xong chuyển thẳng sang trạng thái **`Chờ xác nhận báo giá`** (cột 2 trên Hàng đợi xưởng) để Lễ tân chốt giá và phân công thợ ngay. |

4. Kiểm tra lại tổng tiền công dự kiến và nhấn nút **Tạo Tiếp Nhận** ở cuối cửa sổ.

---

## 4. Xem chi tiết & Hủy phiếu tiếp nhận

- **Xem chi tiết:** Nhấp đúp chuột vào một dòng trên bảng (hoặc nhấp chuột phải chọn **Xem chi tiết**) để mở cửa sổ **Chi tiết phiếu tiếp nhận**. Tại đây bạn xem được đầy đủ thông số xe, danh sách dịch vụ/phụ tùng, hoặc bấm các nút chuyển tiếp:
  - **Chi Tiết Tiến Độ Sửa ➔**
  - **Lập Hóa Đơn & Thanh Toán ➔** (khi xe đã hoàn thành)
  - **Xem Hóa Đơn ➔** (khi xe đã thanh toán)
- **Hủy phiếu tiếp nhận:** Nhấp chuột phải vào phiếu chưa hoàn tất/chưa thanh toán và chọn **Hủy phiếu**, sau đó xác nhận trong hộp thoại hỏi lại.

::: warning Lưu ý khi nhập liệu
Nếu gặp cảnh báo **"Số KM hiện tại không được là số âm!"** hoặc **"Số chìa khóa phải từ 1 trở lên!"**, hãy kiểm tra lại các ô số ở Phần 2 và chỉ nhập số nguyên hợp lệ.
:::

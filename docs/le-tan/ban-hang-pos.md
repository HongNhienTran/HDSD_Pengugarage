# Tạo đơn bán hàng tại quầy (POS)

Màn hình **Tạo đơn bán hàng (POS)** phục vụ bán lẻ phụ tùng, dầu nhớt, phụ kiện trực tiếp tại quầy cho khách hàng (không cần lập phiếu tiếp nhận sửa chữa).

---

## 1. Đường dẫn truy cập
- Trên thanh điều hướng (Header), chọn **Bán hàng & Phụ tùng → Tạo đơn bán hàng**.

<div class="image-placeholder">
📸 <strong>Vị trí chèn ảnh minh họa:</strong> Chụp toàn màn hình <code>Tạo đơn bán hàng (POS)</code> (<code>docs/public/images/le-tan/pos-ban-hang.png</code>), đánh dấu: Thanh Tab hóa đơn song song, Lưới 16 sản phẩm, Ô tìm kiếm/quét mã, Cụm Khách hàng &amp; Khuyến mãi, và 3 nút thao tác thanh toán.
</div>

---

## 2. Thao tác bán hàng từng bước

### Bước 1: Quản lý nhiều tab hóa đơn song song
- Phía trên cùng cho phép mở **nhiều tab hóa đơn song song** (ví dụ: đang phục vụ Khách A chọn đồ nhưng Khách B cần thanh toán trước).
- Nhấn dấu `+` để mở thêm tab hóa đơn mới; nhấn `✕` trên tab để đóng (hệ thống sẽ hỏi xác nhận nếu giỏ hàng trong tab đang có sản phẩm).

### Bước 2: Tìm và thêm sản phẩm vào giỏ hàng
- **Tìm kiếm nhanh không dấu:** Gõ tên sản phẩm, mã sản phẩm hoặc quét mã vạch vào ô tìm kiếm. Lưới hiển thị tối đa **16 sản phẩm** mỗi trang kèm phân trang và các tab gợi ý nhanh (**Bán chạy**, **Sản phẩm mới**).
- Nhấn vào thẻ sản phẩm để thêm `1` đơn vị vào giỏ hàng bên phải.
- **Điều chỉnh số lượng:** Dùng nút `-` / `+` hoặc nhập trực tiếp số nguyên dương vào ô số lượng trên từng dòng giỏ hàng.
  - Nếu nhập `0`, số âm hoặc chữ cái: hệ thống báo **"Số lượng không hợp lệ! Vui lòng nhập số nguyên dương."**
  - Nếu nhập vượt quá tồn kho hiện tại: hệ thống bật **Cảnh báo tồn kho** và không cho vượt quá số lượng trong kho.

### Bước 3: Chọn Khách hàng & Kiểm tra Khuyến mãi
- **Khách hàng:** Mặc định là **Khách vãng lai**. Bạn có thể nhập **Số điện thoại** để tìm khách hàng cũ, hoặc nhấn **+ Thêm mới** để tạo nhanh hồ sơ khách hàng mới (bắt buộc nhập *Họ và tên* và *Số điện thoại* 10 số bắt đầu bằng `0`). Nhấn `✕` để bỏ chọn và quay về Khách vãng lai.
- **Mã khuyến mãi (Tự động):** Hệ thống tự động kiểm tra toàn bộ mã khuyến mãi đang còn hiệu lực, còn lượt sử dụng, đạt giá trị đơn tối thiểu và **tự động áp dụng mã có mức giảm tốt nhất** cho đơn hàng.

### Bước 4: Chọn hình thức thanh toán & Hoàn tất đơn
1. Chọn phương thức thanh toán: **Tiền mặt** hoặc **Chuyển khoản QR**.
2. Chọn 1 trong 3 nút hành động ở góc dưới bên phải:
   - **THANH TOÁN & IN HÓA ĐƠN:** Hoàn tất thanh toán ngay tại quầy POS (nếu chọn Chuyển khoản QR sẽ mở hộp thoại mã QR để khách quét), trừ tồn kho, lưu hóa đơn `Đã thanh toán` và in hóa đơn.
   - **In tạm tính:** Lưu đơn hàng ở trạng thái **Chờ thanh toán** và chuyển sang danh sách tại màn hình [Lập hóa đơn thanh toán](/le-tan/lap-hoa-don-thanh-toan) để thu tiền sau.
   - **Hủy đơn:** Xóa giỏ hàng hiện tại (có hộp thoại xác nhận).

::: warning Lưu ý với giỏ hàng trống
Nút **THANH TOÁN & IN HÓA ĐƠN** và **In tạm tính** chỉ thực hiện được khi giỏ hàng có ít nhất 1 sản phẩm; nếu giỏ trống hệ thống sẽ cảnh báo **"Giỏ hàng rỗng"** hoặc **"Chưa có sản phẩm"**.
:::

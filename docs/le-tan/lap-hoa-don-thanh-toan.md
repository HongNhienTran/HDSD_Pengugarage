# Lập hóa đơn thanh toán

Màn hình **Lập hóa đơn thanh toán** là nơi Lễ tân thu tiền và chốt hoàn tất cho hai nhóm đơn đang chờ:
1. **Đơn tạm tính** được chuyển sang từ màn hình Bán hàng (POS).
2. **Hồ sơ sửa chữa/dịch vụ** đã hoàn thành thi công tại xưởng (`Hoàn thành` ở cột 4 Kanban).

---

## 1. Đường dẫn truy cập
- Trên thanh điều hướng (Header), chọn **Quản lý hóa đơn → Lập hóa đơn thanh toán**.

<div class="image-placeholder">
📸 <strong>Vị trí chèn ảnh minh họa:</strong> Chụp màn hình <code>Lập hóa đơn thanh toán</code> (<code>docs/public/images/le-tan/lap-hoa-don-thanh-toan.png</code>), chia rõ khung trái (Danh sách hóa đơn chờ) và khung phải (Chi tiết &amp; Thanh toán).
</div>

---

## 2. Cấu trúc màn hình 2 cột

- **Thanh tiêu đề:** Hiển thị số lượng hóa đơn đang chờ thu tiền và tổng giá trị tiền chờ thanh toán.
- **Cột trái (Danh sách hóa đơn chờ):**
  - Ô tìm kiếm nhanh theo mã hóa đơn, tên khách hàng, SĐT hoặc biển số xe.
  - Bộ lọc **Nguồn đơn** (Tất cả / Bán lẻ tạm tính / Dịch vụ sửa chữa).
  - Bảng danh sách các đơn đang ở trạng thái chờ thanh toán.
- **Cột phải (Chi tiết & Thanh toán):**
  - Thông tin khách hàng (`Tên khách hàng`, `Số điện thoại`, `Biển số xe`, `Nhân viên lập`).
  - Bảng chi tiết từng sản phẩm/dịch vụ kèm số lượng, đơn giá, thành tiền.
  - Bảng tổng kết: `Tổng tiền hàng`, `Giảm giá`, `Thuế VAT`, **`Tổng phải thu`**.

---

## 3. Các bước thu tiền & xác nhận thanh toán

1. **Chọn hóa đơn:** Nhấp chọn một hóa đơn trong bảng bên trái để hiển thị chi tiết ở bên phải.
2. **Kiểm tra số liệu:** Đối chiếu lại danh sách hạng mục, mức giảm giá khuyến mãi, thuế VAT và số tiền **Tổng phải thu** với khách hàng.
3. **Chọn phương thức thanh toán:**
   - **Tiền mặt:** Nhập số tiền khách đưa vào ô **Tiền khách đưa**. Hệ thống tự động tính và hiển thị **Tiền thừa** trả lại cho khách.
     - *Lưu ý:* Nếu bỏ trống ô tiền khách đưa, hệ thống báo **"Chưa nhập tiền"**. Nếu nhập nhỏ hơn Tổng phải thu, hệ thống báo **"Chưa đủ tiền"**.
   - **Chuyển khoản (QR):** Chọn radio **Chuyển khoản**, hệ thống hiển thị hộp thoại mã QR thanh toán để khách quét chuyển khoản đúng số tiền.
4. *(Tùy chọn)* Nhập **Ghi chú thanh toán** nếu cần lưu thông tin đối soát.
5. **Hoàn tất:** Nhấn nút **XÁC NHẬN THANH TOÁN** (màu xanh lá).
   - Hóa đơn chuyển sang trạng thái `Đã thanh toán` (nếu là đơn dịch vụ, phiếu tiếp nhận tương ứng cũng cập nhật sang `Đã thanh toán`).
   - Bạn có thể nhấn **In phiếu tạm** trước khi thu tiền để đưa khách kiểm tra, hoặc nhấn **Hủy đơn** (có hộp thoại xác nhận) nếu khách hủy đơn chờ.

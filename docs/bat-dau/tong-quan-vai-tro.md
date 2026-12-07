# Giao diện chính & Quyền hạn 3 vai trò

Sau khi đăng nhập thành công, **Pengu Garage** tự động mở giao diện chuyên biệt theo chức vụ của từng nhân viên. Mọi vai trò đều dùng chung bố cục thanh điều hướng (Header) trực quan ở phía trên cùng.

---

## 1. Bố cục thanh điều hướng (Header) chung

- **Góc trái:** Logo **PENGU GARAGE** (nhấp vào để quay nhanh về màn hình chính của vai trò).
- **Khu vực giữa:** Các danh mục chức năng theo đúng thứ tự nghiệp vụ. Mục nào có mũi tên xuống sẽ mở menu thả xuống các màn hình con.
- **Nút dấu `!` (Chấm than):** Đặt ngay kế bên nhóm menu cuối cùng, dùng để mở nhanh hộp thoại **Hướng dẫn sử dụng** ngay trong ứng dụng.
- **Góc phải:** Hiển thị **Tên nhân viên**, **Vai trò** đang đăng nhập và nút **Đăng xuất**.

<div class="image-placeholder">
📸 <strong>Vị trí chèn ảnh minh họa:</strong> Chụp thanh Header của một màn hình chính (<code>docs/public/images/bat-dau/header-chung.png</code>) và chú thích 4 vùng: Logo, Menu chức năng, Nút <code>!</code>, Cụm tài khoản &amp; Đăng xuất.
</div>

---

## 2. Phân quyền & Phạm vi công việc của 3 vai trò

| Vai trò | Phạm vi truy cập trên thanh điều hướng | Nhiệm vụ chính tại gara |
| :--- | :--- | :--- |
| **Quản lý** | • `Dashboard`<br>• `Hạng mục cung cấp`: *Sản phẩm & Phụ tùng*, *Dịch vụ kỹ thuật*, *Mã khuyến mãi*<br>• `Hạng mục vận hành`: *Quản lý phương tiện*, *Quản lý hóa đơn*, *Quản lý khách hàng*<br>• `Quản trị cửa hàng`: *Quản lý nhân viên*, *Báo cáo & Thống kê* | Theo dõi doanh thu tổng quan, cảnh báo tồn kho, thiết lập danh mục sản phẩm/dịch vụ/khuyến mãi, quản lý nhân sự & phân quyền, xem 5 báo cáo chi tiết. |
| **Lễ tân** | • `Dashboard`<br>• `Tiếp nhận`: *Tiếp nhận xe*, *Hàng đợi xe tại xưởng*<br>• `Bán hàng & Phụ tùng`: *Tạo đơn bán hàng*, *Tra cứu sản phẩm*<br>• `Quản lý hóa đơn`: *Lập hóa đơn thanh toán*, *Danh sách hóa đơn*, *Hồ sơ khách hàng* | Đón tiếp khách và tạo phiếu tiếp nhận xe, theo dõi Kanban 4 cột, chốt báo giá & phân công KTV, bán lẻ phụ tùng tại quầy (POS) và thu tiền thanh toán. |
| **Kỹ thuật viên** | • `Ca sửa & Phân công`: *Phiếu phân công*, *Kiểm tra*<br>• `Tra cứu phụ tùng`<br>• `Nhật ký công việc` | Kiểm tra chẩn đoán xe mới vào, đề xuất dịch vụ & phụ tùng cho Lễ tân báo giá, nhận lệnh thi công, cập nhật tiến độ *Bắt đầu sửa / Hoàn thành* và tra cứu kho vật tư. |

---

## 3. Đi tới hướng dẫn theo vai trò của bạn

- 👉 [Hướng dẫn dành cho Quản lý](/quan-ly/dashboard)
- 👉 [Hướng dẫn dành cho Lễ tân](/le-tan/dashboard)
- 👉 [Hướng dẫn dành cho Kỹ thuật viên](/ky-thuat-vien/phieu-phan-cong)
- 👉 [Xem Quy trình vận hành tổng thể liên phòng ban](/quy-trinh-faq/quy-trinh-tong-the)

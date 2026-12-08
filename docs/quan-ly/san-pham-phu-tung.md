# Sản phẩm & Phụ tùng

Màn hình **Sản phẩm & Phụ tùng** giúp Quản lý kiểm soát toàn bộ danh mục vật tư, phụ tùng trong kho: thêm mới từng sản phẩm, nhập hàng bổ sung, cập nhật giá bán/thuế VAT, thiết lập ngưỡng cảnh báo tồn kho và nhập danh sách hàng loạt từ file Excel.

---

## 1. Đường dẫn truy cập
- Trên thanh điều hướng (Header), chọn **Hạng mục cung cấp → Sản phẩm & Phụ tùng**.

![Màn hình Sản phẩm & Phụ tùng](/images/quan-ly/04_QuanLy_SanPham.png)

---

## 2. Tìm kiếm & Lọc danh sách

1. **Ô tìm kiếm nhanh:** Gõ mã sản phẩm, tên sản phẩm hoặc đơn vị tính vào ô tìm kiếm phía trên bảng.
2. **Kết hợp 3 bộ lọc:**
   - **Danh mục:** Lọc theo nhóm phụ tùng/vật tư.
   - **Tồn kho:** `Tồn kho` (tất cả), `Còn hàng (> 0)`, `Sắp hết hàng`, `Hết hàng (= 0)`.
   - **Trạng thái:** `Trạng thái` (tất cả), `Đang bán`, `Ngừng bán`.
3. Nhấn nút **Làm mới (`↻`)** ở góc phải thanh lọc để đặt lại bộ lọc về mặc định.
4. **Mẹo thao tác:** **Nhấp đúp chuột** vào một dòng sản phẩm bất kỳ trong bảng để mở nhanh cửa sổ **Chi tiết sản phẩm**.

---

## 3. Thêm mới & Cập nhật sản phẩm

### Thêm sản phẩm mới
1. Nhấn nút **Thêm Sản Phẩm Mới** (màu cam ở góc trên bên phải).
2. Điền đầy đủ thông tin và tuân thủ các quy tắc nhập liệu:
   - **Tên sản phẩm & Đơn vị tính:** Không được để trống.
   - **Danh mục:** Chọn danh mục phù hợp.
   - **Giá nhập & Giá bán:** Phải là số hợp lệ, không âm.
   - **Thuế VAT (%):** Giá trị hợp lệ từ **`0` đến `100`** (ví dụ: `8` hoặc `10`).
   - **Số lượng tồn kho & Tồn kho tối thiểu:** Số nguyên không âm. Khi tồn kho giảm xuống bằng hoặc nhỏ hơn **Tồn kho tối thiểu**, hệ thống tự bật cảnh báo `Sắp hết hàng` trên Dashboard.
   - **Trạng thái:** `Đang bán` hoặc `Ngừng bán`.
3. Nhấn nút lưu để hoàn tất.

### Cập nhật thông tin & Nhập hàng bổ sung
1. **Nhấp đúp** vào dòng sản phẩm cần chỉnh sửa trong bảng để mở cửa sổ **Chi tiết sản phẩm**.
2. Tại đây bạn có thể:
   - Chỉnh sửa thông tin sản phẩm (tên, ĐVT, giá bán, thuế VAT, tồn kho tối thiểu, trạng thái) rồi bấm lưu.
   - **Nhập hàng bổ sung:** Nhập số lượng hàng mới nhập về (phải là số nguyên **lớn hơn `0`**) để cộng dồn vào tồn kho hiện tại. Nếu nhập `0` hoặc số âm, hệ thống báo **"Số lượng nhập thêm phải lớn hơn 0!"**.

---

## 4. Nhập danh sách sản phẩm hàng loạt từ file Excel

1. Nhấn nút **Nhập từ file Excel** (nút viền trắng ở góc trên bên phải).
2. Hệ thống hỗ trợ xuất file mẫu đúng cấu trúc cột để bạn điền dữ liệu hàng loạt (mã/tên, danh mục, ĐVT, giá nhập, giá bán, VAT, tồn kho, tồn kho tối thiểu...).
3. Chọn file Excel đã chuẩn bị để hệ thống tự động kiểm tra hợp lệ và nhập hàng loạt vào kho.

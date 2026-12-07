# Hàng đợi xe tại xưởng (Kanban 4 cột)

Màn hình **Hàng đợi xe tại xưởng** giúp Lễ tân quan sát trực quan toàn bộ xe đang có mặt tại gara theo mô hình bảng **Kanban 4 cột**, theo dõi tiến độ sửa chữa theo thời gian thực và thực hiện thao tác **Chốt báo giá & Phân công KTV**.

---

## 1. Đường dẫn truy cập
- Trên thanh điều hướng (Header), chọn **Tiếp nhận → Hàng đợi xe tại xưởng**.

<div class="image-placeholder">
📸 <strong>Vị trí chèn ảnh minh họa:</strong> Chụp toàn cảnh bảng Kanban <code>Hàng Đợi Xe Tại Xưởng</code> (<code>docs/public/images/le-tan/hang-doi-kanban.png</code>) hiển thị đủ 4 cột từ trái sang phải.
</div>

---

## 2. Cấu trúc 4 cột Kanban & Ý nghĩa

Góc trên bên phải hiển thị tổng số **Đang tại xưởng: X xe**, nút **Tiếp Nhận Xe** (xanh lá) và nút **Cập Nhật** (xanh đậm) để làm mới dữ liệu. Phía dưới là thanh tìm kiếm nhanh theo **biển số xe / số điện thoại khách** và bảng 4 cột:

| Cột Kanban | Trạng thái phiếu | Ý nghĩa & Thao tác của Lễ tân |
| :--- | :--- | :--- |
| **1. ĐANG KIỂM TRA** | `Đang kiểm tra` | Xe vừa tiếp nhận và đang chờ/đang được KTV kiểm tra chẩn đoán tại xưởng. Chờ KTV hoàn tất kiểm tra để chuyển sang cột 2. |
| **2. CHỜ XÁC NHẬN BÁO GIÁ** | `Chờ xác nhận báo giá` | KTV đã gửi kết luận kiểm tra và danh sách dịch vụ/phụ tùng đề xuất (hoặc xe tiếp nhận nhanh). **Lễ tân nhấp vào thẻ xe để báo giá cho khách, chốt và phân công thợ.** |
| **3. ĐANG SỬA CHỮA** | `Đang sửa chữa` | Khách đã chốt báo giá, KTV đang thi công. Trên thẻ xe có nút **Tiến độ ➔** (màu cam) để Lễ tân mở xem chi tiết từng hạng mục thợ nào đang làm, hạng mục nào đã xong. |
| **4. CHỜ BÀN GIAO** | `Hoàn thành` | Tất cả hạng mục trên xe đã được KTV bấm **Hoàn thành**. Lễ tân chuyển sang bước **Lập hóa đơn thanh toán** và bàn giao xe cho khách. |

---

## 3. Chốt báo giá & Phân công KTV (Tại cột 2)

Khi nhấp vào thẻ xe ở cột **2. CHỜ XÁC NHẬN BÁO GIÁ**, cửa sổ **Báo Giá & Phân Công Sửa Chữa** sẽ mở ra.

<div class="image-placeholder">
📸 <strong>Vị trí chèn ảnh minh họa:</strong> Chụp cửa sổ <code>Báo Giá &amp; Phân Công Sửa Chữa</code> (<code>docs/public/images/le-tan/chot-bao-gia-phan-cong.png</code>), làm nổi bật bảng hạng mục dịch vụ/phụ tùng, cột chọn KTV và 2 nút ở chân cửa sổ.
</div>

### Các bước thực hiện
1. **Kiểm tra bảng hạng mục báo giá:** Xem kỹ từng dòng dịch vụ, phụ tùng đi kèm, số lượng, đơn giá, thuế VAT và **Tổng tiền** ở phía dưới để thông báo cho khách hàng.
2. **Phân công Kỹ thuật viên theo chuyên môn:**
   - Với mỗi dòng **Dịch vụ**, hệ thống tự động lọc danh sách **KTV đúng chuyên môn** của dịch vụ đó và ưu tiên xếp KTV rảnh lên đầu.
   - Quan sát ký hiệu trạng thái bên cạnh tên KTV trong danh sách chọn:
     - `🟢 (Rảnh tay)`: KTV hiện chưa có việc đang làm — nên ưu tiên chọn.
     - `🟡 (Đang có X việc)`: KTV đang phụ trách `X` việc khác.
   - Đảm bảo **tất cả dịch vụ đều đã chọn KTV phụ trách**.
3. **Xác nhận quyết định của khách:**
   - **Trường hợp khách đồng ý sửa:** Nhấn nút **Khách Chốt & Phân Công Thợ**. Hệ thống lưu báo giá, trừ tồn kho phụ tùng tương ứng, tạo phiếu phân công cho từng KTV và chuyển thẻ xe sang cột **3. ĐANG SỬA CHỮA**.
   - **Trường hợp khách không đồng ý sửa:** Nhấn nút **Khách Từ Chối** (góc dưới bên trái), nhập lý do từ chối (nếu bỏ trống hệ thống mặc định ghi *"Khách từ chối báo giá"*). Phiếu chuyển sang trạng thái `Đã hủy` và biến mất khỏi hàng đợi xưởng.

::: tip Mẹo theo dõi tiến độ
Ở cột **3. ĐANG SỬA CHỮA**, khi khách gọi điện hỏi thăm tình trạng xe, bạn chỉ cần nhấn nút **Tiến độ ➔** trên thẻ xe để xem ngay từng hạng mục đang ở trạng thái *Chờ thực hiện*, *Đang sửa* hay *Hoàn thành*.
:::

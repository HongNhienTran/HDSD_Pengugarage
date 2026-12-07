# Quy trình vận hành tổng thể tại gara

Tài liệu này mô tả luồng phối hợp khép kín giữa **Lễ tân** và **Kỹ thuật viên** trên phần mềm **Pengu Garage**, từ lúc xe vào xưởng đến khi hoàn tất thanh toán và bàn giao xe cho khách.

---

## 1. Sơ đồ luồng dịch vụ tại xưởng

```mermaid
flowchart TD
    A["1. Lễ tân: Tiếp nhận xe<br/>(Chọn xe / Khách hàng, nhập ODO, chìa khóa)"] --> B{"Dịch vụ có dùng<br/>phụ tùng không?"}

    B -- "Có (Luồng tiêu chuẩn)" --> C["Trạng thái: Đang kiểm tra<br/>Phân công KTV kiểm tra xe"]
    C --> D["2. KTV: Màn hình Kiểm tra<br/>Ghi chẩn đoán, thêm dịch vụ & phụ tùng"]
    D --> E["Trạng thái: Chờ xác nhận báo giá<br/>(Chuyển sang cột 2 Kanban)"]
    E --> F{"3. Lễ tân: Báo giá & Khách duyệt"}

    B -- "Không (Tiếp nhận nhanh<br/>vd: Rửa xe)" --> E

    F -- "Khách Từ Chối" --> G["Phiếu: Đã hủy<br/>Lưu lịch sử tiếp nhận"]
    F -- "Khách Chốt & Phân Công Thợ" --> H["Trạng thái: Đang sửa chữa<br/>Tự động trừ kho phụ tùng & giao KTV"]
    H --> I["4. KTV: Phiếu phân công<br/>Bấm Bắt đầu sửa -> Hoàn thành"]
    I --> J{"Tất cả hạng mục<br/>đã xong?"}
    J -- "Chưa" --> I
    J -- "Xong hết" --> K["Trạng thái: Hoàn thành<br/>(Cột 4: Chờ bàn giao)"]
    K --> L["5. Lễ tân: Lập hóa đơn thanh toán<br/>Tiền mặt / Chuyển khoản QR -> Xác nhận"]
    L --> M["Phiếu: Đã thanh toán<br/>Hoàn tất bàn giao xe"]
```

---

## 2. Chi tiết 5 chặng phối hợp liên phòng ban

### Chặng 1: Tiếp nhận xe tại quầy (`Lễ tân`)
- Lễ tân mở **Tiếp nhận → Tiếp nhận xe**, nhấn **Tạo Tiếp Nhận**.
- Tra cứu xe theo **Biển số** (hoặc thêm nhanh khách hàng & xe mới).
- Tùy thuộc dịch vụ khách chọn:
  - **Luồng tiêu chuẩn (Cần KTV kiểm tra):** Khi có ít nhất một dịch vụ cần phụ tùng/kiểm tra kỹ thuật, Lễ tân chọn **KTV phụ trách kiểm tra**. Phiếu vào trạng thái `Đang kiểm tra` (Cột `1. ĐANG KIỂM TRA` trên Kanban).
  - **Luồng tiếp nhận nhanh:** Nếu toàn bộ dịch vụ khách chọn **không sử dụng phụ tùng** (ví dụ: rửa xe, vệ sinh cơ bản), hệ thống bỏ qua bước KTV kiểm tra và đưa thẳng phiếu sang trạng thái `Chờ xác nhận báo giá` (Cột `2. CHỜ XÁC NHẬN BÁO GIÁ`).
- Xem chi tiết tại: [Tiếp nhận xe](/le-tan/tiep-nhan-xe).

### Chặng 2: Kiểm tra chẩn đoán & Đề xuất vật tư (`Kỹ thuật viên`)
- Kỹ thuật viên mở **Ca sửa & Phân công → Kiểm tra**, chọn xe đang ở trạng thái chờ kiểm tra.
- Nhập **kết luận chẩn đoán**, bổ sung các **dịch vụ** phát sinh và chọn **phụ tùng đi kèm** (gắn đúng vào dịch vụ có sử dụng phụ tùng) rồi gửi kết quả.
- Hệ thống tự động đẩy phiếu sang cột `2. CHỜ XÁC NHẬN BÁO GIÁ` để Lễ tân làm việc với khách.

### Chặng 3: Chốt báo giá & Phân công KTV thi công (`Lễ tân`)
- Lễ tân vào **Tiếp nhận → Hàng đợi xe tại xưởng**, mở phiếu ở cột `2. CHỜ XÁC NHẬN BÁO GIÁ`.
- Trao đổi chi phí (công thợ + phụ tùng + thuế VAT) với khách hàng:
  - Nếu khách đồng ý: chọn KTV phù hợp chuyên môn cho từng hạng mục (ưu tiên KTV đang rảnh) rồi nhấn **Khách Chốt & Phân Công Thợ**. Xe chuyển sang cột `3. ĐANG SỬA CHỮA`.
  - Nếu khách không sửa: nhấn **Khách Từ Chối** và nhập lý do hủy.
- Xem chi tiết tại: [Hàng đợi xe tại xưởng](/le-tan/hang-doi-xuong).

### Chặng 4: Thi công & Cập nhật tiến độ (`Kỹ thuật viên`)
- Kỹ thuật viên mở **Ca sửa & Phân công → Phiếu phân công**:
  - Nhấn **Bắt đầu sửa** khi bắt tay thực hiện hạng mục.
  - Nhấn **Hoàn thành** sau khi sửa xong và kiểm tra lại.
- Khi tất cả hạng mục trên xe hoàn thành, phiếu chuyển sang cột `4. CHỜ BÀN GIAO` (`Hoàn thành`).

### Chặng 5: Thanh toán & Bàn giao (`Lễ tân`)
- Lễ tân mở **Quản lý hóa đơn → Lập hóa đơn thanh toán** (hoặc bấm trực tiếp nút thanh toán từ chi tiết phiếu/Kanban).
- Kiểm tra hóa đơn, chọn phương thức **Tiền mặt** (nhập tiền khách đưa để tính tiền thừa) hoặc **Chuyển khoản QR**.
- Nhấn **XÁC NHẬN THANH TOÁN**. Phiếu chuyển sang `Đã thanh toán`, kết thúc lượt dịch vụ.
- Xem chi tiết tại: [Lập hóa đơn thanh toán](/le-tan/lap-hoa-don-thanh-toan).

---

## 3. Luồng bán lẻ phụ tùng không qua sửa chữa (`Lễ tân`)
Nếu khách chỉ đến mua dầu nhớt, phụ kiện, phụ tùng mang về:
- Lễ tân sử dụng **Bán hàng & Phụ tùng → Tạo đơn bán hàng (POS)** để chọn sản phẩm, tự động áp dụng mã khuyến mãi tốt nhất và chọn **THANH TOÁN & IN HÓA ĐƠN** ngay hoặc **In tạm tính** để thu tiền tại màn hình **Lập hóa đơn thanh toán**.
- Xem chi tiết tại: [Tạo đơn bán hàng (POS)](/le-tan/ban-hang-pos).

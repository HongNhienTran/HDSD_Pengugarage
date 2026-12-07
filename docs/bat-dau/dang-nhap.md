# Đăng nhập & Đăng xuất

Trang này hướng dẫn cách mở ứng dụng **Pengu Garage** trên máy tính, đăng nhập đúng tài khoản nhân viên, xử lý các thông báo thường gặp và đăng xuất an toàn sau ca làm việc.

---

## 1. Mở ứng dụng và Đăng nhập

1. Nhấp đúp biểu tượng **Pengu Garage** trên màn hình máy tính để khởi động phần mềm (màn hình chào hiển thị trong giây lát rồi chuyển sang cửa sổ **Pengu Garage - Đăng nhập hệ thống**).
2. Nhập thông tin tài khoản:
   - **Tên đăng nhập / Mã nhân viên:** Nhập mã nhân viên được Quản lý cấp (ví dụ: `NV001`, `NV002`). Hệ thống tự động chuẩn hóa chữ in hoa.
   - **Mật khẩu:** Nhập mật khẩu của bạn.
     - *Lưu ý tài khoản mới:* Nếu bạn là nhân viên mới được tạo tài khoản, hãy dùng **mật khẩu mặc định ban đầu (`123456`)** do Quản lý hướng dẫn và đổi mật khẩu khi cần.
   - Có thể nhấn biểu tượng **con mắt** ở góc phải ô mật khẩu để hiện/ẩn ký tự đang nhập.
3. *(Tùy chọn)* Đánh dấu vào ô **Ghi nhớ đăng nhập** nếu bạn dùng máy tính cố định tại quầy để phần mềm tự điền sẵn Mã nhân viên ở lần mở sau.
4. Nhấn nút **Đăng nhập**. Hệ thống sẽ tự động mở đúng giao diện làm việc theo chức vụ của bạn (**Quản lý**, **Lễ tân**, hoặc **Kỹ thuật viên**).

<div class="image-placeholder">
📸 <strong>Vị trí chèn ảnh minh họa:</strong> Chụp màn hình cửa sổ <code>Pengu Garage - Đăng nhập hệ thống</code> (<code>docs/public/images/bat-dau/dang-nhap.png</code>), đánh số 1-2-3 vào ô Tên đăng nhập, ô Mật khẩu, nút Ghi nhớ đăng nhập và nút Đăng nhập.
</div>

---

## 2. Xử lý các thông báo khi đăng nhập

| Thông báo hiển thị trên màn hình | Nguyên nhân | Cách xử lý |
| :--- | :--- | :--- |
| **"Vui lòng nhập tên đăng nhập / mã nhân viên."** | Bạn chưa nhập Mã nhân viên trước khi bấm Đăng nhập. | Nhập đúng Mã nhân viên được cấp rồi thử lại. |
| **"Vui lòng nhập mật khẩu của bạn."** | Ô Mật khẩu đang bị bỏ trống. | Nhập mật khẩu của bạn. |
| **"Tên đăng nhập hoặc mật khẩu không chính xác."** | Sai Mã nhân viên hoặc sai Mật khẩu (thường do bật `CapsLock` hoặc gõ bộ gõ tiếng Việt). | Kiểm tra lại `CapsLock`, tắt bộ gõ Telex/VNI nếu cần rồi nhập lại. |
| **"Tài khoản đã bị khóa"** | Tài khoản của bạn đang ở trạng thái tạm khóa trên hệ thống. | Liên hệ **Quản lý Gara** để kiểm tra và mở khóa tài khoản. |
| **"Nhân viên sở hữu tài khoản đã ngừng làm việc"** | Hồ sơ nhân viên đang ở trạng thái ngừng hoạt động. | Liên hệ **Quản lý Gara** để cập nhật lại trạng thái làm việc. |
| **Quên mật khẩu?** | Khi bấm dòng **Quên mật khẩu?**, hệ thống hiện thông báo hướng dẫn liên hệ Quản lý. | Liên hệ **Quản lý Gara (mã NV000)** để được đặt lại mật khẩu về mặc định. |

::: warning Lưu ý kết nối
Nếu xuất hiện hộp thoại **"Lỗi kết nối hệ thống"** (không thể kết nối cơ sở dữ liệu), vui lòng kiểm tra kết nối mạng nội bộ tại gara hoặc báo ngay cho bộ phận kỹ thuật/quản lý kiểm tra máy chủ.
:::

---

## 3. Đăng xuất khỏi hệ thống

Khi hết ca làm việc hoặc cần chuyển sang tài khoản nhân viên khác trên cùng máy tính:

1. Quan sát góc **trên cùng bên phải** thanh điều hướng (Header) nơi hiển thị **tên nhân viên và chức vụ** của bạn.
2. Nhấn nút **Đăng xuất** (nút màu đỏ nhạt nằm ngoài cùng bên phải).
3. Xác nhận đăng xuất nếu có hộp thoại hỏi lại. Phần mềm sẽ đóng màn hình làm việc hiện tại và quay về **Màn hình Đăng nhập**.

::: tip Mẹo bảo mật tại quầy
Luôn **Đăng xuất** trước khi rời vị trí làm việc, đặc biệt đối với tài khoản **Quản lý** và **Lễ tân** có quyền lập hóa đơn và thu tiền.
:::

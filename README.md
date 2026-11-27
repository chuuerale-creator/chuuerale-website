# Chuuerale — Website

Website tĩnh HTML/CSS/JavaScript cho thương hiệu thời trang cho thuê và mua.

## Định hướng hàng hóa
Chuuerale kết hợp **hàng mới** và **hàng tuyển chọn**. Trong `products.js`, dùng:
- `sourceType: "new"` — hàng mới
- `sourceType: "curated"` — hàng tuyển chọn

Đây là nhãn phân loại nguồn hàng, không mặc định hàng tuyển chọn là đồ secondhand. Có thể bổ sung mô tả tình trạng riêng trong `description` nếu cần.

## Chỉnh sửa sản phẩm
1. Mở `products.js`.
2. Sao chép một object sản phẩm.
3. Cập nhật `code`, `name`, `category`, `sourceType`, `image`, giá, size, màu và mô tả.
4. Đặt ảnh tương ứng trong `assets/products/` và đảm bảo tên file trùng đường dẫn.

Giá và sản phẩm hiện tại chỉ là dữ liệu demo để dựng giao diện. Hãy thay bằng hàng hóa, hình ảnh, giá và tình trạng thực tế trước khi công khai/nhận đơn.

## Feedback khách hàng
Khu vực feedback hiện được để trống có chủ đích. Khi có phản hồi thật:
1. Thêm ảnh đã được khách đồng ý đăng vào `assets/feedback/`.
2. Mở `feedback.js`, thêm vào `window.FEEDBACK_IMAGES`, ví dụ:

```js
window.FEEDBACK_IMAGES = [
  { image: "assets/feedback/feedback-01.jpg", caption: "CHR001 · Customer look" }
];
```

Không dùng ảnh minh họa hoặc feedback giả làm đánh giá khách hàng.

## Liên hệ và mạng xã hội
Các liên kết hiện nằm trong `products.js` và `index.html`. Kiểm tra lại URL Facebook chính thức trước khi xuất bản; hiện tại link Facebook đang là đường dẫn tìm kiếm theo tên trang vì chưa có URL trang trực tiếp.

## Chạy thử
Mở `index.html` bằng trình duyệt. Nếu ảnh/font hoặc một số tính năng không tải đúng khi mở trực tiếp, dùng extension Live Server trong VS Code.

## Xuất bản miễn phí
1. Đưa toàn bộ file và thư mục lên repository GitHub.
2. Cloudflare Dashboard → Workers & Pages → Create → Pages → Connect to Git.
3. Chọn repository.
4. Framework preset: None; Build command để trống; Build output directory là `/` hoặc `.`.
5. Deploy để nhận địa chỉ `*.pages.dev`.

## Phạm vi hiện tại
Đây là website giới thiệu bộ sưu tập và nhận liên hệ, chưa có giỏ hàng, thanh toán, đặt lịch thuê tự động hoặc quản lý tồn kho. Cần xác nhận thủ công tình trạng hàng, ngày thuê, tiền cọc, vận chuyển và điều kiện thuê trước khi chốt đơn.

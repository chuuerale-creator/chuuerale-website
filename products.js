/*
  CHUUERALE – QUẢN LÝ SẢN PHẨM TẠI ĐÂY
  Thêm/sửa sản phẩm ngay trong mảng PRODUCTS.
  sourceType:
    "new"     = Hàng mới
    "curated" = Hàng tuyển chọn
  Đặt ảnh thật trong assets/products/ và cập nhật trường image.
  Giá hiện tại là dữ liệu demo, cần thay trước khi nhận đơn.
*/

const PRODUCTS = [
  {
    code: "CHR001",
    name: "Era Alice",
    category: "Dresses",
    sourceType: "new",

    images: [
      "assets/products/CHR001.jpg",
      "assets/products/CHR001-2.jpg",
      "assets/products/CHR001-3.jpg"
    ],

    rentalPrice: 199000,
    rentalUnit: "ngày",
    salePrice: 995000,
    sizes: ["S", "M"],
    colors: ["Cream"],
    status: "Còn hàng",
    description: "Thiết kế tweed mới với phom dáng nữ tính, phù hợp cho những buổi hẹn và dịp đặc biệt.",
    canRent: true,
    canBuy: true
  }
];
  {
    code: "CHR002",
    name: "Black Evening Dress",
    category: "Dresses",
    sourceType: "curated",
    image: "assets/products/CHR002.jpg",
    rentalPrice: 180000,
    rentalUnit: "ngày",
    salePrice: 1090000,
    sizes: ["S", "M"],
    colors: ["Black"],
    status: "Còn hàng",
    description: "Một thiết kế đầm đen được Chuuerale tuyển chọn kỹ lưỡng, thanh lịch cho những buổi tiệc tối.",
    canRent: true,
    canBuy: true
  },
  {
    code: "CHR003",
    name: "Pink Bow Blouse",
    category: "Tops",
    sourceType: "new",
    image: "assets/products/CHR003.jpg",
    rentalPrice: 90000,
    rentalUnit: "ngày",
    salePrice: 490000,
    sizes: ["S", "M", "L"],
    colors: ["Pink"],
    status: "Còn hàng",
    description: "Áo blouse mới điểm nơ nhẹ nhàng, dễ phối cùng chân váy hoặc quần.",
    canRent: true,
    canBuy: true
  },
  {
    code: "CHR004",
    name: "Satin Long Skirt",
    category: "Skirts",
    sourceType: "curated",
    image: "assets/products/CHR004.jpg",
    rentalPrice: 100000,
    rentalUnit: "ngày",
    salePrice: 590000,
    sizes: ["S", "M"],
    colors: ["Champagne"],
    status: "Còn hàng",
    description: "Chân váy satin được tuyển chọn bởi chất liệu mềm mại và sắc champagne tinh tế.",
    canRent: true,
    canBuy: true
  }
];

// Thay bằng link đặt hàng chính thức (Instagram/Zalo) trước khi xuất bản.
const CONTACT_URL = "https://www.instagram.com/chuu_era.le/";
const SOCIAL_LINKS = {
  instagram: "https://www.instagram.com/chuu_era.le/",
  threads: "https://www.threads.net/@chuu_era.le",
  facebook: "https://www.facebook.com/search/top?q=Chuu%20EraLe"
};

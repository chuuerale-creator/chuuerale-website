
/*
  CHUUERALE – QUẢN LÝ SẢN PHẨM TẠI ĐÂY
  Thêm/sửa sản phẩm ngay trong mảng PRODUCTS.
  sourceType:
    "new"     = Hàng mới
    "curated" = Hàng tuyển chọn
  Mỗi sản phẩm dùng images để chứa nhiều ảnh.
*/

const PRODUCTS = [
  {
    code: "CHR001",
    name: "Era Alice",
    category: "Dresses",
    sourceType: "new",
    images: [
      "assets/products/CHR001.JPG",
      "assets/products/CHR001-2.JPG",
      "assets/products/CHR001-3.JPG"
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
  },
  {
    code: "CHR002",
    name: "Era Sò Vintage Acelia",
    category: "Dresses",
    sourceType: "curated",
    images: [
      "assets/products/CHR002.JPG",
      "assets/products/CHR002-2.JPG",
      "assets/products/CHR002-3.JPG"
    ],
    rentalPrice: 270000,
    rentalUnit: "ngày",
    salePrice: 1320000,
    sizes: ["S","M", "L"],
    colors: ["Xanh", "Be"],
    status: "Còn hàng",
    description: "Một chiếc váy nhẹ nhàng custom 99% giống Sò Vintage với giá ưu đãi.",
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

const CONTACT_URL = "https://www.instagram.com/chuu_era.le/";

const SOCIAL_LINKS = {
  instagram: "https://www.instagram.com/chuu_era.le/",
  threads: "https://www.threads.net/@chuu_era.le",
  facebook: "https://www.facebook.com/search/top?q=Chuu%20EraLe"
};

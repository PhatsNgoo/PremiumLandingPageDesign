// Shared content + imagery for the Masterise Homes landing page.
export const u = (id: string, w: number, h: number) =>
  `https://images.unsplash.com/photo-${id}?w=${w}&h=${h}&fit=crop&auto=format&q=80`;

export const IMG = {
  heroTower: u("1674857567490-290dd93aaa62", 1400, 1750),
  heroInterior: u("1680416124510-5eae1beca412", 1200, 800),
  pool: u("1776363497229-616cc7a541fe", 1600, 900),
  interiorA: u("1738168246881-40f35f8aba0a", 1200, 900),
  interiorB: u("1741764014072-68953e93cd48", 1200, 900),
  interiorC: u("1757924461488-ef9ad0670978", 1200, 900),
  towerA: u("1610819316905-1dabf94e09f1", 1000, 1400),
  towerB: u("1663906720284-e73b889a3fb3", 1200, 800),
  towerC: u("1723062928248-4ae52b4fcf4a", 1000, 1400),
  towerD: u("1551944049-6a6a9629f8f2", 1200, 800),
};

export type Project = {
  id: string;
  slug: string;
  name: string;
  collection: string;
  location: string;
  tagline: string;
  price: string;
  pricePerSqm: string;
  status: string;
  match: number;
  image: string;
};

// 02 — Personalised recommendations
export const RECOMMENDED: Project[] = [
  {
    id: "lumiere-ocean-crest",
    slug: "lumiere-ocean-crest",
    name: "Lumière Ocean Crest",
    collection: "Lumière Series",
    location: "Thủ Đức · TP.HCM",
    tagline: "Sống giao cảm, khắc giá trị",
    price: "Từ 9.8 tỷ",
    pricePerSqm: "Từ 128 triệu/m²",
    status: "Bàn giao 2027",
    match: 96,
    image: IMG.interiorA,
  },
  {
    id: "one-central-saigon",
    slug: "one-central-saigon",
    name: "One Central Saigon",
    collection: "Branded Residences",
    location: "Quận 1 · TP.HCM",
    tagline: "Trung tâm của mọi trung tâm",
    price: "Từ 28 tỷ",
    pricePerSqm: "Từ 310 triệu/m²",
    status: "Đang mở bán",
    match: 92,
    image: IMG.pool,
  },
  {
    id: "masteri-grand-view",
    slug: "masteri-grand-view",
    name: "Masteri Grand View",
    collection: "Masteri Collection",
    location: "TP. Thủ Đức",
    tagline: "Chuẩn sống hàng hiệu",
    price: "Từ 5.4 tỷ",
    pricePerSqm: "Từ 82 triệu/m²",
    status: "Nhận nhà ngay",
    match: 88,
    image: IMG.interiorB,
  },
  {
    id: "lumiere-riverside",
    slug: "lumiere-riverside",
    name: "Lumière Riverside",
    collection: "Lumière Series",
    location: "TP. Thủ Đức",
    tagline: "Ven sông An Phú",
    price: "Từ 7.2 tỷ",
    pricePerSqm: "Từ 105 triệu/m²",
    status: "Đang mở bán",
    match: 90,
    image: IMG.towerA,
  },
  {
    id: "the-global-city",
    slug: "the-global-city",
    name: "The Global City",
    collection: "Branded Residences",
    location: "Quận 2 · TP.HCM",
    tagline: "Trung tâm mới của Sài Gòn",
    price: "Từ 12 tỷ",
    pricePerSqm: "Từ 155 triệu/m²",
    status: "Sắp mở bán",
    match: 85,
    image: IMG.towerB,
  },
  {
    id: "masteri-west-heights",
    slug: "masteri-west-heights",
    name: "Masteri West Heights",
    collection: "Masteri Collection",
    location: "Tây Mỗ · Hà Nội",
    tagline: "Sống trọn phía Tây",
    price: "Từ 4.1 tỷ",
    pricePerSqm: "Từ 68 triệu/m²",
    status: "Nhận nhà ngay",
    match: 83,
    image: IMG.towerC,
  },
];

// 06 — Full catalogue
export const CATALOGUE: Project[] = [
  { id: "lumiere-riverside", slug: "lumiere-riverside", name: "Lumière Riverside", collection: "Lumière Series", location: "TP. Thủ Đức", tagline: "Ven sông An Phú", price: "Từ 7.2 tỷ", pricePerSqm: "Từ 105 triệu/m²", status: "Đang mở bán", match: 0, image: IMG.towerA },
  { id: "the-global-city", slug: "the-global-city", name: "The Global City", collection: "Branded Residences", location: "Quận 2", tagline: "Trung tâm mới của Sài Gòn", price: "Từ 12 tỷ", pricePerSqm: "Từ 155 triệu/m²", status: "Sắp mở bán", match: 0, image: IMG.towerB },
  { id: "masteri-west-heights", slug: "masteri-west-heights", name: "Masteri West Heights", collection: "Masteri Collection", location: "Tây Mỗ · Hà Nội", tagline: "Sống trọn phía Tây", price: "Từ 4.1 tỷ", pricePerSqm: "Từ 68 triệu/m²", status: "Nhận nhà ngay", match: 0, image: IMG.towerC },
  { id: "lumiere-boulevard", slug: "lumiere-boulevard", name: "Lumière Boulevard", collection: "Lumière Series", location: "TP. Thủ Đức", tagline: "Nhịp sống đại lộ", price: "Từ 8.6 tỷ", pricePerSqm: "Từ 118 triệu/m²", status: "Đang mở bán", match: 0, image: IMG.towerD },
];

export const AGENTS = [
  { name: "Nguyễn Minh Anh", title: "Chuyên viên tư vấn cấp cao", deals: "220+ giao dịch", rating: "4.98", phone: "0901234567", zalo: "0901234567", image: u("1581065178047-8ee15951ede6", 600, 720) },
  { name: "Trần Quốc Bảo", title: "Chuyên gia đầu tư bất động sản", deals: "180+ giao dịch", rating: "4.96", phone: "0912345678", zalo: "0912345678", image: u("1647580427155-0483906cb9de", 600, 720) },
  { name: "Lê Thu Hà", title: "Trưởng nhóm dòng sản phẩm hàng hiệu", deals: "310+ giao dịch", rating: "5.00", phone: "0987654321", zalo: "0987654321", image: u("1614786269829-d24616faf56d", 600, 720) },
];

export const SOCIAL = [
  { handle: "@masterise.living", type: "Video tour", title: "Bên trong penthouse Lumière", views: "1.2M", likes: "84K", tag: "Video" },
  { handle: "@homekoc.vy", type: "KOC review", title: "Trải nghiệm Sky Lounge tầng 50", views: "684K", likes: "52K", tag: "KOC" },
  { handle: "@clbnhasang", type: "CLB Nhà sang", title: "Tọa đàm: Đầu tư hàng hiệu 2026", views: "412K", likes: "31K", tag: "CLBNS" },
  { handle: "@masterise.living", type: "Reel", title: "Hoàng hôn bên hồ bơi vô cực", views: "2.1M", likes: "196K", tag: "Trending" },
  { handle: "@saigon.homes", type: "Video tour", title: "Tham quan căn hộ mẫu 3PN", views: "538K", likes: "40K", tag: "Video" },
  { handle: "@investwithha", type: "KOC review", title: "Vì sao tôi chọn Masteri", views: "271K", likes: "22K", tag: "KOC" },
  { handle: "@masterise.living", type: "Reel", title: "Sáng sớm tại công viên nội khu", views: "1.6M", likes: "128K", tag: "Trending" },
  { handle: "@clbnhasang", type: "CLB Nhà sang", title: "Review tiện ích chuẩn 5 sao", views: "349K", likes: "27K", tag: "CLBNS" },
  { handle: "@clb.ngoisao", type: "CLB Ngôi sao review", title: "CLB Ngôi sao ghé thăm Lumière Riverside", views: "612K", likes: "58K", tag: "CLB Ngôi sao" },
  { handle: "@clb.ngoisao", type: "CLB Ngôi sao review", title: "Diễn viên A tham quan penthouse One Central", views: "1.4M", likes: "142K", tag: "CLB Ngôi sao" },
  { handle: "@koc.landvy", type: "KOC review", title: "KOC review căn 2PN The Global City", views: "389K", likes: "33K", tag: "KOC" },
  { handle: "@koc.reviewnha", type: "KOC review", title: "Soi thật căn hộ mẫu Masteri Grand View", views: "455K", likes: "37K", tag: "KOC" },
];

// Mức tăng giá trung bình theo năm (thị trường thứ cấp căn hộ hàng hiệu)
export const PRICE_GROWTH = [
  { year: "2022", pct: 8.4 },
  { year: "2023", pct: 11.2 },
  { year: "2024", pct: 13.7 },
  { year: "2025", pct: 16.5 },
];

export type LoyaltyTier = {
  tier: string;
  tagline: string;
  threshold: string;
  perks: string[];
  featured?: boolean;
};

// Chương trình khách hàng thân thiết — Masterise Privé
export const LOYALTY_TIERS: LoyaltyTier[] = [
  {
    tier: "Silver",
    tagline: "Khởi đầu đặc quyền",
    threshold: "Sở hữu căn hộ đầu tiên",
    perks: [
      "Ưu tiên nhận thông tin & giữ chỗ đợt mở bán",
      "Quà tân gia và chăm sóc cư dân riêng",
      "Mời tham dự sự kiện ra mắt dự án",
    ],
  },
  {
    tier: "Gold",
    tagline: "Đồng hành dài lâu",
    threshold: "Từ 2 giao dịch hoặc giới thiệu thành công",
    perks: [
      "Chiết khấu cộng dồn cho giao dịch tiếp theo",
      "Chuyên viên tư vấn danh mục đầu tư riêng",
      "Đặc quyền tại chuỗi tiện ích và đối tác cao cấp",
    ],
    featured: true,
  },
  {
    tier: "Diamond",
    tagline: "Đẳng cấp tinh hoa",
    threshold: "Nhà đầu tư & cư dân thân thiết",
    perks: [
      "Ưu tiên tuyệt đối giỏ hàng đẹp trước mở bán",
      "Sự kiện private, du lịch trải nghiệm quốc tế",
      "Quản gia và dịch vụ concierge cá nhân hóa",
    ],
  },
];

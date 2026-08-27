// Tin đăng bán/cho thuê — lớp tính năng "HouseNow" phủ trên nội dung dự án Masterise.
import { IMG, AGENTS } from "./site";

export type Deal = "Bán" | "Cho thuê";

export type Listing = {
  id: string;
  title: string;
  projectSlug: string;
  projectName: string;
  deal: Deal;
  price: string; // "9,8 tỷ" | "32 triệu/tháng"
  pricePerSqm?: string; // chỉ với tin bán
  area: number;
  bedrooms: number;
  bathrooms: number;
  floor: string;
  direction: string;
  view: string;
  location: string;
  images: string[];
  postedAt: string;
  agentIndex: number;
  verified: boolean;
  tag?: string; // "Nổi bật" | "Mới" | "Giá tốt"
  description: string;
  highlights: string[];
};

export const LISTINGS: Listing[] = [
  {
    id: "lm-oc-a2508",
    title: "Căn góc 3PN view sông, nội thất hoàn thiện Lumière Ocean Crest",
    projectSlug: "lumiere-ocean-crest",
    projectName: "Lumière Ocean Crest",
    deal: "Bán",
    price: "11,2 tỷ",
    pricePerSqm: "132 triệu/m²",
    area: 85,
    bedrooms: 3,
    bathrooms: 2,
    floor: "Tầng 25",
    direction: "Đông Nam",
    view: "Sông Sài Gòn",
    location: "Thủ Đức · TP.HCM",
    images: [IMG.interiorA, IMG.heroInterior, IMG.interiorB, IMG.pool],
    postedAt: "2 giờ trước",
    agentIndex: 0,
    verified: true,
    tag: "Nổi bật",
    description:
      "Căn góc hai mặt thoáng, đón trọn tầm nhìn sông và công viên nội khu. Bàn giao nội thất cao cấp theo tiêu chuẩn hàng hiệu, sẵn sàng dọn vào ở hoặc cho thuê dòng tiền.",
    highlights: ["Căn góc 2 view", "Nội thất bàn giao đầy đủ", "Sổ hồng sẵn sàng", "Sổ hồng lâu dài"],
  },
  {
    id: "oc-sg-ph01",
    title: "Penthouse duplex One Central Saigon, trung tâm Quận 1",
    projectSlug: "one-central-saigon",
    projectName: "One Central Saigon",
    deal: "Bán",
    price: "68 tỷ",
    pricePerSqm: "345 triệu/m²",
    area: 197,
    bedrooms: 4,
    bathrooms: 4,
    floor: "Tầng 48–49",
    direction: "Tây Nam",
    view: "Toàn cảnh trung tâm",
    location: "Quận 1 · TP.HCM",
    images: [IMG.heroInterior, IMG.interiorC, IMG.pool, IMG.interiorA],
    postedAt: "5 giờ trước",
    agentIndex: 2,
    verified: true,
    tag: "Nổi bật",
    description:
      "Penthouse hai tầng hiếm có tại trái tim Quận 1, trần cao thông tầng, hồ bơi riêng và tầm nhìn panorama toàn thành phố. Suất sở hữu giới hạn cho giới tinh hoa.",
    highlights: ["Duplex thông tầng", "Hồ bơi riêng", "Concierge 24/7", "Chỗ đậu xe riêng"],
  },
  {
    id: "mgv-b1203",
    title: "Căn 2PN Masteri Grand View, nhận nhà ở ngay",
    projectSlug: "masteri-grand-view",
    projectName: "Masteri Grand View",
    deal: "Bán",
    price: "5,6 tỷ",
    pricePerSqm: "84 triệu/m²",
    area: 67,
    bedrooms: 2,
    bathrooms: 2,
    floor: "Tầng 12",
    direction: "Đông",
    view: "Nội khu & hồ bơi",
    location: "TP. Thủ Đức",
    images: [IMG.interiorB, IMG.interiorC, IMG.heroInterior, IMG.pool],
    postedAt: "Hôm qua",
    agentIndex: 1,
    verified: true,
    tag: "Giá tốt",
    description:
      "Căn 2 phòng ngủ tối ưu công năng, ban công đón nắng sớm nhìn thẳng hồ bơi. Đã có sổ, nhận nhà ở ngay hoặc khai thác cho thuê chuyên gia.",
    highlights: ["Nhận nhà ngay", "Đã có sổ hồng", "Gần tuyến Metro", "View hồ bơi"],
  },
  {
    id: "lr-c0906",
    title: "Cho thuê 2PN Lumière Riverside full nội thất, ven sông An Phú",
    projectSlug: "lumiere-riverside",
    projectName: "Lumière Riverside",
    deal: "Cho thuê",
    price: "26 triệu/tháng",
    area: 72,
    bedrooms: 2,
    bathrooms: 2,
    floor: "Tầng 9",
    direction: "Nam",
    view: "Sông & landmark",
    location: "TP. Thủ Đức",
    images: [IMG.interiorC, IMG.interiorA, IMG.heroInterior, IMG.interiorB],
    postedAt: "3 giờ trước",
    agentIndex: 0,
    verified: true,
    tag: "Mới",
    description:
      "Căn hộ ven sông, nội thất cao cấp còn mới, sẵn sàng dọn vào ở. Vị trí kết nối nhanh về trung tâm Quận 1, phù hợp chuyên gia và gia đình trẻ.",
    highlights: ["Full nội thất", "Dọn vào ở ngay", "View sông", "Bao phí quản lý"],
  },
  {
    id: "tgc-d1804",
    title: "Căn 3PN The Global City, trung tâm mới phía Đông",
    projectSlug: "the-global-city",
    projectName: "The Global City",
    deal: "Bán",
    price: "13,5 tỷ",
    pricePerSqm: "158 triệu/m²",
    area: 86,
    bedrooms: 3,
    bathrooms: 2,
    floor: "Tầng 18",
    direction: "Tây Bắc",
    view: "Đại lộ trung tâm",
    location: "Quận 2 · TP.HCM",
    images: [IMG.towerB, IMG.interiorA, IMG.pool, IMG.interiorC],
    postedAt: "1 ngày trước",
    agentIndex: 2,
    verified: false,
    tag: "Mới",
    description:
      "Sở hữu căn hộ tại trung tâm mới sầm uất bậc nhất phía Đông, tiềm năng tăng giá cùng hạ tầng và tiện ích thương mại đang hình thành.",
    highlights: ["Trung tâm phía Đông", "Tiềm năng tăng giá", "Tiện ích thương mại", "Bàn giao 2026"],
  },
  {
    id: "mwh-e2101",
    title: "Cho thuê 2PN Masteri West Heights, phía Tây Hà Nội",
    projectSlug: "masteri-west-heights",
    projectName: "Masteri West Heights",
    deal: "Cho thuê",
    price: "16 triệu/tháng",
    area: 63,
    bedrooms: 2,
    bathrooms: 2,
    floor: "Tầng 21",
    direction: "Đông Nam",
    view: "Thành phố",
    location: "Tây Mỗ · Hà Nội",
    images: [IMG.interiorA, IMG.interiorB, IMG.heroInterior, IMG.towerC],
    postedAt: "6 giờ trước",
    agentIndex: 1,
    verified: true,
    tag: "Giá tốt",
    description:
      "Căn hộ tầng cao thoáng đãng, nội thất đầy đủ, cư dân hiện hữu đông đúc với đầy đủ tiện ích. Thuận tiện di chuyển vào nội đô.",
    highlights: ["Full nội thất", "Tầng cao view thoáng", "Cộng đồng cư dân", "Gần đại lộ Thăng Long"],
  },
  {
    id: "lb-f1507",
    title: "Căn 1PN+ Lumière Boulevard, đầu tư dòng tiền",
    projectSlug: "lumiere-boulevard",
    projectName: "Lumière Boulevard",
    deal: "Bán",
    price: "3,9 tỷ",
    pricePerSqm: "112 triệu/m²",
    area: 35,
    bedrooms: 1,
    bathrooms: 1,
    floor: "Tầng 15",
    direction: "Đông",
    view: "Đại lộ",
    location: "TP. Thủ Đức",
    images: [IMG.interiorC, IMG.interiorB, IMG.heroInterior, IMG.interiorA],
    postedAt: "4 giờ trước",
    agentIndex: 0,
    verified: true,
    tag: "Giá tốt",
    description:
      "Căn 1 phòng ngủ cộng linh hoạt, diện tích tối ưu suất đầu tư ban đầu thấp, khai thác cho thuê tốt nhờ vị trí mặt đại lộ.",
    highlights: ["Vốn đầu tư thấp", "Khai thác cho thuê", "Mặt đại lộ", "Bàn giao nội thất"],
  },
  {
    id: "lm-oc-b1710",
    title: "Căn 2PN Lumière Ocean Crest, ban công hướng hồ bơi",
    projectSlug: "lumiere-ocean-crest",
    projectName: "Lumière Ocean Crest",
    deal: "Bán",
    price: "8,4 tỷ",
    pricePerSqm: "126 triệu/m²",
    area: 67,
    bedrooms: 2,
    bathrooms: 2,
    floor: "Tầng 17",
    direction: "Nam",
    view: "Hồ bơi vô cực",
    location: "Thủ Đức · TP.HCM",
    images: [IMG.pool, IMG.interiorA, IMG.interiorB, IMG.heroInterior],
    postedAt: "Hôm nay",
    agentIndex: 1,
    verified: true,
    tag: "Mới",
    description:
      "Căn 2 phòng ngủ ban công nhìn thẳng hồ bơi vô cực, thiết kế tối ưu ánh sáng tự nhiên. Chính sách thanh toán linh hoạt cho khách mua ở.",
    highlights: ["View hồ bơi", "Thanh toán linh hoạt", "Nội thất bàn giao", "Tầng trung đẹp"],
  },
];

export const getListing = (id: string): Listing | undefined =>
  LISTINGS.find((l) => l.id === id);

export const listingsByProject = (slug: string): Listing[] =>
  LISTINGS.filter((l) => l.projectSlug === slug);

export const agentForListing = (l: Listing) => AGENTS[l.agentIndex % AGENTS.length];

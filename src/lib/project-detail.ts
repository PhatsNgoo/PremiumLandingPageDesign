// Rich detail data for the Masterise Homes project detail page.
import { IMG, RECOMMENDED, CATALOGUE, u, type Project } from "./site";

export type UnitStatus = "available" | "hold" | "sold";

export type Unit = {
  code: string; // "L1-A-2508"
  tower: string; // "Tòa Lumière 1"
  type: string; // "Điển hình" | "Căn góc" | "Duplex" | "Penthouse"
  bedrooms: number; // 1 | 2 | 3 | 4
  area: number; // m²
  price: number; // VND
  direction: string; // "Đông Nam"
  view: string; // "View sông Sài Gòn"
  floor: number;
  status: UnitStatus;
  image: string;
};

export type Amenity = { icon: string; label: string; desc: string };

export type MilestoneStatus = "done" | "in-progress" | "upcoming";
export type Milestone = {
  date: string; // "05/2026"
  title: string;
  status: MilestoneStatus;
  desc: string;
  image: string;
};

export type ProjectDetail = {
  slug: string;
  name: string;
  location: string;
  overview: string;
  developer: string;
  handover: string;
  landArea: string;
  totalUnits: number;
  towers: string[];
  priceFrom: number; // VND
  heroImage: string;
  gallery: string[];
  tourFrames: string[];
  amenities: Amenity[];
  timeline: Milestone[];
  units: Unit[];
};

/* --------------------------------------------------------------- formatters */

/** 9_800_000_000 -> "9,8 tỷ" ; 980_000_000 -> "980 triệu" */
export function vnd(n: number): string {
  if (n >= 1_000_000_000) {
    const ty = n / 1_000_000_000;
    const s = Number.isInteger(ty) ? String(ty) : ty.toFixed(1);
    return `${s.replace(".", ",")} tỷ`;
  }
  return `${Math.round(n / 1_000_000)} triệu`;
}

export const STATUS_LABEL: Record<UnitStatus, string> = {
  available: "Còn hàng",
  hold: "Đang giữ chỗ",
  sold: "Đã bán",
};

export const MILESTONE_LABEL: Record<MilestoneStatus, string> = {
  done: "Hoàn thành",
  "in-progress": "Đang thi công",
  upcoming: "Sắp tới",
};

/* ---------------------------------------------------------- data generators */

const DIRECTIONS = ["Đông Nam", "Tây Nam", "Đông Bắc", "Tây Bắc", "Đông", "Nam"];
const VIEWS = ["View sông Sài Gòn", "View nội khu", "View thành phố", "View công viên", "View hồ bơi"];
const TYPES = ["Điển hình", "Căn góc", "Duplex", "Penthouse"];

// A small deterministic pseudo-random so data is stable across renders.
function seeded(seed: number) {
  let s = seed % 2147483647;
  if (s <= 0) s += 2147483646;
  return () => (s = (s * 16807) % 2147483647) / 2147483647;
}

function buildUnits(slug: string, towers: string[], basePrice: number): Unit[] {
  const rnd = seeded(slug.split("").reduce((a, c) => a + c.charCodeAt(0), 0));
  const units: Unit[] = [];
  let n = 0;
  for (const tower of towers) {
    const towerCode = tower.replace(/[^0-9]/g, "") || "1";
    for (let i = 0; i < 12; i++) {
      const bedrooms = (1 + Math.floor(rnd() * 4)) as number; // 1..4
      const area = Math.round((45 + bedrooms * 22 + rnd() * 18) * 10) / 10;
      const floor = 8 + Math.floor(rnd() * 42);
      const type =
        bedrooms >= 4 ? (rnd() > 0.5 ? "Penthouse" : "Duplex") : TYPES[Math.floor(rnd() * 2)];
      const priceMul = area / 70 + (type === "Penthouse" ? 0.8 : type === "Duplex" ? 0.4 : 0);
      const price = Math.round((basePrice * priceMul) / 100_000_000) * 100_000_000;
      const r = rnd();
      const status: UnitStatus = r > 0.72 ? "sold" : r > 0.5 ? "hold" : "available";
      const line = String.fromCharCode(65 + (i % 4)); // A..D
      units.push({
        code: `L${towerCode}-${line}-${floor}${String(2 + (i % 8)).padStart(2, "0")}`,
        tower,
        type,
        bedrooms,
        area,
        price,
        direction: DIRECTIONS[Math.floor(rnd() * DIRECTIONS.length)],
        view: VIEWS[Math.floor(rnd() * VIEWS.length)],
        floor,
        status,
        image: [IMG.interiorA, IMG.interiorB, IMG.interiorC, IMG.heroInterior][n++ % 4],
      });
    }
  }
  return units;
}

const AMENITIES: Amenity[] = [
  { icon: "pool", label: "Hồ bơi vô cực", desc: "Hồ tràn bờ dài 50m trên tầng cao, view toàn cảnh" },
  { icon: "gym", label: "Gym & Yoga", desc: "Phòng tập chuẩn quốc tế, huấn luyện viên riêng" },
  { icon: "spa", label: "Spa & Sauna", desc: "Khu chăm sóc sức khỏe, xông hơi khô và ướt" },
  { icon: "park", label: "Công viên nội khu", desc: "Mảng xanh 2ha với đường dạo bộ ven sông" },
  { icon: "kids", label: "Khu vui chơi trẻ em", desc: "Sân chơi trong nhà và ngoài trời an toàn" },
  { icon: "lounge", label: "Sky Lounge", desc: "Phòng khách trên không phục vụ cư dân tầng 50" },
  { icon: "shop", label: "Trung tâm thương mại", desc: "Khối đế bán lẻ, siêu thị và ẩm thực cao cấp" },
  { icon: "security", label: "An ninh 24/7", desc: "Kiểm soát nhiều lớp, thẻ từ và camera AI" },
];

function buildTimeline(): Milestone[] {
  return [
    { date: "09/2025", title: "Hoàn thành móng & tầng hầm", status: "done", desc: "Thi công xong 3 tầng hầm và đài móng cọc.", image: IMG.towerA },
    { date: "12/2025", title: "Thi công tầng điển hình", status: "done", desc: "Đã cất tầng đến tầng 15 của tháp chính.", image: IMG.towerB },
    { date: "03/2026", title: "Cất nóc tòa đầu tiên", status: "in-progress", desc: "Đang hoàn thiện kết cấu tầng cao, dự kiến cất nóc trong quý.", image: IMG.towerC },
    { date: "06/2026", title: "Hoàn thiện mặt dựng", status: "upcoming", desc: "Lắp kính low-e và hoàn thiện mặt ngoài công trình.", image: IMG.towerD },
    { date: "09/2026", title: "Thi công nội thất & tiện ích", status: "upcoming", desc: "Hoàn thiện căn hộ mẫu và khu tiện ích nội khu.", image: IMG.pool },
    { date: "Q4/2027", title: "Bàn giao nhà", status: "upcoming", desc: "Bàn giao căn hộ hoàn thiện cho cư dân.", image: IMG.heroInterior },
  ];
}

const TOUR_FRAMES = [
  u("1560448204-e02f11c3d0e2", 1200, 800),
  u("1560185007-cde436f6a4d0", 1200, 800),
  u("1560448204-603b3fc33ddc", 1200, 800),
  u("1522708323590-d24dbb6b0267", 1200, 800),
  u("1502672260266-1c1ef2d93688", 1200, 800),
  u("1493809842364-78817add7ffb", 1200, 800),
];

/* --------------------------------------------------------------- detail set */

function makeDetail(
  p: Project,
  over: Partial<ProjectDetail> & { priceFrom: number; towers: string[] },
): ProjectDetail {
  return {
    slug: p.slug,
    name: p.name,
    location: p.location,
    developer: "Masterise Homes",
    handover: "Quý IV/2027",
    landArea: "6,2 ha",
    totalUnits: 1200,
    heroImage: p.image,
    gallery: [IMG.heroInterior, IMG.pool, IMG.interiorA, IMG.interiorC],
    tourFrames: TOUR_FRAMES,
    amenities: AMENITIES,
    timeline: buildTimeline(),
    overview:
      "Dự án căn hộ hàng hiệu (branded residences) do Masterise Homes phát triển, mang chuẩn sống quốc tế vào từng chi tiết. Vị trí đắc địa, tiện ích đẳng cấp và pháp lý minh bạch tạo nên dư địa tăng giá bền vững cho nhà đầu tư.",
    units: buildUnits(p.slug, over.towers, over.priceFrom),
    ...over,
  };
}

const byId = (slug: string): Project | undefined =>
  [...RECOMMENDED, ...CATALOGUE].find((p) => p.slug === slug);

export const PROJECT_DETAILS: Record<string, ProjectDetail> = {
  "lumiere-ocean-crest": makeDetail(RECOMMENDED[0], {
    priceFrom: 9_800_000_000,
    towers: ["Tòa Lumière 1", "Tòa Lumière 2", "Tòa Lumière 3"],
    handover: "Quý IV/2027",
    landArea: "6,2 ha",
    totalUnits: 1428,
    location: "Đại lộ Vòng cung, TP. Thủ Đức, TP.HCM",
    overview:
      "Lumière Ocean Crest là bộ sưu tập căn hộ hàng hiệu ven sông Sài Gòn, kiến tạo phong cách sống giao cảm với thiên nhiên. Thiết kế bởi các đơn vị hàng đầu thế giới, dự án mang đến trải nghiệm sống tinh tế cùng hệ tiện ích chuẩn resort.",
  }),
  "one-central-saigon": makeDetail(RECOMMENDED[1], {
    priceFrom: 28_000_000_000,
    towers: ["Tòa The Peak", "Tòa The Crown"],
    handover: "Quý II/2028",
    landArea: "2,4 ha",
    totalUnits: 720,
    location: "Khu tứ giác Bến Thành, Quận 1, TP.HCM",
    overview:
      "One Central Saigon là biểu tượng sống mới tại trung tâm Quận 1 — nơi hội tụ của mọi giá trị thịnh vượng. Bộ sưu tập căn hộ và penthouse giới hạn dành cho giới tinh hoa, kề cận chợ Bến Thành và tuyến metro số 1.",
  }),
  "masteri-grand-view": makeDetail(RECOMMENDED[2], {
    priceFrom: 5_400_000_000,
    towers: ["Tòa GV1", "Tòa GV2", "Tòa GV3", "Tòa GV4"],
    handover: "Quý I/2027",
    landArea: "10,8 ha",
    totalUnits: 3200,
    location: "Vinhomes Grand Park, TP. Thủ Đức, TP.HCM",
    overview:
      "Masteri Grand View mang chuẩn sống hàng hiệu đến đại đô thị phía Đông, sở hữu tầm nhìn panorama công viên 36ha. Chính sách bàn giao linh hoạt và tiến độ vượt trội là lựa chọn cho cả an cư lẫn đầu tư dòng tiền.",
  }),
};

/** Returns authored detail, or a coherent default adapted from the matching Project. */
export function getProjectDetail(slug: string): ProjectDetail {
  const authored = PROJECT_DETAILS[slug];
  if (authored) return authored;
  const p = byId(slug) ?? RECOMMENDED[0];
  return makeDetail(p, {
    priceFrom: 6_000_000_000,
    towers: ["Tòa A", "Tòa B", "Tòa C"],
  });
}

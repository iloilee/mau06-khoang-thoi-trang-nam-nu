import type { Product } from '../types/store';

const BASE_URL =
  (typeof import.meta !== 'undefined' &&
    (import.meta as { env?: { BASE_URL?: string } }).env?.BASE_URL) ||
  '/';

function assetUrl(relativePath: string): string {
  const normalizedBase = BASE_URL.endsWith('/') ? BASE_URL : `${BASE_URL}/`;
  return `${normalizedBase}${relativePath.replace(/^\/+/, '')}`;
}

export const HERO_CAMPAIGN_IMAGE = assetUrl(
  'src/assets/images/hero_unisex_campaign_1796906978748.jpg'
);

export const PRODUCTS: Product[] = [
  {
    id: 'unisex-wool-blazer',
    sku: 'KH-U01',
    name: 'Áo Blazer Phom Rộng Wool-Blend',
    gender: 'unisex',
    genderLabel: 'Unisex',
    category: 'ao-khoac',
    categoryLabel: 'Áo khoác',
    price: 1850000,
    image: assetUrl('src/assets/images/product_unisex_blazer_1796906985920.jpg'),
    imageAlt: 'Người mẫu mặc áo blazer phom rộng màu than chì chất liệu wool-blend trong studio',
    tag: 'Thiết kế biểu tượng',
    summary: 'Phom vai kiến trúc hai hàng khuy, rũ nhẹ và giữ dáng chuẩn cho cả nam và nữ.',
    description:
      'Được cắt may từ len pha dệt mật độ cao với lớp lót cupro thoáng mát, chiếc blazer hai hàng khuy mang đường vai sắc nét nhưng vẫn giữ sự linh hoạt trong chuyển động hàng ngày.',
    material: '62% Len Merino pha, 35% Polyester tái chế, 3% Elastane (310gsm)',
    fitNote: 'Phom rộng Unisex. Nam chọn đúng size; nữ muốn mặc vừa vai nên chọn lùi 1 size.',
    careNote: 'Giặt khô chuyên dụng hoặc hấp hơi nước ở nhiệt độ thấp.',
    colors: [
      { id: 'charcoal', name: 'Than chì', hex: '#2B2D2F' },
      { id: 'obsidian', name: 'Đen tuyền', hex: '#141413' },
      { id: 'slate-grey', name: 'Xám xi măng', hex: '#6F7170' },
    ],
    sizes: ['S', 'M', 'L', 'XL'],
    inStock: true,
    featuredOrder: 1,
  },
  {
    id: 'mens-twill-overshirt',
    sku: 'KH-M02',
    name: 'Áo Khoác Sơ Mi Twill Nhật',
    gender: 'nam',
    genderLabel: 'Nam',
    category: 'ao-khoac',
    categoryLabel: 'Áo khoác',
    price: 1290000,
    image: assetUrl('src/assets/images/product_mens_overshirt_1796906978110.jpg'),
    imageAlt: 'Người mẫu nam mặc áo khoác sơ mi vải twill Nhật màu be đá phối quần tối màu',
    tag: 'Mới về',
    summary: 'Chất vải cotton twill 340gsm đứng phom, dễ dàng mặc ngoài áo thun hoặc sơ mi.',
    description:
      'Lấy cảm hứng từ trang phục xưởng kiến trúc tối giản, chiếc overshirt sở hữu túi ngực phẳng tinh gọn, khuy sừng mờ cùng đường chỉ may nổi đồng màu chắc chắn.',
    material: '100% Cotton Twill dệt chéo Nhật Bản (340gsm)',
    fitNote: 'Phom hộp thoải mái (Boxy fit), độ dài ngang hông chuẩn tỷ lệ nam giới Việt.',
    careNote: 'Giặt máy nước lạnh chu kỳ nhẹ, phơi bóng râm để giữ bề mặt vải.',
    colors: [
      { id: 'stone-beige', name: 'Be đá', hex: '#C6BEB0' },
      { id: 'deep-olive', name: 'Rêu trầm', hex: '#4B5346' },
      { id: 'charcoal-ink', name: 'Xám đen', hex: '#262726' },
    ],
    sizes: ['S', 'M', 'L', 'XL'],
    inStock: true,
    featuredOrder: 2,
  },
  {
    id: 'womens-cropped-trench',
    sku: 'KH-W03',
    name: 'Áo Khoác Trench Dáng Lửng',
    gender: 'nu',
    genderLabel: 'Nữ',
    category: 'ao-khoac',
    categoryLabel: 'Áo khoác',
    price: 1650000,
    image: assetUrl('src/assets/images/product_womens_trench_1796906979561.jpg'),
    imageAlt: 'Người mẫu nữ mặc áo khoác trench dáng lửng màu xanh xô thơm phối quần ống suông kem',
    tag: 'Phiên bản giới hạn',
    summary: 'Tỷ lệ dáng lửng hiện đại tôn chiều cao, xử lý trượt nước nhẹ cho thời tiết chuyển mùa.',
    description:
      'Tái cấu trúc chiếc áo trench kinh điển thành phom lửng gọn gàng với lá chắn gió sắc sảo, hàng khuy giấu nẹp tối giản và đai cổ tay có thể điều chỉnh linh hoạt.',
    material: '70% Cotton hữu cơ, 30% Nylon mật độ cao trượt nước nhẹ',
    fitNote: 'Phom suông nhẹ ngang eo, dễ phối cùng quần ống rộng cạp cao hoặc chân váy dài.',
    careNote: 'Giặt tay nước lạnh hoặc giặt khô, không sử dụng chất tẩy mạnh.',
    colors: [
      { id: 'sage-olive', name: 'Xanh xô thơm', hex: '#7D8775' },
      { id: 'warm-sand', name: 'Cát sáng', hex: '#D4CCBD' },
    ],
    sizes: ['S', 'M', 'L'],
    inStock: true,
    featuredOrder: 3,
  },
  {
    id: 'mens-ribbed-knit',
    sku: 'KH-M04',
    name: 'Áo Len Dệt Gân Heavyweight',
    gender: 'nam',
    genderLabel: 'Nam',
    category: 'ao-len-so-mi',
    categoryLabel: 'Áo len & Sơ mi',
    price: 980000,
    image: assetUrl('src/assets/images/product_mens_knit_1796906980095.jpg'),
    imageAlt: 'Người mẫu nam mặc áo len dệt gân xanh đá phiến vai rũ phối quần tây xếp ly màu kem',
    summary: 'Sợi cotton chải kỹ dệt gân nổi thoáng khí, mềm mại trên da và không gây bí nóng.',
    description:
      'Áo len cổ tròn dệt gân dọc tạo chiều sâu bề mặt rõ rệt. Phần vai rũ vừa phải kết hợp bo cổ dày dặn giúp áo giữ phom ổn định qua nhiều mùa sử dụng.',
    material: '100% Cotton sợi xoắn đôi dệt gân (5-gauge)',
    fitNote: 'Phom rộng nhẹ (Relaxed fit), phù hợp mặc đơn hoặc khoác ngoài sơ mi.',
    careNote: 'Giặt tay nước mát và phơi phẳng trên mặt lưới để không giãn sợi.',
    colors: [
      { id: 'slate-blue', name: 'Xanh đá phiến', hex: '#4B6275' },
      { id: 'oatmeal', name: 'Yến mạch', hex: '#DCD7CC' },
      { id: 'ink-black', name: 'Đen mực', hex: '#1B1C1E' },
    ],
    sizes: ['S', 'M', 'L', 'XL'],
    inStock: true,
    featuredOrder: 4,
  },
  {
    id: 'womens-linen-pleated-set',
    sku: 'KH-W05',
    name: 'Bộ Sơ Mi Linen & Quần Xếp Ly',
    gender: 'nu',
    genderLabel: 'Nữ',
    category: 'ao-len-so-mi',
    categoryLabel: 'Áo len & Sơ mi',
    price: 1520000,
    image: assetUrl('src/assets/images/product_womens_set_1796906980895.jpg'),
    imageAlt: 'Người mẫu nữ mặc áo sơ mi linen màu yến mạch sơ vin cùng quần tây xếp ly xám than',
    summary: 'Độ rũ tự nhiên của linen pha lụa kết hợp quần tây hai ly cạp cao thanh lịch.',
    description:
      'Set trang phục công sở và dạo phố tinh giản gồm áo sơ mi linen mềm mát đã xử lý chống nhăn nhẹ và quần tây ống suông hai ly trước giúp kéo dài tỷ lệ đôi chân.',
    material: 'Áo: 75% Linen Pháp, 25% Tencel · Quần: 68% Viscose, 32% Wool-blend',
    fitNote: 'Phom thanh thoát tôn dáng, cạp quần vừa ngang rốn với lưng chun ẩn phía sau.',
    careNote: 'Giặt chế độ vải mỏng trong túi giặt, ủi hơi nước khi còn ẩm nhẹ.',
    colors: [
      { id: 'oat-charcoal', name: 'Kem / Than chì', hex: '#DCD5C9' },
      { id: 'chalk-black', name: 'Trắng phấn / Đen', hex: '#ECECE8' },
    ],
    sizes: ['S', 'M', 'L'],
    inStock: true,
    featuredOrder: 5,
  },
  {
    id: 'unisex-studio-denim-set',
    sku: 'KH-U06',
    name: 'Set Phối Raw Denim & Áo Thun Boxy',
    gender: 'unisex',
    genderLabel: 'Unisex',
    category: 'quan-set',
    categoryLabel: 'Quần & Set',
    price: 1490000,
    image: HERO_CAMPAIGN_IMAGE,
    imageAlt: 'Hai người mẫu nam và nữ mặc set phối quần jeans ống rộng selvedge và áo thun boxy unisex',
    imagePosition: 'object-center',
    tag: 'Bộ phối đặc trưng',
    summary: 'Quần jeans raw selvedge ống đứng rộng cùng áo thun cotton 280gsm cân bằng mọi vóc dáng.',
    description:
      'Bộ đôi nền tảng trong tủ đồ unisex của KHOẢNG: quần jeans dệt biên raw indigo 13oz không co rút đi kèm áo thun trắng dáng hộp cổ bo dày, dễ phối cùng mọi mẫu blazer.',
    material: 'Quần: 100% Cotton Raw Selvedge 13oz · Áo: 100% Cotton Heavyweight 280gsm',
    fitNote: 'Phom ống suông unisex dễ xắn gấu. Cạp quần có dây rút ẩn linh hoạt cho nam và nữ.',
    careNote: 'Giặt riêng với nước lạnh trong 3 lần đầu để giữ màu chàm nguyên bản.',
    colors: [
      { id: 'raw-indigo', name: 'Chàm nguyên bản / Trắng', hex: '#1E2D45' },
      { id: 'washed-black', name: 'Đen wash / Xám sáng', hex: '#2D2E30' },
    ],
    sizes: ['S', 'M', 'L', 'XL'],
    inStock: true,
    featuredOrder: 6,
  },
];

export const UNISEX_SIZE_CHART = [
  { size: 'S', chest: '104 – 108', shoulder: '47', length: '68', height: '155 – 166 cm', weight: '45 – 57 kg' },
  { size: 'M', chest: '110 – 114', shoulder: '49', length: '71', height: '165 – 174 cm', weight: '56 – 68 kg' },
  { size: 'L', chest: '116 – 120', shoulder: '51', length: '74', height: '173 – 181 cm', weight: '67 – 79 kg' },
  { size: 'XL', chest: '122 – 126', shoulder: '53', length: '77', height: '180 – 190 cm', weight: '78 – 92 kg' },
] as const;

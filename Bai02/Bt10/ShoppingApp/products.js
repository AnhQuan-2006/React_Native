
const products = [
  {
    id: '1',
    name: 'Phở bò',
    price: 55000,
    image: 'https://bookvietnamholiday.com/assets/img/vietnamese-cuisine/og-default.jpg',
    description: 'Phở bò truyền thống với nước dùng ninh từ xương bò, thơm mùi quế và hồi. Thịt bò mềm ăn cùng bánh phở và rau thơm.',
    ingredients: 'Bánh phở, thịt bò, xương bò, hành lá, hành tây, rau thơm, gừng, quế và hoa hồi.',
    taste: 'Nước dùng đậm đà, thơm nhẹ gia vị, thịt bò mềm và bánh phở dai.'
  },
  {
    id: '2',
    name: 'Bún chả Hà Nội',
    price: 50000,
    image: 'https://cdn.marblism.com/i0OV6RMjU8Y.webp',
    description: 'Bún chả Hà Nội gồm thịt heo nướng thơm, ăn kèm bún tươi, rau sống và bát nước mắm chua ngọt.',
    ingredients: 'Thịt ba chỉ, thịt heo băm, bún tươi, nước mắm, đu đủ xanh, cà rốt và rau sống.',
    taste: 'Thịt nướng thơm mùi than, nước chấm chua ngọt, ăn kèm rau tươi rất hài hòa.'
  },
  {
    id: '3',
    name: 'Cơm tấm sườn',
    price: 45000,
    image: 'https://cook.ai.vn/images/com_tam_sai_gon.png',
    description: 'Cơm tấm sườn là món ăn quen thuộc của Sài Gòn với cơm tấm dẻo thơm, sườn heo nướng và nước mắm pha.',
    ingredients: 'Gạo tấm, sườn heo, trứng ốp la, bì, chả trứng, dưa leo, cà chua và nước mắm.',
    taste: 'Sườn nướng đậm vị, hơi ngọt, cơm thơm và nước mắm chua ngọt.'
  },
  {
    id: '4',
    name: 'Bánh xèo',
    price: 40000,
    image: 'https://www.kartago.sk/getmedia/e1bc4a82-5918-44e3-98c1-0417e1ce0fde/vietnam-kuchyne-palacinky.jpg.aspx?maxsidesize=1200&resizemode=force',
    description: 'Bánh xèo có lớp vỏ vàng giòn, bên trong là nhân tôm, thịt và giá đỗ. Ăn kèm rau sống và nước mắm.',
    ingredients: 'Bột gạo, bột nghệ, nước cốt dừa, tôm, thịt heo, giá đỗ và rau sống.',
    taste: 'Vỏ bánh giòn rụm, nhân tôm thịt béo thơm, kết hợp nước chấm chua ngọt.'
  },
  {
    id: '5',
    name: 'Gỏi cuốn tôm thịt',
    price: 35000,
    image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ_J3WwDs5yo43RuNKNqUo_wJUm0Rpz8TWqfk8Rk_ROLA&s=10',
    description: 'Gỏi cuốn tươi được cuốn bằng bánh tráng mỏng, bên trong có tôm, thịt và rau sống.',
    ingredients: 'Bánh tráng, tôm luộc, thịt heo, bún tươi, xà lách, hẹ và rau thơm.',
    taste: 'Thanh mát, ít dầu mỡ, vị ngọt tự nhiên của tôm thịt, ăn cùng nước chấm đậu phộng.'
  },
  {
    id: '6',
    name: 'Mì Quảng',
    price: 50000,
    image: 'https://www.pantrycrate.com/cdn/shop/files/OldmanQueHuong_MiQuangTumericNoodle341_Recipe_20260105.jpg?v=1774043656&width=2816',
    description: 'Mì Quảng nổi bật với sợi mì vàng, nước dùng ít nhưng đậm vị, ăn cùng tôm, thịt, rau sống và bánh tráng.',
    ingredients: 'Mì Quảng, tôm, thịt heo, trứng cút, đậu phộng rang, rau sống và bánh tráng mè.',
    taste: 'Nước dùng đậm đà, sợi mì dai mềm, thơm mùi nghệ và đậu phộng rang.'
  },
  {
    id: '7',
    name: 'Lẩu Thái',
    price: 150000,
    image: 'https://cdn-merchant.vinid.net/images/gallery/vinshop-seo/1758730059_nau-lau-thai-bang-goi-gia-vi-3.jpg',
    description: 'Lẩu Thái có nước dùng chua cay đặc trưng, ăn kèm hải sản, thịt, nấm và nhiều loại rau.',
    ingredients: 'Tôm, mực, nghêu, thịt bò, nấm, cà chua, sả, lá chanh, ớt và rau ăn lẩu.',
    taste: 'Chua cay, thơm mùi sả và lá chanh, nước lẩu đậm vị hải sản.'
  },
  {
    id: '8',
    name: 'Chè khúc bạch',
    price: 30000,
    image: 'https://i.vietgiaitri.com/2021/10/30/cach-lam-che-khuc-bach-khong-dung-whipping-cream-deo-mem-cuc-hap-dan-421-6127159.jpg',
    description: 'Chè khúc bạch là món tráng miệng mát lạnh với những viên thạch mềm, vải ngọt và hạnh nhân rang.',
    ingredients: 'Sữa tươi, kem sữa, gelatin, vải, hạnh nhân lát và đường phèn.',
    taste: 'Ngọt thanh, béo nhẹ, thạch mềm mịn và có vị thơm bùi của hạnh nhân.'
  }
];

export default products;

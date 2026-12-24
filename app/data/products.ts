
export interface Product {
  id: string;
  name: string;
  price: number;
  unit: string;
  description: string;
  emoji: string;
}

export const PRODUCTS: Product[] = [
  {
    id: 'butter-cake',
    name: 'เค้กเนยสดพรีเมียม',
    price: 250,
    unit: 'กล่อง',
    description: 'หอมเนยแท้ เนื้อนุ่มละมุน เหมาะเป็นของขวัญปีใหม่',
    emoji: '🍰',
  },
  {
    id: 'butter-cookies',
    name: 'คุกกี้เนยสดแฟนซี',
    price: 120,
    unit: 'กระปุก',
    description: 'กรอบหอมหวานกำลังดี แพ็กเกจกล่องเหล็กปีใหม่',
    emoji: '🍪',
  },
  {
    id: 'fruit-cake',
    name: 'ฟรุตเค้กผลไม้รวม',
    price: 350,
    unit: 'กล่อง',
    description: 'อัดแน่นด้วยผลไม้อบแห้งและถั่ว เก็บได้นาน',
    emoji: '🥧',
  },
  {
    id: 'chiffon-box',
    name: 'เซ็ตชิฟฟ่อนปีใหม่ (4 ชิ้น)',
    price: 180,
    unit: 'กล่อง',
    description: 'คละรสวานิลลา ใบเตย ช็อกโกแลต และส้ม',
    emoji: '🧁',
  },
];

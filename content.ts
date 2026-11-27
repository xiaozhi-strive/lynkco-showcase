import img900 from './900-thumb.webp';
import scene900 from './900-hero.webp';
import img08 from './08-thumb.webp';
import scene08 from './08-hero.webp';
import img07 from './07-thumb.webp';
import scene07 from './07-hero.webp';
import img03 from './new03-thumb.webp';
import scene03 from './new03-hero.webp';
import img10 from './10ev-thumb.webp';
import scene10 from './10ev-hero.webp';
import img20 from './20-thumb.webp';
import scene20 from './20-hero.webp';

export type Power = '电混' | '纯电' | '燃油';
export type Model = {
  id: string; number: string; suffix: string; name: string; category: 'SUV' | '轿车';
  power: Power; seats: number; headline: string; tagline: string; description: string;
  image: string; scene: string; official: string; features: string[]; sceneLabel: string;
};
export const site = {
  name: '领克车型展厅', brand: 'LYNK & CO', headline: '不止于车，自有不同。',
  intro: '城市的日常，周末的远方。\n找到与你同频的那一台领克。',
  sourceDate: '2026-11-27', official: 'https://www.lynkco.com.cn/',
  credit: 'https://vibefather.ai/templates/used-car-dealership-website',
};
export const models: Model[] = [
  { id: '900', number: '900', suffix: '', name: '领克 900', category: 'SUV', power: '电混', seats: 6,
    headline: '把远方，装进日常。', tagline: '智享百变 · 旗舰大六座 SUV',
    description: '为一起出发的人，留出更多空间。领克 900 以旗舰大六座布局与百变座舱，让城市通勤、全家旅行，都拥有从容的尺度。',
    image: img900, scene: scene900, official: 'https://www.lynkco.com.cn/cars/900', features: ['旗舰六座布局', 'SPA Evo 架构', '百变空间体验'], sceneLabel: '全家出行' },
  { id: '08', number: '08', suffix: 'EM-P', name: '领克 08 EM-P', category: 'SUV', power: '电混', seats: 5,
    headline: '好日子，多一种打开方式。', tagline: '家庭豪华智混 SUV',
    description: '把舒适留给家人，把驾驶的乐趣留给自己。08 EM-P 将鲜明的都市设计与家庭出行需求放在一起，陪你走进生活的每一面。',
    image: img08, scene: scene08, official: 'https://www.lynkco.com.cn/cars/08', features: ['EM-P 智能电混', '五座 SUV 空间', '都市对立美学'], sceneLabel: '舒适生活' },
  { id: '07', number: '07', suffix: 'EM-P', name: '领克 07 EM-P', category: '轿车', power: '电混', seats: 5,
    headline: '与城市，保持同频。', tagline: '都市科技智混轿车',
    description: '从清晨的第一段路，到夜幕下的最后一个转角。07 EM-P 用智混动力与舒展的轿车姿态，让每一次日常出发都值得期待。',
    image: img07, scene: scene07, official: 'https://www.lynkco.com.cn/cars/07', features: ['EM-P 智能电混', '都市轿车姿态', '五座舒适座舱'], sceneLabel: '都市通勤' },
  { id: '03', number: '03', suffix: '', name: '领克 03', category: '轿车', power: '燃油', seats: 5,
    headline: '热爱，自有回响。', tagline: '生而宽体 · 尽管张扬',
    description: '不必把热爱藏起来。鲜明的宽体姿态与运动性格，让领克 03 在每一次出发时，都保留你对驾驶最直接的向往。',
    image: img03, scene: scene03, official: 'https://www.lynkco.com.cn/cars/new03', features: ['宽体运动姿态', '燃油驾驶体验', '五座轿车布局'], sceneLabel: '驾驶热爱' },
  { id: '10', number: '10', suffix: 'EV', name: '领克 10', category: '轿车', power: '纯电', seats: 5,
    headline: '下一程，来点电。', tagline: '中大型运动纯电轿车',
    description: '以纯电的方式，重新感受路上的自由。领克 10 将舒展的车身比例与运动姿态融于一体，为生活打开新的视野。',
    image: img10, scene: scene10, official: 'https://www.lynkco.com.cn/cars/10ev', features: ['纯电驱动', '中大型轿车', '运动设计语言'], sceneLabel: '纯电探索' },
  { id: '20', number: '20', suffix: 'EV', name: '领克 20', category: 'SUV', power: '纯电', seats: 5,
    headline: '生活半径，由你定义。', tagline: '都市精领首选',
    description: '在忙碌与松弛之间，找到自己的节奏。领克 20 以纯电 SUV 的灵动姿态，让城市生活与周末探索轻松衔接。',
    image: img20, scene: scene20, official: 'https://www.lynkco.com.cn/cars/20', features: ['纯电 SUV', '五座灵动空间', '都市生活搭档'], sceneLabel: '轻松出游' },
];
export const heroIds = ['900', '03', '10'];
export const powerNotes = [
  { name: '电混', en: 'EM-P HYBRID', title: '日常与远方，都从容。', body: '结合燃油与电驱的出行方式，适合日常通勤，也适合把周末留给更远的地方。', model: '08' },
  { name: '纯电', en: 'ALL ELECTRIC', title: '打开纯电生活。', body: '感受电驱的平顺与直接，让城市道路成为探索新生活方式的起点。', model: '10' },
  { name: '燃油', en: 'DRIVING SPIRIT', title: '把驾驶，留给热爱。', body: '在每一次转弯与加速中，找回人与车之间直接而鲜明的交流。', model: '03' },
];

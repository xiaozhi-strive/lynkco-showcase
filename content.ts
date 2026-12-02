import image0 from './07gt-thumb.webp';
import scene0 from './07gt-hero.webp';
import image1 from './900l-thumb.webp';
import scene1 from './900l-hero.webp';
import image2 from './10-thumb.webp';
import scene2 from './10-hero.webp';
import image3 from './900dwz-thumb.webp';
import scene3 from './900dwz-hero.webp';
import image4 from './900-thumb.webp';
import scene4 from './900-hero.webp';
import image5 from './07-thumb.webp';
import scene5 from './07-hero.webp';
import image6 from './08-thumb.webp';
import scene6 from './08-hero.webp';
import image7 from './2509emp-thumb.webp';
import scene7 from './2509emp-hero.webp';
import image8 from './20-thumb.webp';
import scene8 from './20-hero.webp';
import image9 from './10ev-thumb.webp';
import scene9 from './10ev-hero.webp';
import image10 from './10jia-thumb.webp';
import scene10 from './10jia-hero.webp';
import image11 from './01-thumb.webp';
import scene11 from './01-hero.webp';
import image12 from './02hatchback-thumb.webp';
import scene12 from './02hatchback-hero.webp';
import image13 from './new03-thumb.webp';
import scene13 from './new03-hero.webp';
import image14 from './new03jia-thumb.webp';
import scene14 from './new03jia-hero.webp';
import image15 from './05jia-thumb.webp';
import scene15 from './05jia-hero.webp';
import image16 from './06remix-thumb.webp';
import scene16 from './06remix-hero.webp';
import image17 from './09mhevs-thumb.webp';
import scene17 from './09mhevs-hero.webp';
import image18 from './09mhev-thumb.webp';
import scene18 from './09mhev-hero.webp';

export type Power = '电混' | '纯电' | '燃油';
export type Model = {
  id: string; number: string; suffix: string; name: string; category: 'SUV' | '轿车' | '旅行车' | '两厢车';
  power: Power; seats: number | number[]; headline: string; tagline: string; description: string;
  image: string; scene: string; official: string; features: string[]; sceneLabel: string;
};
export const site = {
  "name": "领克车型展厅",
  "brand": "LYNK & CO",
  "headline": "不止于车，自有不同。",
  "intro": "城市的日常，周末的远方。\n找到与你同频的那一台领克。",
  "sourceDate": "2026-11-27",
  "official": "https://www.lynkco.com.cn/",
  "credit": "https://vibefather.ai/templates/used-car-dealership-website"
};
export const models: Model[] = [
{
  "id": "07gt",
  "number": "07",
  "suffix": "GT",
  "name": "领克 07 GT",
  "category": "旅行车",
  "power": "电混",
  "seats": 5,
  "headline": "把生活，开向旷野。",
  "tagline": "科技智混运动旅行车",
  "description": "把运动姿态与旅行空间放在一起。07 GT 以 EM-P 智能电混、舒展的旅行车比例与灵活装载空间，让城市日常和山野远行都成为自己的主场。",
  "features": [
    "EM-P 智能电混",
    "运动旅行车姿态",
    "灵活拓展装载空间"
  ],
  "sceneLabel": "自由远行",
  "image": image0,
  "scene": scene0,
  "official": "https://www.lynkco.com.cn/cars/07gt"
},
{
  "id": "900l",
  "number": "900",
  "suffix": "L",
  "name": "领克 900L",
  "category": "SUV",
  "power": "电混",
  "seats": 7,
  "headline": "与重要的人，共赴宽境。",
  "tagline": "900V 超级电混旗舰大七座 SUV",
  "description": "以旗舰尺度，让同行的每一个人都舒展。900L 采用 2-2-3 大七座布局，结合 SPA Evo 架构与 900V 超级电混，为大家庭的每一程留足空间。",
  "features": [
    "2-2-3 大七座",
    "900V 超级电混",
    "SPA Evo 架构"
  ],
  "sceneLabel": "七座旗舰",
  "image": image1,
  "scene": scene1,
  "official": "https://www.lynkco.com.cn/cars/900l"
},
{
  "id": "10emp",
  "number": "10",
  "suffix": "EM-P",
  "name": "领克 10 EM-P",
  "category": "轿车",
  "power": "电混",
  "seats": 5,
  "headline": "从容，是另一种力量。",
  "tagline": "智能电混四驱轿车",
  "description": "让舒展的轿车姿态，遇见电混四驱的从容。10 EM-P 将都市对立美学与智能电混结合，兼顾日常通勤和远途出行的节奏。",
  "features": [
    "EM-P 智能电混",
    "电混四驱",
    "中大型轿车空间"
  ],
  "sceneLabel": "智混四驱",
  "image": image2,
  "scene": scene2,
  "official": "https://www.lynkco.com.cn/cars/10"
},
{
  "id": "900dwz",
  "number": "900",
  "suffix": "旗舰五座",
  "name": "领克 900 旗舰大五座",
  "category": "SUV",
  "power": "电混",
  "seats": 5,
  "headline": "空间宽一点，生活大一点。",
  "tagline": "全尺寸旗舰大五座 SUV",
  "description": "为喜欢舒展生活的人，打开更宽阔的空间。900 旗舰大五座以独立的五座布局与 EM-P 智能电混，承载全家出游、露营装载和自在日常。",
  "features": [
    "旗舰大五座布局",
    "EM-P 智能电混",
    "SPA Evo 架构"
  ],
  "sceneLabel": "宽境五座",
  "image": image3,
  "scene": scene3,
  "official": "https://www.lynkco.com.cn/cars/900dwz"
},
{
  "id": "900",
  "number": "900",
  "suffix": "旗舰六座",
  "name": "领克 900 旗舰大六座",
  "category": "SUV",
  "power": "电混",
  "seats": 6,
  "headline": "把远方，装进日常。",
  "tagline": "智享百变 · 旗舰大六座 SUV",
  "description": "为一起出发的人，留出更多空间。领克 900 以旗舰大六座布局与百变座舱，让城市通勤、全家旅行，都拥有从容的尺度。",
  "image": image4,
  "scene": scene4,
  "official": "https://www.lynkco.com.cn/cars/900",
  "features": [
    "旗舰六座布局",
    "SPA Evo 架构",
    "百变空间体验"
  ],
  "sceneLabel": "全家出行"
},
{
  "id": "07",
  "number": "07",
  "suffix": "EM-P",
  "name": "领克 07 EM-P",
  "category": "轿车",
  "power": "电混",
  "seats": 5,
  "headline": "与城市，保持同频。",
  "tagline": "都市科技智混轿车",
  "description": "从清晨的第一段路，到夜幕下的最后一个转角。07 EM-P 用智混动力与舒展的轿车姿态，让每一次日常出发都值得期待。",
  "image": image5,
  "scene": scene5,
  "official": "https://www.lynkco.com.cn/cars/07",
  "features": [
    "EM-P 智能电混",
    "都市轿车姿态",
    "五座舒适座舱"
  ],
  "sceneLabel": "都市通勤"
},
{
  "id": "08",
  "number": "08",
  "suffix": "EM-P",
  "name": "领克 08 EM-P",
  "category": "SUV",
  "power": "电混",
  "seats": 5,
  "headline": "好日子，多一种打开方式。",
  "tagline": "家庭豪华智混 SUV",
  "description": "把舒适留给家人，把驾驶的乐趣留给自己。08 EM-P 将鲜明的都市设计与家庭出行需求放在一起，陪你走进生活的每一面。",
  "image": image6,
  "scene": scene6,
  "official": "https://www.lynkco.com.cn/cars/08",
  "features": [
    "EM-P 智能电混",
    "五座 SUV 空间",
    "都市对立美学"
  ],
  "sceneLabel": "舒适生活"
},
{
  "id": "09emp",
  "number": "09",
  "suffix": "EM-P MAX",
  "name": "领克 09 EM-P 四驱 MAX",
  "category": "SUV",
  "power": "电混",
  "seats": 5,
  "headline": "向远方，尽兴出发。",
  "tagline": "四驱长续航大五座",
  "description": "以 SPA 架构为基础，09 EM-P 四驱 MAX 将大五座空间与超级增程电动方案结合。日常平顺，远行从容，让同行的人都拥有自在的位置。",
  "features": [
    "大五座布局",
    "EM-P 超级增程电动方案",
    "FYRA-E 智能电动四驱"
  ],
  "sceneLabel": "长途同游",
  "image": image7,
  "scene": scene7,
  "official": "https://www.lynkco.com.cn/cars/2509emp"
},
{
  "id": "20",
  "number": "20",
  "suffix": "EV",
  "name": "领克 20",
  "category": "SUV",
  "power": "纯电",
  "seats": 5,
  "headline": "生活半径，由你定义。",
  "tagline": "都市精领首选",
  "description": "在忙碌与松弛之间，找到自己的节奏。领克 20 以纯电 SUV 的灵动姿态，让城市生活与周末探索轻松衔接。",
  "image": image8,
  "scene": scene8,
  "official": "https://www.lynkco.com.cn/cars/20",
  "features": [
    "纯电 SUV",
    "五座灵动空间",
    "都市生活搭档"
  ],
  "sceneLabel": "轻松出游"
},
{
  "id": "10",
  "number": "10",
  "suffix": "EV",
  "name": "领克 10 EV",
  "category": "轿车",
  "power": "纯电",
  "seats": 5,
  "headline": "下一程，来点电。",
  "tagline": "中大型运动纯电轿车",
  "description": "以纯电的方式，重新感受路上的自由。领克 10 将舒展的车身比例与运动姿态融于一体，为生活打开新的视野。",
  "image": image9,
  "scene": scene9,
  "official": "https://www.lynkco.com.cn/cars/10ev",
  "features": [
    "纯电驱动",
    "中大型轿车",
    "运动设计语言"
  ],
  "sceneLabel": "纯电探索"
},
{
  "id": "10plus",
  "number": "10",
  "suffix": "+",
  "name": "领克 10+",
  "category": "轿车",
  "power": "纯电",
  "seats": 5,
  "headline": "热爱，向前再加一步。",
  "tagline": "中大型运动纯电轿车",
  "description": "鲜明的性能标识，表达对驾驶的热爱。10+ 以纯电驱动与运动化设计，延续领克的驾驶性格，让每一段路都更有参与感。",
  "features": [
    "纯电驱动",
    "运动性能设计",
    "中大型轿车"
  ],
  "sceneLabel": "纯电性能",
  "image": image10,
  "scene": scene10,
  "official": "https://www.lynkco.com.cn/cars/10jia"
},
{
  "id": "01",
  "number": "01",
  "suffix": "",
  "name": "领克 01",
  "category": "SUV",
  "power": "燃油",
  "seats": 5,
  "headline": "世界很大，一起去看看。",
  "tagline": "全球出行好搭子",
  "description": "熟悉的城市，未知的远方。领克 01 以鲜明的 SUV 姿态与燃油驾驶体验，为日常生活与周末探索提供可靠的陪伴。",
  "features": [
    "2.0TD 发动机",
    "8AT 变速器",
    "五座 SUV"
  ],
  "sceneLabel": "城市伙伴",
  "image": image11,
  "scene": scene11,
  "official": "https://www.lynkco.com.cn/cars/01"
},
{
  "id": "02hatchback",
  "number": "02",
  "suffix": "Hatchback",
  "name": "领克 02 Hatchback",
  "category": "两厢车",
  "power": "燃油",
  "seats": 5,
  "headline": "好玩，是一种生活态度。",
  "tagline": "新生代真钢炮 · 天生好玩",
  "description": "紧凑的两厢比例，鲜明的运动个性。02 Hatchback 把驾驶乐趣带进日常，用灵动姿态回应每一次对出发的期待。",
  "features": [
    "两厢钢炮造型",
    "燃油驾驶体验",
    "运动设计语言"
  ],
  "sceneLabel": "钢炮乐趣",
  "image": image12,
  "scene": scene12,
  "official": "https://www.lynkco.com.cn/cars/02hatchback"
},
{
  "id": "03",
  "number": "03",
  "suffix": "",
  "name": "领克 03",
  "category": "轿车",
  "power": "燃油",
  "seats": 5,
  "headline": "热爱，自有回响。",
  "tagline": "生而宽体 · 尽管张扬",
  "description": "不必把热爱藏起来。鲜明的宽体姿态与运动性格，让领克 03 在每一次出发时，都保留你对驾驶最直接的向往。",
  "image": image13,
  "scene": scene13,
  "official": "https://www.lynkco.com.cn/cars/new03",
  "features": [
    "宽体运动姿态",
    "燃油驾驶体验",
    "五座轿车布局"
  ],
  "sceneLabel": "驾驶热爱"
},
{
  "id": "03plus",
  "number": "03",
  "suffix": "+",
  "name": "领克 03+",
  "category": "轿车",
  "power": "燃油",
  "seats": [2, 5],
  "headline": "以性能，为热爱加冕。",
  "tagline": "以性能，为热爱 + 冕",
  "description": "让热爱有更鲜明的表达。03+ 将性能个性融进运动轿车的姿态，把对驾控的专注，延续到每一次出发。",
  "features": [
    "性能运动轿车",
    "燃油动力",
    "鲜明运动外观"
  ],
  "sceneLabel": "性能进阶",
  "image": image14,
  "scene": scene14,
  "official": "https://www.lynkco.com.cn/cars/new03jia"
},
{
  "id": "05plus",
  "number": "05",
  "suffix": "+",
  "name": "领克 05+",
  "category": "SUV",
  "power": "燃油",
  "seats": 5,
  "headline": "有锋芒，也有自己的方向。",
  "tagline": "极智轿跑 SUV",
  "description": "将轿跑的流畅线条与 SUV 的出行视野融于一体。05+ 以独特的性能设计和鲜明轮廓，让喜欢的生活拥有更多可能。",
  "features": [
    "轿跑 SUV 姿态",
    "燃油动力",
    "性能设计语言"
  ],
  "sceneLabel": "轿跑个性",
  "image": image15,
  "scene": scene15,
  "official": "https://www.lynkco.com.cn/cars/05jia"
},
{
  "id": "06",
  "number": "06",
  "suffix": "Relive",
  "name": "领克 06 Relive",
  "category": "SUV",
  "power": "燃油",
  "seats": 5,
  "headline": "把精致，放进每一天。",
  "tagline": "年轻人的第一台精致 SUV",
  "description": "从城市街角到周末的短途旅行，06 Relive 以精致设计与灵动的 SUV 车身，陪伴你找到自己的生活节奏。",
  "features": [
    "精致都市 SUV",
    "五座空间",
    "燃油驾驶体验"
  ],
  "sceneLabel": "精致日常",
  "image": image16,
  "scene": scene16,
  "official": "https://www.lynkco.com.cn/cars/06remix"
},
{
  "id": "09mhevs",
  "number": "09",
  "suffix": "四驱探索版",
  "name": "领克 09 四驱探索版",
  "category": "SUV",
  "power": "燃油",
  "seats": 5,
  "headline": "向山野，探索新的日常。",
  "tagline": "运动豪华大五座 SUV",
  "description": "在豪华底蕴与户外向往之间，找到新的平衡。09 四驱探索版以 SPA 架构和大五座布局，为日常出行与周末远游提供从容空间。",
  "features": [
    "大五座布局",
    "SPA 架构",
    "四驱出行"
  ],
  "sceneLabel": "山野探索",
  "image": image17,
  "scene": scene17,
  "official": "https://www.lynkco.com.cn/cars/09mhevs"
},
{
  "id": "09mhev",
  "number": "09",
  "suffix": "四驱全球版",
  "name": "领克 09 MHEV 四驱全球版",
  "category": "SUV",
  "power": "燃油",
  "seats": 7,
  "headline": "更多同行，也更多从容。",
  "tagline": "大七座 SUV 旗舰之选",
  "description": "全家出发，每个人都值得拥有自在的位置。09 MHEV 四驱全球版采用 5+2 灵动七座空间，在载人和装载之间按需切换。",
  "features": [
    "5+2 灵动七座",
    "SPA 架构",
    "四驱出行"
  ],
  "sceneLabel": "七座同享",
  "image": image18,
  "scene": scene18,
  "official": "https://www.lynkco.com.cn/cars/09mhev"
}
];
export const heroIds = ['07gt', '900l', '10emp', '03plus'];
export const powerNotes = [
  {
    "name": "电混",
    "en": "EM-P HYBRID",
    "title": "日常与远方，都从容。",
    "body": "结合燃油与电驱的出行方式，适合日常通勤，也适合把周末留给更远的地方。",
    "model": "08"
  },
  {
    "name": "纯电",
    "en": "ALL ELECTRIC",
    "title": "打开纯电生活。",
    "body": "感受电驱的平顺与直接，让城市道路成为探索新生活方式的起点。",
    "model": "10"
  },
  {
    "name": "燃油",
    "en": "DRIVING SPIRIT",
    "title": "把驾驶，留给热爱。",
    "body": "在每一次转弯与加速中，找回人与车之间直接而鲜明的交流。",
    "model": "03"
  }
];

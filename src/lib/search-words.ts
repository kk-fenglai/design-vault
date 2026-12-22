// 搜索用的近义词表:店主的说法 → 模板里实际会写的词。纯数据,匹配规则在 search.ts。
import type { INDUSTRIES } from "./types.ts";

export type Industry = (typeof INDUSTRIES)[number];

export type Concept = {
  /** 同一个意思的说法(中英);查询里出现任何一个就算这个行业 */
  words: string[];
  /** 相近但不等同的词,越靠前越接近 */
  near: string[];
  /** 对应的行业分类:没结果时推荐它们;行业整站靠近义词命中时也必须在这些分类里 */
  categories: Industry[];
};

/** 按顺序取第一个匹配的,所以具体行业在前,「小店」这种泛称放最后。不收单个汉字:「酒」会误中「酒店」 */
export const CONCEPTS: Concept[] = [
  {
    words: ["奶茶", "茶饮", "茶馆", "茶叶", "tea", "boba"],
    near: ["咖啡", "cafe", "饮品", "beverage", "餐饮"],
    categories: ["餐饮"],
  },
  { words: ["咖啡", "coffee", "cafe", "espresso"], near: ["饮品", "beverage", "餐饮"], categories: ["餐饮"] },
  {
    words: ["蛋糕", "面包", "烘焙", "甜品", "甜点", "糕点", "cake", "bakery", "dessert", "pastry"],
    near: ["餐饮"],
    categories: ["餐饮"],
  },
  {
    words: ["酒吧", "酒馆", "葡萄酒", "红酒", "啤酒", "精酿", "wine", "beer", "brewery", "cocktail"],
    near: ["餐饮"],
    categories: ["餐饮", "电商"],
  },
  {
    words: ["餐厅", "饭店", "餐馆", "小吃", "火锅", "烧烤", "快餐", "外卖", "美食", "restaurant", "bistro", "food"],
    near: ["餐饮"],
    categories: ["餐饮"],
  },
  {
    words: ["超市", "便利店", "杂货", "生鲜", "水果店", "果蔬", "supermarket", "grocery"],
    near: ["农产品", "食品", "零售"],
    categories: ["电商", "餐饮"],
  },
  {
    words: ["理发", "美发", "发廊", "发型", "剪发", "hair", "hairdresser", "salon", "barber", "barbershop"],
    near: ["美容", "beauty", "spa"],
    categories: ["医疗健康"],
  },
  {
    words: ["美容", "美甲", "美睫", "护肤", "化妆", "按摩", "beauty", "spa", "nail", "skincare", "makeup", "massage"],
    near: [],
    categories: ["医疗健康"],
  },
  {
    words: ["服装", "时装", "服饰", "衣服", "女装", "男装", "童装", "鞋店", "fashion", "apparel", "clothing", "clothes", "boutique"],
    near: ["外套", "outerwear", "球鞋", "sneaker"],
    categories: ["电商"],
  },
  { words: ["珠宝", "首饰", "饰品", "jewelry", "jewellery"], near: [], categories: ["电商"] },
  { words: ["香水", "香氛", "蜡烛", "perfume", "fragrance", "candle"], near: [], categories: ["电商"] },
  { words: ["花店", "鲜花", "花艺", "花束", "florist", "flower", "bouquet"], near: [], categories: ["电商"] },
  { words: ["宠物", "猫咪", "狗狗", "pet", "dog", "cat"], near: [], categories: ["电商"] },
  {
    words: ["酒店", "民宿", "客栈", "旅馆", "旅游", "旅行", "hotel", "hostel", "homestay", "resort", "travel", "tourism"],
    near: ["度假", "retreat"],
    categories: ["旅行"],
  },
  { words: ["健身", "瑜伽", "舞蹈", "gym", "fitness", "yoga", "pilates"], near: [], categories: ["医疗健康"] },
  {
    words: ["诊所", "牙科", "口腔", "医院", "中医", "药店", "clinic", "dentist", "dental", "doctor", "pharmacy"],
    near: ["医疗", "medical"],
    categories: ["医疗健康"],
  },
  {
    words: ["培训", "补习", "辅导", "幼儿园", "学校", "课程", "kindergarten", "school", "tutor", "course"],
    near: ["教育"],
    categories: ["教育"],
  },
  {
    words: ["房产", "装修", "家装", "室内设计", "家具", "interior", "furniture", "renovation", "realtor"],
    near: ["房地产"],
    categories: ["房地产"],
  },
  { words: ["摄影", "照相馆", "写真", "婚纱", "photographer", "photography", "wedding"], near: [], categories: ["作品集"] },
  { words: ["电商", "网店", "电子商务", "e-commerce", "ecommerce"], near: [], categories: ["电商"] },
  {
    words: ["小店", "店铺", "商店", "门店", "开店", "零售", "shop", "store", "retail"],
    near: ["网店", "电商"],
    categories: ["电商", "餐饮"],
  },
];

/** 和别的词一起搜时不参与匹配:「coffee shop」按 coffee 搜 */
export const FILLER_WORDS = ["小店", "店铺", "shop", "store", "网站", "官网", "网页", "模板", "website", "site", "template", "templates"];

/** 查询对不上任何行业时推荐的分类 */
export const DEFAULT_CATEGORIES: Industry[] = ["电商", "餐饮", "教育", "作品集"];

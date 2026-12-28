// Tansy Row: a one-page site for a local hair and beauty salon. Needs React 18+ and lucide-react.
// Everything you will want to change is in CONTENT: name, phone, colors, photos, services, stylists, prices and hours,
// with English (en) and Chinese (zh) side by side. The reviews, names, photos, prices and address are samples: use your own.
// The form checks its fields but sends nothing. Connect it to your inbox in BookingForm before you go live.

import { createContext, useContext, useEffect, useRef, useState } from "react";
import type { CSSProperties, FormEvent, ReactNode } from "react";
import { ArrowRight, CircleCheck, Clock, MapPin, Menu, Phone, Plus, Star, X } from "lucide-react";

const CONTENT = {
  brand: "Tansy Row",
  phone: "(503) 555-0168",
  phoneLink: "tel:+15035550168",
  mapLink: "https://www.google.com/maps/search/?api=1&query=hair+salon",
  colors: { ink: "#0a0a0a", cream: "#faf7f2", sand: "#f2ede3", accent: "#8f452b", accentLight: "#dfa184" },
  photos: {
    hero: "https://images.pexels.com/photos/7755534/pexels-photo-7755534.jpeg?auto=compress&cs=tinysrgb&w=1400&h=1260&fit=crop&crop=right",
    heroPhone: "https://images.pexels.com/photos/7755534/pexels-photo-7755534.jpeg?auto=compress&cs=tinysrgb&w=900&h=810&fit=crop&crop=right",
    service1: "https://images.pexels.com/photos/7755222/pexels-photo-7755222.jpeg?auto=compress&cs=tinysrgb&w=640&h=720&fit=crop",
    service2: "https://images.pexels.com/photos/2799605/pexels-photo-2799605.jpeg?auto=compress&cs=tinysrgb&w=640&h=720&fit=crop",
    service3: "https://images.pexels.com/photos/7755542/pexels-photo-7755542.jpeg?auto=compress&cs=tinysrgb&w=640&h=720&fit=crop",
    service4: "https://images.pexels.com/photos/7755520/pexels-photo-7755520.jpeg?auto=compress&cs=tinysrgb&w=640&h=720&fit=crop",
    team1: "https://images.pexels.com/photos/3993464/pexels-photo-3993464.jpeg?auto=compress&cs=tinysrgb&w=480&h=480&fit=crop",
    team2: "https://images.pexels.com/photos/20302331/pexels-photo-20302331.jpeg?auto=compress&cs=tinysrgb&w=480&h=480&fit=crop&crop=top",
    team3: "https://images.pexels.com/photos/7755526/pexels-photo-7755526.jpeg?auto=compress&cs=tinysrgb&w=480&h=480&fit=crop",
    team4: "https://images.pexels.com/photos/8468140/pexels-photo-8468140.jpeg?auto=compress&cs=tinysrgb&w=480&h=480&fit=crop&crop=top",
    salon: "https://images.pexels.com/photos/7750098/pexels-photo-7750098.jpeg?auto=compress&cs=tinysrgb&w=1800",
    work1: "https://images.pexels.com/photos/5301009/pexels-photo-5301009.jpeg?auto=compress&cs=tinysrgb&w=640&h=1240&fit=crop",
    work2: "https://images.pexels.com/photos/13543276/pexels-photo-13543276.jpeg?auto=compress&cs=tinysrgb&w=640&h=640&fit=crop&crop=top",
    work3: "https://images.pexels.com/photos/7440129/pexels-photo-7440129.jpeg?auto=compress&cs=tinysrgb&w=640&h=560&fit=crop&crop=left",
    work4: "https://images.pexels.com/photos/3993465/pexels-photo-3993465.jpeg?auto=compress&cs=tinysrgb&w=640&h=1240&fit=crop",
    work5: "https://images.pexels.com/photos/3356151/pexels-photo-3356151.jpeg?auto=compress&cs=tinysrgb&w=640&h=560&fit=crop",
    work6: "https://images.pexels.com/photos/20765765/pexels-photo-20765765.jpeg?auto=compress&cs=tinysrgb&w=640&h=640&fit=crop",
    consult: "https://images.pexels.com/photos/3992863/pexels-photo-3992863.jpeg?auto=compress&cs=tinysrgb&w=1600",
  },
  pageTitle: { en: "{brand} | Hair and beauty salon in Larkhaven", zh: "{brand}｜拉克黑文的美发美容店" },
  defaultLang: "en",
  nav: {
    label: { en: "Main", zh: "主导航" },
    kind: { en: "Hair and beauty", zh: "美发与美容" },
    menu: { en: "Menu", zh: "菜单" },
    language: { en: "Language", zh: "语言" },
    services: { en: "Services", zh: "服务项目" },
    team: { en: "Our stylists", zh: "发型师" },
    prices: { en: "Prices", zh: "价格" },
    work: { en: "Recent work", zh: "近期作品" },
    reviews: { en: "Reviews", zh: "顾客评价" },
    questions: { en: "Questions", zh: "常见问题" },
    visit: { en: "Address and hours", zh: "地址与营业时间" },
    book: { en: "Book", zh: "预约" },
    bookLong: { en: "Book an appointment", zh: "预约时间" },
    call: { en: "Call", zh: "致电" },
  },
  hero: {
    title: { en: "Your hair and beauty salon in Larkhaven", zh: "拉克黑文的美发美容店" },
    text: { en: "Cuts, color, blow-dries, brows and lashes on Tansy Row, two minutes from the station.", zh: "剪发、染发、吹风造型和眉睫护理，就在塔西街，离车站两分钟。" },
    list: [
      { en: "Cuts", zh: "剪发" },
      { en: "Color", zh: "染发" },
      { en: "Styling", zh: "造型" },
      { en: "Brows", zh: "修眉" },
      { en: "Lashes", zh: "美睫" },
    ],
    book: { en: "Book an appointment", zh: "预约时间" },
    photoAlt: { en: "A stylist dries a client's short dark curls by a bright window", zh: "发型师在明亮的窗边为顾客吹干深色短卷发" },
  },
  strip: {
    hours: { en: "Open Tuesday to Saturday, from 9 am", zh: "周二至周六营业，9:00 开门" },
    address: { en: "14 Tansy Row, Larkhaven", zh: "拉克黑文塔西街 14 号" },
  },
  about: {
    title: { en: "The same stylist, visit after visit", zh: "每次来，都是同一位发型师" },
    text: [
      { en: "We are a team of four. Your stylist keeps notes on your cut and color, so next time you can sit down and say “the same again”.", zh: "我们是四个人的小团队。发型师会记下您的剪法和色号，下次来只要说“照旧”就好。" },
      { en: "Every visit starts with a few minutes of talking. You hear the price before we pick up the scissors.", zh: "每次都先聊几分钟。动剪刀之前，先告诉您价格。" },
    ],
    facts: [
      { name: { en: "Cuts from $28", zh: "剪发 $28 起" }, text: { en: "Children $28, short cuts $42, full cut $58.", zh: "儿童 $28，短发 $42，洗剪吹 $58。" } },
      { name: { en: "Color from $95", zh: "染发 $95 起" }, text: { en: "Free patch test two days before.", zh: "提前两天免费做皮肤测试。" } },
      { name: { en: "Brows from $24", zh: "修眉 $24 起" }, text: { en: "On its own or added to a haircut.", zh: "可单独做，也可和剪发一起约。" } },
    ],
  },
  services: {
    title: { en: "What we do", zh: "我们能做什么" },
    text: { en: "Not sure which one you need? Book a cut and we will talk it through in the chair.", zh: "不确定该选哪一项？先约剪发，坐下来再慢慢商量。" },
    more: { en: "Book this", zh: "预约此项" },
    items: [
      { name: { en: "Cuts", zh: "剪发" }, text: { en: "Long, short, curly or a first haircut for the kids, washed and finished.", zh: "长发、短发、卷发，或孩子第一次剪发，都含洗吹。" }, alt: { en: "Hands holding a section of dark hair with a comb and scissors", zh: "双手用梳子和剪刀夹起一束深色头发" } },
      { name: { en: "Color", zh: "染发" }, text: { en: "Roots, highlights, balayage and gray coverage, matched to your skin tone.", zh: "补染发根、挑染、手刷染、遮盖白发，按肤色调色。" }, alt: { en: "A stylist in gloves brushes color onto long wet hair", zh: "戴手套的发型师在湿长发上刷染发膏" } },
      { name: { en: "Styling", zh: "造型" }, text: { en: "A blow-dry before dinner, or hair for weddings, proms and photos.", zh: "赴约前吹个发型，或为婚礼、舞会、拍照做造型。" }, alt: { en: "A stylist blow-dries dark hair over a round brush", zh: "发型师用圆梳吹整深色头发" } },
      { name: { en: "Brows and lashes", zh: "眉毛与睫毛" }, text: { en: "Shaping, tinting and lash lifts in a quiet room at the back.", zh: "修眉、染眉、睫毛翘睫，在后面安静的小房间里做。" }, alt: { en: "A client lies with eyes closed while her lashes are treated", zh: "顾客闭眼躺着，正在做睫毛护理" } },
    ],
  },
  team: {
    title: { en: "Meet the four of us", zh: "认识我们四位" },
    text: { en: "Pick a stylist you like, or let us choose whoever is free first. You can switch at any time and nobody minds.", zh: "可以挑喜欢的发型师，也可以由我们安排最早有空的一位。想换人随时说，没人介意。" },
    note: { en: "Sample names and photos. Replace them with your own team.", zh: "以下为示例姓名和照片，请换成您自己的团队。" },
    any: { en: "Book with anyone", zh: "谁有空就约谁" },
    pick: { en: "Book", zh: "预约" },
    people: [
      { name: { en: "Odile Marsh", zh: "奥迪尔" }, role: { en: "Owner, precise cuts", zh: "店主，擅长精剪" }, alt: { en: "Sample portrait of a stylist with her hair up, cutting hair", zh: "示例照片：盘发的发型师正在剪发" } },
      { name: { en: "Ruben Castell", zh: "鲁本" }, role: { en: "Short hair and beards", zh: "短发与胡须" }, alt: { en: "Sample portrait of a stylist in a white shirt and canvas apron", zh: "示例照片：穿白衬衫和帆布围裙的发型师" } },
      { name: { en: "Imani Brooks", zh: "伊玛尼" }, role: { en: "Curls and color", zh: "卷发与染发" }, alt: { en: "Sample portrait of a stylist with long dark curls", zh: "示例照片：深色长卷发的发型师" } },
      { name: { en: "Theo Lind", zh: "西奥" }, role: { en: "Styling and weddings", zh: "造型与婚礼" }, alt: { en: "Sample portrait of a stylist with curly hair in a black apron", zh: "示例照片：卷发、穿黑色围裙的发型师" } },
    ],
  },
  salon: { alt: { en: "The salon floor with round lit mirrors, black chairs and pale marble", zh: "店内：发光圆镜、黑色座椅和浅色大理石地面" } },
  prices: {
    title: { en: "Price list", zh: "价目表" },
    text: { en: "Sample prices. Long or very thick hair can cost a little more, and we tell you before we start.", zh: "以下为示例价格。头发很长或很厚时会稍贵，动手前先告诉您。" },
    groups: [
      { name: { en: "Cuts", zh: "剪发" }, rows: [
        { name: { en: "Cut, wash and finish", zh: "洗剪吹" }, time: { en: "45 min", zh: "45 分钟" }, price: "$58" },
        { name: { en: "Short cut", zh: "短发修剪" }, time: { en: "30 min", zh: "30 分钟" }, price: "$42" },
        { name: { en: "Children under 12", zh: "12 岁以下儿童" }, time: { en: "30 min", zh: "30 分钟" }, price: "$28" },
      ] },
      { name: { en: "Color", zh: "染发" }, rows: [
        { name: { en: "Root touch-up", zh: "补染发根" }, time: { en: "90 min", zh: "90 分钟" }, price: "$95" },
        { name: { en: "Half head of highlights", zh: "半头挑染" }, time: { en: "2 hours", zh: "2 小时" }, price: "$140" },
        { name: { en: "Balayage and toner", zh: "手刷染加调色" }, time: { en: "3 hours", zh: "3 小时" }, price: "$210" },
      ] },
      { name: { en: "Styling", zh: "造型" }, rows: [
        { name: { en: "Wash and blow-dry", zh: "洗吹造型" }, time: { en: "40 min", zh: "40 分钟" }, price: "$45" },
        { name: { en: "Hair up for an event", zh: "活动盘发" }, time: { en: "60 min", zh: "60 分钟" }, price: "$85" },
        { name: { en: "Wedding hair with a trial", zh: "婚礼造型（含试妆发）" }, time: { en: "2 visits", zh: "到店两次" }, price: "$240" },
      ] },
      { name: { en: "Brows and lashes", zh: "眉毛与睫毛" }, rows: [
        { name: { en: "Brow shape", zh: "修眉" }, time: { en: "20 min", zh: "20 分钟" }, price: "$24" },
        { name: { en: "Brow shape and tint", zh: "修眉加染眉" }, time: { en: "35 min", zh: "35 分钟" }, price: "$38" },
        { name: { en: "Lash lift", zh: "睫毛翘睫" }, time: { en: "50 min", zh: "50 分钟" }, price: "$70" },
      ] },
    ],
    book: { en: "Book an appointment", zh: "预约时间" },
    call: { en: "Ask by phone", zh: "电话咨询" },
  },
  work: {
    title: { en: "Recent work", zh: "近期作品" },
    text: { en: "Sample photos. Replace them with pictures of your own clients, with their permission.", zh: "以下为示例照片。请换成您自己的作品，并先征得顾客同意。" },
    items: [
      { name: { en: "Copper bob", zh: "铜色波波头" }, alt: { en: "Chin-length copper bob worn with a white sweater", zh: "齐下巴的铜色波波头，配白色毛衣" } },
      { name: { en: "Long layers, warm brown", zh: "长发层次，暖棕色" }, alt: { en: "Long layered warm brown hair seen from behind", zh: "暖棕色长发层次的背影" } },
      { name: { en: "Cool blonde, long and straight", zh: "冷调金色长直发" }, alt: { en: "Long straight cool blonde hair, just dried", zh: "刚吹干的冷调金色长直发" } },
      { name: { en: "Shoulder cut with soft waves", zh: "及肩发，柔和微卷" }, alt: { en: "Shoulder-length dark waves on a smiling client in a salon cape", zh: "披着围布微笑的顾客，深色及肩微卷发" } },
      { name: { en: "Half-up wedding curls", zh: "婚礼半扎卷发" }, alt: { en: "Pinned half-up curls seen from behind", zh: "半扎卷发造型的背影" } },
      { name: { en: "Shaped brow, full lashes", zh: "修眉与浓密睫毛" }, alt: { en: "Close-up of a finished shaped brow and full curled lashes", zh: "修好的眉形和浓密卷翘睫毛的特写" } },
    ],
  },
  reviews: {
    title: { en: "What clients tell us", zh: "顾客怎么说" },
    note: { en: "Sample reviews with invented names. Replace them with words from your own clients.", zh: "以下为示例评价，姓名均为虚构。请换成您自己顾客的评价。" },
    stars: { en: "5 out of 5 stars", zh: "5 星（满分 5 星）" },
    more: { en: "Read common questions", zh: "查看常见问题" },
    items: [
      { name: { en: "Carla M.", zh: "卡拉" }, job: { en: "Cut with Odile", zh: "奥迪尔剪发" }, text: { en: "She asked how I dry it at home, then cut it so I hardly have to.", zh: "她先问我在家怎么吹，然后剪成了几乎不用打理的样子。" } },
      { name: { en: "Jonah P.", zh: "约拿" }, job: { en: "Short cut with Ruben", zh: "鲁本短发修剪" }, text: { en: "In at ten, out by half past, and it still looks right four weeks later.", zh: "十点进门，十点半出门，四周后看着还是很整齐。" } },
      { name: { en: "Denise A.", zh: "丹尼丝" }, job: { en: "Balayage with Imani", zh: "伊玛尼手刷染" }, text: { en: "I brought three photos. Imani told me which one would suit my hair, and she was right.", zh: "我带了三张照片去，伊玛尼说哪张适合我，结果真的没错。" } },
      { name: { en: "Freya W.", zh: "弗蕾娅" }, job: { en: "Wedding hair with Theo", zh: "西奥婚礼造型" }, text: { en: "It stayed up through the rain, the speeches and a lot of dancing.", zh: "淋了雨、听完致辞、又跳了很久的舞，头发一点没散。" } },
    ],
  },
  consult: {
    title: { en: "Thinking about a big change?", zh: "想换个新样子？" },
    text: { en: "Come in for a free 15-minute talk first. Bring photos, ask anything, and go home to think it over.", zh: "先来免费聊 15 分钟。带上照片，想问什么都行，回家考虑好再决定。" },
    book: { en: "Book a free talk", zh: "预约免费咨询" },
    service: { en: "Free 15-minute talk", zh: "免费咨询 15 分钟" },
  },
  faq: {
    title: { en: "Good to know before you come", zh: "来之前，先看这里" },
    text: { en: "Something else on your mind? Call us, we are happy to help.", zh: "还有别的问题？欢迎打电话来问。" },
    items: [
      { q: { en: "What if I need to cancel or move my appointment?", zh: "想取消或改时间怎么办？" }, a: { en: "Call us at least 24 hours before and there is no charge. Later than that, or if you do not come, we charge half the price of the service.", zh: "提前 24 小时打电话，不收费。临时取消或没有到店，收取该项目一半的费用。" } },
      { q: { en: "What happens if I am running late?", zh: "迟到了会怎样？" }, a: { en: "Up to ten minutes is fine. After that we may need to shorten the service or find you a new time, so the next client does not wait.", zh: "十分钟以内没关系。再晚可能要缩短服务或改约，免得下一位顾客久等。" } },
      { q: { en: "Do I need a patch test before color?", zh: "染发前要做皮肤测试吗？" }, a: { en: "Yes, if you are new to us or it has been over six months. It takes five minutes, is free, and must be done 48 hours before.", zh: "第一次来，或超过六个月没染，就需要做。只要五分钟，免费，须提前 48 小时完成。" } },
      { q: { en: "Can I walk in without an appointment?", zh: "可以不预约直接来吗？" }, a: { en: "Often, yes, for a short cut or a brow shape. Call first and we will tell you how long the wait is.", zh: "短发修剪和修眉通常可以。先打个电话，我们告诉您要等多久。" } },
      { q: { en: "What if I am not happy with my hair?", zh: "对效果不满意怎么办？" }, a: { en: "Tell us within seven days and we will adjust it for free.", zh: "七天内告诉我们，免费为您调整。" } },
      { q: { en: "How can I pay?", zh: "怎么付款？" }, a: { en: "By card, phone or cash after your visit. We do not take a deposit, except for weddings.", zh: "服务结束后刷卡、手机支付或付现金都行。除婚礼造型外，不收订金。" } },
    ],
  },
  visit: {
    title: { en: "Find us", zh: "到店地址" },
    street: { en: "14 Tansy Row", zh: "塔西街 14 号" },
    town: { en: "Larkhaven, OR 97000", zh: "俄勒冈州拉克黑文，邮编 97000" },
    way: { en: "Two minutes on foot from Larkhaven station. Free parking behind the bakery.", zh: "从拉克黑文站步行两分钟。面包店后面可免费停车。" },
    map: { en: "Open in maps", zh: "打开地图" },
    hoursTitle: { en: "Opening hours", zh: "营业时间" },
    hours: [
      { day: { en: "Tuesday, Wednesday", zh: "周二、周三" }, time: { en: "9 am to 6 pm", zh: "9:00–18:00" } },
      { day: { en: "Thursday, Friday", zh: "周四、周五" }, time: { en: "9 am to 8 pm", zh: "9:00–20:00" } },
      { day: { en: "Saturday", zh: "周六" }, time: { en: "9 am to 4 pm", zh: "9:00–16:00" } },
      { day: { en: "Sunday, Monday", zh: "周日、周一" }, time: { en: "Closed", zh: "休息" } },
    ],
  },
  book: {
    closedDays: [0, 1],
    title: { en: "Book your visit", zh: "预约到店" },
    text: { en: "Tell us what you would like. We call back the same day to confirm the time.", zh: "告诉我们想做什么，当天回电确认时间。" },
    service: { en: "Service", zh: "服务项目" },
    choose: { en: "Choose a service", zh: "请选择服务" },
    stylist: { en: "Stylist", zh: "发型师" },
    anyone: { en: "Anyone who is free", zh: "谁有空都行" },
    day: { en: "Day", zh: "日期" },
    time: { en: "Time", zh: "时间" },
    chooseTime: { en: "Choose a time", zh: "请选择时间" },
    times: [
      { en: "Morning, 9 to 12", zh: "上午 9:00–12:00" },
      { en: "Early afternoon, 12 to 3", zh: "中午 12:00–15:00" },
      { en: "Late afternoon, 3 to 6", zh: "下午 15:00–18:00" },
      { en: "Evening, Thursday and Friday", zh: "晚上（仅周四、周五）" },
    ],
    name: { en: "Your name", zh: "您的称呼" },
    phone: { en: "Phone", zh: "电话" },
    send: { en: "Send my request", zh: "提交预约" },
    serviceError: { en: "Please choose a service.", zh: "请选择服务项目。" },
    dayError: { en: "Please pick an open day, Tuesday to Saturday.", zh: "请选择今天以后的周二至周六。" },
    timeError: { en: "Please choose a time.", zh: "请选择时间。" },
    nameError: { en: "Please enter your name.", zh: "请填写称呼。" },
    phoneError: { en: "Please enter your phone number.", zh: "请填写电话号码。" },
    doneTitle: { en: "Your request looks good", zh: "内容填好了" },
    doneText: { en: "This is a sample form, so nothing was sent yet. Connect it to your own inbox before you go live. To book now, please call.", zh: "这是示例表单，内容还没有发出。上线前请接到自己的收件箱。现在要预约，请打电话。" },
    again: { en: "Edit my request", zh: "返回修改" },
  },
  footer: {
    text: { en: "Hair and beauty for Larkhaven, by appointment.", zh: "拉克黑文的美发美容小店，欢迎预约。" },
    explore: { en: "Explore", zh: "浏览" },
    visit: { en: "Visit", zh: "到店" },
    rights: { en: "© 2026 {brand}. All rights reserved.", zh: "© 2026 {brand} 保留所有权利" },
  },
};

const CSS = `
@import url("https://fonts.googleapis.com/css2?family=Belleza&family=Figtree:wght@400;500;600&family=Noto+Sans+SC:wght@400;500;600&family=Noto+Serif+SC:wght@500&display=swap");
.tr, .tr * { box-sizing: border-box; margin: 0; padding: 0; }
html { -webkit-text-size-adjust: 100%; scroll-padding-top: 92px; }
html, body { overflow-x: clip; }
html:has(.bar.open) { overflow: hidden; }
body { margin: 0; background: #0a0a0a; }
.tr { --soft: color-mix(in srgb, var(--ink) 68%, transparent); --pale: color-mix(in srgb, var(--cream) 74%, transparent); --line: color-mix(in srgb, var(--ink) 16%, transparent); --line-dark: color-mix(in srgb, var(--cream) 20%, transparent); background: var(--cream); color: var(--ink); font: 400 16.5px/1.6 "Figtree", "Noto Sans SC", sans-serif; -webkit-font-smoothing: antialiased; text-wrap: pretty; }
.tr a { color: inherit; text-decoration: none; }
.tr ul { list-style: none; }
.tr img { display: block; width: 100%; height: 100%; object-fit: cover; }
.tr button, .tr input, .tr select { font: inherit; color: inherit; }
.tr button { border: 0; background: none; cursor: pointer; }
.tr svg { flex: none; }
.tr [hidden] { display: none !important; }
.tr :focus-visible { outline: 3px solid var(--accent); outline-offset: 3px; }
.bar :focus-visible, .hero :focus-visible, .team :focus-visible, .prices :focus-visible, .consult :focus-visible, .foot :focus-visible { outline-color: var(--accent-light); }
.wrap { width: 100%; max-width: 1360px; margin: 0 auto; padding: 0 64px; }
.tr h1, .tr h2, .tr h3, .logo span, .tr blockquote { font-family: "Belleza", "Noto Serif SC", serif; font-weight: 400; text-wrap: balance; }
.tr h1 { font-size: 64px; line-height: 1.04; letter-spacing: -0.01em; }
.tr h2 { font-size: 56px; line-height: 1.06; letter-spacing: -0.01em; }
.tr h3 { font-size: 28px; line-height: 1.15; }
.head { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 56px; align-items: end; margin-bottom: 44px; }
.head.stack { display: block; }
.head p { max-width: 440px; justify-self: end; color: var(--soft); }

.head.stack p { justify-self: start; max-width: 600px; margin-top: 16px; }
.photo { overflow: hidden; }
.photo img { transition: transform .6s; }
li:hover > .photo img { transform: scale(1.03); }

.tr .btn { display: inline-flex; align-items: center; justify-content: center; gap: 9px; height: 50px; padding: 0 28px; border: 1px solid transparent; border-radius: 999px; font-size: 16px; font-weight: 600; line-height: 1; white-space: nowrap; transition: background-color .3s, color .3s, border-color .3s, transform .3s; }
.tr .btn:hover { transform: translateY(-2px); }
.tr .btn-main { background: var(--cream); border-color: var(--cream); color: var(--ink); }
.tr .btn-main:hover { background: var(--accent-light); border-color: var(--accent-light); }
.tr .btn-line { background-color: transparent; border-color: color-mix(in srgb, currentColor 45%, transparent); }
.tr .btn-line:hover { border-color: currentColor; }
.tr .btn-dark { background: var(--ink); color: var(--cream); }
.tr .btn-dark:hover { background: var(--accent); }
.acts { display: flex; flex-wrap: wrap; gap: 14px; }
.more { display: inline-flex; align-items: center; gap: 8px; min-height: 44px; font-weight: 600; }
.more span, .strip a span { text-decoration: underline; text-decoration-thickness: 1px; text-underline-offset: 5px; }
.more svg, .strip a svg { transition: transform .3s; }
.more:hover svg, .strip a:hover svg { transform: translateX(4px); }

.bar { position: fixed; z-index: 10; left: 0; top: 0; width: 100%; background: var(--ink); color: var(--cream); }
.bar nav { display: grid; grid-template-columns: minmax(0, 1fr) auto minmax(0, 1fr); align-items: center; height: 92px; }
.menu { display: flex; align-items: center; justify-self: start; gap: 12px; min-height: 48px; font-size: 16px; }
.menu .lucide-x, .bar.open .menu .lucide-menu { display: none; }
.bar.open .menu .lucide-x { display: block; }
.logo { display: block; text-align: center; white-space: nowrap; }
.logo span { display: block; font-size: 32px; line-height: 1.05; }
.logo small { display: block; margin-top: 3px; font-size: 12px; line-height: 1.2; color: var(--pale); }
.tools { display: flex; align-items: center; justify-content: flex-end; gap: 22px; }
.tel { font-weight: 600; white-space: nowrap; }
.tel:hover { color: var(--accent-light); }
.lang { display: flex; gap: 2px; }
.lang button { min-width: 36px; height: 36px; padding: 0 6px; border-radius: 4px; font-size: 14px; font-weight: 500; white-space: nowrap; color: var(--pale); }
.lang button[aria-pressed="true"] { color: var(--cream); text-decoration: underline; text-decoration-thickness: 2px; text-underline-offset: 6px; }
.tr .bar .btn { height: 46px; padding: 0 26px; }
.panel { display: none; position: absolute; left: 0; right: 0; top: 100%; }
.bar.open .panel { display: flex; flex-wrap: wrap; justify-content: space-between; align-content: center; align-items: end; gap: 48px; height: calc(100vh - 92px); height: calc(100svh - 92px); overflow-y: auto; padding: 32px max(64px, calc(50% - 616px)); border-top: 1px solid var(--line-dark); background: var(--ink); animation: appear .2s; }
@keyframes appear { from { opacity: 0; } }
.panel-links { display: grid; grid-template-columns: repeat(2, auto); gap: 14px 72px; }
.panel-links a { padding: 8px 0; white-space: nowrap; font: 400 42px/1.2 "Belleza", "Noto Serif SC", serif; transition: color .3s; }
.panel-links a:hover { color: var(--accent-light); }
.panel p { display: flex; align-items: center; gap: 12px; margin-bottom: 14px; color: var(--pale); }
.panel p svg { color: var(--accent-light); }
.panel .acts { margin-top: 28px; }

.hero { position: relative; display: flex; align-items: center; height: 100vh; height: 100svh; min-height: 640px; padding-top: 92px; background: var(--ink); color: var(--cream); }
.hero picture { overflow: hidden; position: absolute; left: max(46%, calc(50% - 56px)); right: 0; top: 92px; bottom: 0; }
.hero img { height: 113%; object-position: 40% 0; }
.hero-text { width: 45%; max-width: 560px; padding-right: 24px; }
.hero-text > p { max-width: 430px; margin-top: 24px; color: var(--pale); }
.hero .acts { margin-top: 36px; }
.kinds { display: flex; max-width: 460px; margin-top: 32px; border-top: 1px solid var(--line-dark); padding-top: 16px; color: var(--pale); }
.kinds li { flex: 1; font-size: 15px; white-space: nowrap; }

.strip { padding: 34px 0; border-bottom: 1px solid var(--line); }
.strip .wrap { display: flex; }
.strip p { flex: 1; display: flex; align-items: center; gap: 12px; font-size: 18px; font-weight: 500; }
.strip p > svg { color: var(--accent); }
.strip p:last-child { justify-content: flex-end; }
.strip a { display: flex; align-items: center; gap: 8px; }

.about { padding: 136px 0 124px; background: var(--sand); }
.about .wrap { display: grid; grid-template-columns: repeat(12, minmax(0, 1fr)); column-gap: 40px; }
.about h2 { grid-column: span 6; }
.about-text { grid-column: 8 / span 5; display: grid; gap: 16px; align-content: end; }
.fact { grid-column: span 4; margin-top: 100px; padding-top: 26px; border-top: 1px solid var(--line); }
.tr .fact h3 { font-size: 38px; color: var(--accent); }
.fact p { margin-top: 8px; color: var(--soft); }

.services { padding: 112px 0 104px; }
.cards { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 32px; }
.cards .photo { height: 330px; }
.cards h3 { margin-top: 22px; }
.cards p { margin-top: 8px; color: var(--soft); }
.cards .more { margin-top: 8px; }

.team { padding: 104px 0; background: var(--ink); color: var(--cream); }
.team .wrap { display: grid; grid-template-columns: minmax(0, 1fr) minmax(0, 1fr); gap: 80px; align-items: center; }
.team h2 { max-width: 480px; }
.team p { color: var(--pale); }
.team .wrap > div p { max-width: 460px; margin-top: 22px; }
.team .wrap > div p + p { margin-top: 12px; font-size: 15px; }
.team .wrap > div .btn { margin-top: 32px; }
.team ul { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 40px 32px; text-align: center; }
.team li img { width: 190px; height: 190px; margin: 0 auto; border-radius: 50%; }
.team li h3 { margin-top: 18px; font-size: 26px; }
.team li p { margin-top: 2px; }

.salon { height: 720px; background: var(--ink); }
.salon img { object-position: 50% 62%; }

.prices { padding: 104px 0; background: var(--ink); color: var(--cream); }
.prices .head p { color: var(--pale); }
.groups { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 40px 56px; }
.groups h3 { padding-bottom: 12px; border-bottom: 1px solid var(--line-dark); color: var(--accent-light); }
.groups li { display: grid; grid-template-columns: minmax(0, 1fr) auto 64px; gap: 16px; align-items: baseline; padding: 11px 0; border-bottom: 1px solid var(--line-dark); font-size: 17px; }
.groups small { font-size: 15px; color: var(--pale); }
.groups b { text-align: right; font-weight: 600; }
.prices .acts { margin-top: 40px; }

.work { padding: 104px 0 96px; }
.work ul { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); grid-template-rows: repeat(2, 300px); gap: 28px 24px; grid-auto-flow: column; }
.work li { display: flex; flex-direction: column; min-height: 0; }
.work li:nth-child(3n + 1) { grid-row: span 2; }
.work .photo { flex: 1; min-height: 0; }
.work li p { margin-top: 10px; font-weight: 500; line-height: 1.4; }

.reviews { padding: 112px 0; background: var(--sand); }
.reviews .wrap { display: grid; grid-template-columns: minmax(0, 4fr) minmax(0, 7fr); gap: 80px; }
.reviews .wrap > div p { max-width: 340px; margin: 20px 0 30px; color: var(--soft); }
.reviews ul { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 48px 44px; }
.reviews li { display: flex; flex-direction: column; padding-top: 24px; border-top: 1px solid var(--line); }
.stars { display: flex; gap: 3px; color: var(--accent); }
.tr blockquote { flex: 1; margin: 16px 0 20px; font-size: 25px; line-height: 1.3; text-wrap: pretty; }
.reviews b { display: block; font-weight: 600; }
.reviews span { color: var(--soft); }

.consult { overflow: hidden; position: relative; display: flex; align-items: center; min-height: 700px; background: var(--ink); color: var(--cream); }
.consult img { position: absolute; left: 0; top: 0; width: 113%; object-position: 70% 30%; }
.shade { position: absolute; inset: 0; background: linear-gradient(90deg, rgb(18 15 12 / .7) 0%, rgb(18 15 12 / .5) 40%, rgb(18 15 12 / 0) 66%) rgb(18 15 12 / .15); }
.consult .wrap { position: relative; }
.consult .wrap > div { max-width: 540px; }
.tr .consult h2 { font-size: 62px; }
.consult p { max-width: 440px; margin: 22px 0 32px; font-size: 18px; }

.faq { padding: 112px 0; }
.faq .wrap { display: grid; grid-template-columns: minmax(0, 5fr) minmax(0, 7fr); gap: 72px; align-items: start; }
.faq .wrap > div > p { max-width: 360px; margin: 20px 0 30px; color: var(--soft); }
.faq details { border-top: 1px solid var(--line); }
.faq details:last-child { border-bottom: 1px solid var(--line); }
.faq summary { display: flex; align-items: center; justify-content: space-between; gap: 20px; min-height: 68px; padding: 14px 0; font-size: 19px; font-weight: 500; line-height: 1.35; cursor: pointer; list-style: none; }
.faq summary::-webkit-details-marker { display: none; }
.faq summary svg { color: var(--accent); transition: transform .3s; }
.faq details[open] summary svg { transform: rotate(45deg); }
.faq details p { max-width: 600px; padding: 0 44px 24px 0; color: var(--soft); }

.book { padding: 104px 0; background: var(--sand); }
.book > .wrap { display: grid; grid-template-columns: minmax(0, 7fr) minmax(0, 4fr); gap: 88px; align-items: start; }
.tr .book h2 { font-size: 62px; }
.book h2 + p { margin: 14px 0 30px; color: var(--soft); }
.sheet { padding: 32px; border-radius: 4px; background: var(--cream); box-shadow: 0 24px 60px -28px rgb(10 10 10 / .45); }
.sheet form { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 20px; align-items: start; }
.field label { display: block; margin-bottom: 6px; font-size: 15px; font-weight: 600; line-height: 1.3; }
.field input, .field select { display: block; width: 100%; height: 50px; padding: 0 14px; border: 1px solid #857d72; border-radius: 4px; background-color: #ffffff; font-size: 16px; }
.field select { appearance: none; padding-right: 40px; background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='8' fill='none' stroke='%230a0a0a' stroke-width='1.6'%3E%3Cpath d='M1 1.5l5 5 5-5'/%3E%3C/svg%3E"); background-repeat: no-repeat; background-position: right 15px center; }
.field [aria-invalid="true"] { border: 2px solid #b3261e; padding-left: 13px; }
.error { margin-top: 7px; font-size: 15px; font-weight: 500; line-height: 1.35; color: #b3261e; }
.sheet form .btn { grid-column: 1 / -1; margin-top: 4px; }
.done { padding: 20px 0; text-align: center; }
.done > svg { display: block; margin: 0 auto 16px; color: var(--accent); }
.done p { max-width: 460px; margin: 12px auto 0; color: var(--soft); text-wrap: balance; }
.done .acts { justify-content: center; margin-top: 24px; }
.tr .done > button { margin-top: 12px; min-height: 44px; padding: 0 12px; font-weight: 600; text-decoration: underline; text-underline-offset: 5px; }
.visit h3 { margin-bottom: 12px; }
.visit p:nth-of-type(3) { margin-top: 12px; color: var(--soft); }
.visit .more { margin: 6px 0 34px; }
.visit dl { margin-bottom: 30px; border-top: 1px solid var(--line); }
.visit dl div { display: flex; justify-content: space-between; gap: 16px; padding: 11px 0; border-bottom: 1px solid var(--line); }
.visit dd { font-weight: 600; white-space: nowrap; }

.foot { padding: 80px 0 32px; background: var(--ink); color: var(--cream); }
.cols { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 56px; }
.foot .logo { display: inline-block; text-align: left; }
.foot .logo span { font-size: 42px; }
.foot .logo + p { margin: 16px 0 26px; color: var(--pale); }
.lists { display: grid; grid-template-columns: 2fr 3fr; gap: 40px; }
.tr .foot h3 { margin-bottom: 12px; font-size: 22px; color: var(--accent-light); }
.foot li { padding: 5px 0; color: var(--pale); }
.foot li a { display: inline-block; transition: color .3s; }
.foot li a:hover { color: var(--accent-light); }
.legal { margin-top: 48px; padding-top: 20px; border-top: 1px solid var(--line-dark); font-size: 12px; color: var(--pale); }

@media (max-width: 1199px) {
  .wrap { padding: 0 40px; }
  .bar.open .panel { padding: 24px 40px; }
  .panel-links { gap: 10px 48px; }
  .panel-links a { font-size: 36px; }
  .tr h1 { font-size: 52px; }
  .tr h2, .tr .book h2, .tr .consult h2 { font-size: 46px; }
  .tr .fact h3 { font-size: 30px; }
  .tr .consult h2 { max-width: 400px; }
  .cards { gap: 20px; }
  .cards .photo { height: 280px; }
  .team .wrap, .book > .wrap, .reviews .wrap, .faq .wrap { gap: 48px; }
  .team ul { gap: 36px 16px; }
  .team li img { width: 160px; height: 160px; }
  .groups { gap: 36px 40px; }
  .work ul { gap: 24px 16px; }
  .salon { height: 560px; }
  .lists { gap: 24px; }
}
@media (max-width: 899px) {
  html { scroll-padding-top: 82px; }
  .bar nav { grid-template-columns: auto minmax(0, 1fr) auto; column-gap: 20px; height: 82px; }
  .bar .logo { justify-self: start; }
  .logo { text-align: left; }
  .bar.open .panel { height: calc(100vh - 82px); height: calc(100svh - 82px); }
  .hero { display: block; height: auto; min-height: 0; padding-top: 82px; }
  .hero picture { position: static; display: block; height: 44vh; height: 44svh; }
  .hero img { height: 116%; object-position: 50% 40%; }
  .hero-text { width: auto; max-width: 620px; padding: 28px 0 36px; }
  .kinds { margin-top: 22px; }
  .strip .wrap { display: grid; gap: 12px; }
  .strip p:last-child { justify-content: flex-start; }
  .about, .services, .team, .prices, .work, .reviews, .faq, .book { padding: 80px 0; }
  .about h2, .about-text { grid-column: 1 / -1; }
  .about .wrap { column-gap: 16px; }
  .about-text { margin-top: 24px; }
  .fact { margin-top: 48px; }
  .head { grid-template-columns: minmax(0, 1fr); gap: 16px; margin-bottom: 32px; }
  .head p { justify-self: start; max-width: 520px; }
  .cards { grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 40px 24px; }
  .team .wrap, .reviews .wrap, .faq .wrap, .book > .wrap, .groups, .cols { grid-template-columns: minmax(0, 1fr); gap: 48px; }
  .salon { height: 440px; }
  .work ul { grid-template-columns: repeat(2, minmax(0, 1fr)); grid-template-rows: none; grid-auto-flow: row; }
  .work li:nth-child(3n + 1) { grid-row: auto; }
  .work .photo { flex: none; aspect-ratio: 4 / 5; }
  .work .photo img { object-position: 50% 25%; }
  .faq .wrap { gap: 40px; }
  .consult { min-height: 600px; }
}
@media (max-width: 699px) {
  .wrap { padding: 0 20px; }
  .bar nav { column-gap: 8px; }
  .menu { min-width: 40px; }
  .menu span, .bar .tel, .bar .logo small { display: none; }
  .bar .logo span { font-size: 25px; }
  .tools { gap: 8px; }
  .lang button { min-width: 32px; padding: 0 3px; }
  .tr .bar .tools .btn { height: 42px; padding: 0 17px; }
  .bar.open .panel { display: block; align-content: start; padding: 4px 20px 24px; }
  .panel-links { grid-template-columns: minmax(0, 1fr); gap: 0; margin-bottom: 20px; }
  .panel-links a { padding: 9px 0; border-bottom: 1px solid var(--line-dark); font-size: 24px; }
  .panel p { margin-bottom: 8px; }
  .panel .acts { margin-top: 16px; gap: 10px; }
  .tr .panel .btn { width: 100%; height: 50px; }
  .tr h1 { font-size: 41px; }
  .tr h2, .tr .book h2, .tr .consult h2 { font-size: 38px; line-height: 1.1; }
  .hero picture { height: 38vh; height: 38svh; min-height: 250px; }
  .hero-text { padding: 24px 0 26px; }
  .hero-text > p { margin-top: 14px; }
  .hero .acts { margin-top: 22px; gap: 10px; }
  .tr .hero .btn, .tr .consult .btn, .tr .prices .btn, .tr .foot .btn, .tr .visit .btn { width: 100%; }
  .kinds { margin-top: 16px; padding-top: 12px; }
  .strip { padding: 26px 0; }
  .strip p { font-size: 17px; }
  .about .wrap { display: block; }
  .fact { margin-top: 24px; padding-top: 20px; }
  .about-text { margin-bottom: 16px; }
  .cards { grid-template-columns: minmax(0, 1fr); gap: 28px; }
  .cards li { display: grid; grid-template-columns: 128px minmax(0, 1fr); gap: 18px; align-items: start; }
  .cards .photo { height: 168px; }
  .cards h3 { margin-top: 0; font-size: 26px; }
  .cards p { margin-top: 4px; line-height: 1.5; }
  .cards .more { margin-top: 2px; }
  .team ul { gap: 36px 12px; }
  .team li img { width: 140px; height: 140px; }
  .team li h3 { font-size: 23px; }
  .team li p { font-size: 15px; line-height: 1.4; }
  .salon { height: 300px; }
  .groups li { grid-template-columns: minmax(0, 1fr) auto 48px; gap: 12px; }
  .work ul { gap: 24px 14px; }
  .work li p { font-size: 15.5px; }
  .reviews ul { grid-template-columns: minmax(0, 1fr); gap: 32px; }
  .tr blockquote { font-size: 23px; }
  .consult { align-items: end; min-height: 660px; padding: 300px 0 40px; }
  .consult img { width: 100%; object-position: 66% 0; height: 400px; }
  .shade { background: linear-gradient(180deg, rgb(18 15 12 / 0) 160px, var(--ink) 400px) rgb(18 15 12 / .1); }
  .faq summary { font-size: 18px; }
  .faq details p { padding-right: 24px; }
  .sheet { padding: 24px 18px; }
  .sheet form { grid-template-columns: minmax(0, 1fr); gap: 16px; }
  .foot { padding-top: 64px; }
  .lists { grid-template-columns: 2fr 3fr; gap: 20px; }
}
@media (max-width: 379px) { .tr h1 { font-size: 36px; } }
@media (max-width: 699px) and (max-height: 760px) { .hero picture { height: 30vh; height: 30svh; min-height: 190px; } .hero-text { padding-top: 18px; } }
html[lang="zh-CN"] .tr h1, html[lang="zh-CN"] .tr h2, html[lang="zh-CN"] .tr h3, html[lang="zh-CN"] .tr blockquote { font-weight: 500; letter-spacing: 0; line-height: 1.32; }
html[lang="zh-CN"] .tr { word-break: keep-all; overflow-wrap: anywhere; }
html[lang="zh-CN"] .tr h1 { font-size: 52px; }
html[lang="zh-CN"] .tr h2, html[lang="zh-CN"] .tr .book h2, html[lang="zh-CN"] .tr .consult h2 { font-size: 46px; }
html[lang="zh-CN"] .tr blockquote { font-size: 21px; line-height: 1.6; }
@media (max-width: 1199px) { html[lang="zh-CN"] .tr h1 { font-size: 42px; } html[lang="zh-CN"] .tr h2, html[lang="zh-CN"] .tr .book h2, html[lang="zh-CN"] .tr .consult h2 { font-size: 38px; } }
@media (max-width: 699px) { html[lang="zh-CN"] .tr h1 { font-size: 34px; } html[lang="zh-CN"] .tr h2, html[lang="zh-CN"] .tr .book h2, html[lang="zh-CN"] .tr .consult h2 { font-size: 30px; } html[lang="zh-CN"] .tr .fact h3 { font-size: 27px; } }
@media (prefers-reduced-motion: reduce) { .tr *, .tr *::before, .tr *::after { animation: none !important; transition: none !important; } }
`;

/**
 * Chinese has no spaces, so mark the gaps between words; CSS keep-all then never splits a word across two lines.
 * A sentence of 19 to 40 characters keeps clauses of up to 14 characters whole, so short texts wrap after a comma.
 */
function phrase(text: string): string {
  if (text.length <= 18 || text.length > 40) return markWords(text);
  return text.split(/(?<=[，。；？！])/).map((clause) => (clause.length > 14 ? markWords(clause) : clause)).join("");
}

function markWords(text: string): string {
  if (!("Segmenter" in Intl)) return text;
  const han = /^[\u4e00-\u9fff]/, tiny = /^[的了着过们里上下在就都也还才又被把和与是到得地个台天条片圈下声单师]$/;
  let out = "", before = "";
  for (const { segment } of new Intl.Segmenter("zh", { granularity: "word" }).segment(text)) {
    if (han.test(segment) && han.test(before) && !tiny.test(segment) && segment.length + before.length > 2) out += "\u200b";
    out += segment;
    before = segment;
  }
  return out;
}

/** CONTENT.colors as CSS variables: accentLight becomes --accent-light. */
function colorVars(): Record<string, string> {
  return Object.fromEntries(Object.entries(CONTENT.colors).map(([name, value]) => ["--" + name.replace(/[A-Z]/g, (c) => "-" + c.toLowerCase()), value]));
}

const FIELDS = ["service", "day", "time", "name", "phone"] as const;
type FieldName = (typeof FIELDS)[number];

/** Names of the fields that still need fixing, in form order. */
function checkBooking(form: HTMLFormElement): FieldName[] {
  const value = (name: string) => String(new FormData(form).get(name) ?? "").trim();
  const day = value("day");
  const wrong: Record<FieldName, boolean> = {
    service: !value("service"),
    day: !day || new Date(day + "T23:59") < new Date() || CONTENT.book.closedDays.includes(new Date(day + "T12:00").getDay()),
    time: !value("time"),
    name: !value("name"),
    phone: value("phone").replace(/\D/g, "").length < 7,
  };
  return FIELDS.filter((name) => wrong[name]);
}

/** Fills in the service or stylist when a visitor arrives from a "Book" link. */
function preselect(field: string, value: string): void {
  const select = document.getElementById(`book-${field}`);
  if (select instanceof HTMLSelectElement) select.value = value;
}

type Text = string | { en: string; zh: string };
type Lang = "en" | "zh";
const LangContext = createContext<Lang>("en");

function useT() {
  const lang = useContext(LangContext);
  return (text: Text): string => {
    const own = (typeof text === "string" ? text : text[lang]).replaceAll("{brand}", CONTENT.brand);
    return lang === "zh" ? phrase(own) : own;
  };
}

function Logo() {
  const t = useT();
  return <a className="logo" href="#top"><span>{t(CONTENT.brand)}</span><small>{t(CONTENT.nav.kind)}</small></a>;
}

function CallButton({ label }: { label: Text }) {
  const t = useT();
  return <a className="btn btn-line" href={CONTENT.phoneLink}><Phone size={17} aria-hidden="true" /><span>{t(label)}</span><span>{t(CONTENT.phone)}</span></a>;
}

function Bar({ lang, setLang }: { lang: Lang; setLang: (lang: Lang) => void }) {
  const t = useT();
  const [open, setOpen] = useState(false);
  useEffect(() => {
    const close = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    addEventListener("keydown", close);
    return () => removeEventListener("keydown", close);
  }, []);
  const c = CONTENT.nav;
  return (
    <header className={open ? "bar open" : "bar"} data-bar>
      <nav className="wrap" aria-label={t(c.label)}>
        <button type="button" className="menu" data-menu aria-label={t(c.menu)} aria-controls="site-menu" aria-expanded={open} onClick={() => setOpen(!open)}>
          <Menu size={24} aria-hidden="true" /><X size={24} aria-hidden="true" /><span>{t(c.menu)}</span>
        </button>
        <Logo />
        <div className="tools">
          <a className="tel" href={CONTENT.phoneLink}>{t(CONTENT.phone)}</a>
          <div className="lang" role="group" aria-label={t(c.language)}>
            <button type="button" data-lang="en" aria-pressed={lang === "en"} onClick={() => setLang("en")}>EN</button>
            <button type="button" data-lang="zh" aria-pressed={lang === "zh"} onClick={() => setLang("zh")}>中文</button>
          </div>
          <a className="btn btn-main" href="#book">{t(c.book)}</a>
        </div>
        <div className="panel" id="site-menu" onClick={() => setOpen(false)} data-panel>
          <div className="panel-links">
            <a href="#services">{t(c.services)}</a>
            <a href="#prices">{t(c.prices)}</a>
            <a href="#team">{t(c.team)}</a>
            <a href="#work">{t(c.work)}</a>
            <a href="#reviews">{t(c.reviews)}</a>
            <a href="#questions">{t(c.questions)}</a>
            <a href="#visit">{t(c.visit)}</a>
          </div>
          <div>
            <p><Clock size={19} aria-hidden="true" /><span>{t(CONTENT.strip.hours)}</span></p>
            <p><MapPin size={19} aria-hidden="true" /><span>{t(CONTENT.strip.address)}</span></p>
            <div className="acts"><a className="btn btn-main" href="#book">{t(c.bookLong)}</a><CallButton label={c.call} /></div>
          </div>
        </div>
      </nav>
    </header>
  );
}

function Hero() {
  const t = useT();
  const c = CONTENT.hero;
  return (
    <section className="hero" id="top">
      <picture>
        <source media="(max-width: 899px)" srcSet={CONTENT.photos.heroPhone} data-photo="heroPhone" />
        <img src={CONTENT.photos.hero} data-photo="hero" alt={t(c.photoAlt)} fetchPriority="high" />
      </picture>
      <div className="wrap">
        <div className="hero-text">
          <h1>{t(c.title)}</h1>
          <p>{t(c.text)}</p>
          <ul className="kinds">{c.list.map((kind, i) => <li key={i}>{t(kind)}</li>)}</ul>
          <div className="acts"><a className="btn btn-main" href="#book">{t(c.book)}</a><CallButton label={CONTENT.nav.call} /></div>
        </div>
      </div>
    </section>
  );
}

function Strip() {
  const t = useT();
  const c = CONTENT.strip;
  return (
    <section className="strip">
      <div className="wrap">
        <p><Clock size={19} aria-hidden="true" /><span>{t(c.hours)}</span></p>
        <p><MapPin size={19} aria-hidden="true" /><a href="#visit"><span>{t(c.address)}</span><ArrowRight size={18} aria-hidden="true" /></a></p>
      </div>
    </section>
  );
}

function About() {
  const t = useT();
  const c = CONTENT.about;
  return (
    <section className="about" id="about">
      <div className="wrap">
        <h2>{t(c.title)}</h2>
        <div className="about-text">{c.text.map((text, i) => <p key={i}>{t(text)}</p>)}</div>
        {c.facts.map((fact, i) => <div className="fact" key={i}><h3>{t(fact.name)}</h3><p>{t(fact.text)}</p></div>)}
      </div>
    </section>
  );
}

function Services() {
  const t = useT();
  const c = CONTENT.services;
  return (
    <section className="services" id="services">
      <div className="wrap">
        <div className="head stack"><h2>{t(c.title)}</h2><p>{t(c.text)}</p></div>
        <ul className="cards">
          {c.items.map((item, i) => {
            const photo = `service${i + 1}` as keyof typeof CONTENT.photos;
            return (
              <li key={i}>
                <div className="photo"><img src={CONTENT.photos[photo]} data-photo={photo} alt={t(item.alt)} loading="lazy" /></div>
                <div>
                  <h3>{t(item.name)}</h3>
                  <p>{t(item.text)}</p>
                  <a className="more" href="#book" onClick={() => preselect("service", item.name.en)} data-field="service" data-value={item.name.en}><span>{t(c.more)}</span><ArrowRight size={17} aria-hidden="true" /></a>
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}

function Team() {
  const t = useT();
  const c = CONTENT.team;
  return (
    <section className="team" id="team">
      <div className="wrap">
        <div>
          <h2>{t(c.title)}</h2>
          <p>{t(c.text)}</p>
          <p>{t(c.note)}</p>
          <a className="btn btn-line" href="#book" onClick={() => preselect("stylist", "")} data-field="stylist" data-value="">{t(c.any)}</a>
        </div>
        <ul>
          {c.people.map((person, i) => {
            const photo = `team${i + 1}` as keyof typeof CONTENT.photos;
            return (
              <li key={i}>
                <img src={CONTENT.photos[photo]} data-photo={photo} alt={t(person.alt)} loading="lazy" />
                <h3>{t(person.name)}</h3>
                <p>{t(person.role)}</p>
                <a className="more" href="#book" onClick={() => preselect("stylist", person.name.en)} data-field="stylist" data-value={person.name.en}><span>{t(c.pick)}</span><ArrowRight size={17} aria-hidden="true" /></a>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}

function Salon() {
  const t = useT();
  return <div className="salon"><img src={CONTENT.photos.salon} data-photo="salon" alt={t(CONTENT.salon.alt)} loading="lazy" /></div>;
}

function Prices() {
  const t = useT();
  const c = CONTENT.prices;
  return (
    <section className="prices" id="prices">
      <div className="wrap">
        <div className="head"><h2>{t(c.title)}</h2><p>{t(c.text)}</p></div>
        <div className="groups">
          {c.groups.map((group, g) => (
            <div key={g}>
              <h3>{t(group.name)}</h3>
              <ul>{group.rows.map((row, i) => <li key={i}><span>{t(row.name)}</span><small>{t(row.time)}</small><b>{t(row.price)}</b></li>)}</ul>
            </div>
          ))}
        </div>
        <div className="acts"><a className="btn btn-main" href="#book">{t(c.book)}</a><a className="btn btn-line" href={CONTENT.phoneLink}>{t(c.call)}</a></div>
      </div>
    </section>
  );
}

function Work() {
  const t = useT();
  const c = CONTENT.work;
  return (
    <section className="work" id="work">
      <div className="wrap">
        <div className="head"><h2>{t(c.title)}</h2><p>{t(c.text)}</p></div>
        <ul>
          {c.items.map((item, i) => {
            const photo = `work${i + 1}` as keyof typeof CONTENT.photos;
            return <li key={i}><div className="photo"><img src={CONTENT.photos[photo]} data-photo={photo} alt={t(item.alt)} loading="lazy" /></div><p>{t(item.name)}</p></li>;
          })}
        </ul>
      </div>
    </section>
  );
}

function Reviews() {
  const t = useT();
  const c = CONTENT.reviews;
  return (
    <section className="reviews" id="reviews">
      <div className="wrap">
        <div>
          <h2>{t(c.title)}</h2>
          <p>{t(c.note)}</p>
          <a className="btn btn-line" href="#questions">{t(c.more)}</a>
        </div>
        <ul>
          {c.items.map((item, i) => (
            <li key={i}>
              <div className="stars" role="img" aria-label={t(c.stars)}>{[0, 1, 2, 3, 4].map((n) => <Star key={n} size={17} fill="currentColor" strokeWidth={0} aria-hidden="true" />)}</div>
              <blockquote>{t(item.text)}</blockquote>
              <p><b>{t(item.name)}</b><span>{t(item.job)}</span></p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

function Consult() {
  const t = useT();
  const c = CONTENT.consult;
  return (
    <section className="consult">
      <img src={CONTENT.photos.consult} data-photo="consult" alt="" loading="lazy" />
      <div className="shade" />
      <div className="wrap">
        <div>
          <h2>{t(c.title)}</h2>
          <p>{t(c.text)}</p>
          <div className="acts"><a className="btn btn-main" href="#book" onClick={() => preselect("service", c.service.en)} data-field="service" data-value={c.service.en}>{t(c.book)}</a><CallButton label={CONTENT.nav.call} /></div>
        </div>
      </div>
    </section>
  );
}

function Questions() {
  const t = useT();
  const c = CONTENT.faq;
  return (
    <section className="faq" id="questions">
      <div className="wrap">
        <div><h2>{t(c.title)}</h2><p>{t(c.text)}</p><CallButton label={CONTENT.nav.call} /></div>
        <div>{c.items.map((item, i) => <details key={i} open={i === 0}><summary><span>{t(item.q)}</span><Plus size={22} aria-hidden="true" /></summary><p>{t(item.a)}</p></details>)}</div>
      </div>
    </section>
  );
}

function BookingForm() {
  const t = useT();
  const c = CONTENT.book;
  const form = useRef<HTMLFormElement>(null);
  const [wrong, setWrong] = useState<FieldName[]>([]);
  const [done, setDone] = useState(false);
  const submit = (e: FormEvent) => {
    e.preventDefault();
    if (!form.current) return;
    const bad = checkBooking(form.current);
    setWrong(bad);
    if (bad.length) return (form.current.elements.namedItem(bad[0]) as HTMLElement).focus();
    setDone(true); // Send new FormData(form.current) to your inbox or booking service here, then show this.
    document.getElementById("book")?.scrollIntoView();
  };
  const props = (name: FieldName) => ({ id: `book-${name}`, name, required: true, "aria-invalid": wrong.includes(name), "aria-describedby": `book-${name}-error` });
  const error = (name: FieldName, text: Text) => <p className="error" id={`book-${name}-error`} hidden={!wrong.includes(name)}>{t(text)}</p>;
  return (
    <div className="sheet">
      <form ref={form} noValidate onSubmit={submit} hidden={done} data-form>
        <div className="field"><label htmlFor="book-service">{t(c.service)}</label><select {...props("service")} defaultValue=""><option value="">{t(c.choose)}</option>{CONTENT.services.items.map((item, i) => <option key={i} value={item.name.en}>{t(item.name)}</option>)}<option value={CONTENT.consult.service.en}>{t(CONTENT.consult.service)}</option></select>{error("service", c.serviceError)}</div>
        <div className="field"><label htmlFor="book-stylist">{t(c.stylist)}</label><select id="book-stylist" name="stylist" defaultValue=""><option value="">{t(c.anyone)}</option>{CONTENT.team.people.map((person, i) => <option key={i} value={person.name.en}>{t(person.name)}</option>)}</select></div>
        <div className="field"><label htmlFor="book-day">{t(c.day)}</label><input {...props("day")} type="date" />{error("day", c.dayError)}</div>
        <div className="field"><label htmlFor="book-time">{t(c.time)}</label><select {...props("time")} defaultValue=""><option value="">{t(c.chooseTime)}</option>{c.times.map((time, i) => <option key={i} value={time.en}>{t(time)}</option>)}</select>{error("time", c.timeError)}</div>
        <div className="field"><label htmlFor="book-name">{t(c.name)}</label><input {...props("name")} autoComplete="name" />{error("name", c.nameError)}</div>
        <div className="field"><label htmlFor="book-phone">{t(c.phone)}</label><input {...props("phone")} type="tel" autoComplete="tel" />{error("phone", c.phoneError)}</div>
        <button type="submit" className="btn btn-dark">{t(c.send)}</button>
      </form>
      <div className="done" role="status" hidden={!done} data-done>
        <CircleCheck size={48} strokeWidth={1.5} aria-hidden="true" />
        <h3>{t(c.doneTitle)}</h3>
        <p>{t(c.doneText)}</p>
        <div className="acts"><CallButton label={CONTENT.nav.call} /></div>
        <button type="button" onClick={() => setDone(false)} data-again>{t(c.again)}</button>
      </div>
    </div>
  );
}

function Book() {
  const t = useT();
  const c = CONTENT.book;
  const v = CONTENT.visit;
  return (
    <section className="book" id="book">
      <div className="wrap">
        <div>
          <h2>{t(c.title)}</h2>
          <p>{t(c.text)}</p>
          <BookingForm />
        </div>
        <div className="visit" id="visit">
          <h3>{t(v.title)}</h3>
          <p>{t(v.street)}</p>
          <p>{t(v.town)}</p>
          <p>{t(v.way)}</p>
          <a className="more" href={CONTENT.mapLink} data-map><span>{t(v.map)}</span><ArrowRight size={17} aria-hidden="true" /></a>
          <h3>{t(v.hoursTitle)}</h3>
          <dl>{v.hours.map((line, i) => <div key={i}><dt>{t(line.day)}</dt><dd>{t(line.time)}</dd></div>)}</dl>
          <CallButton label={CONTENT.nav.call} />
        </div>
      </div>
    </section>
  );
}

function Footer() {
  const t = useT();
  const c = CONTENT.footer;
  const n = CONTENT.nav;
  return (
    <footer className="foot">
      <div className="wrap">
        <div className="cols">
          <div>
            <Logo />
            <p>{t(c.text)}</p>
            <div className="acts"><a className="btn btn-main" href="#book">{t(n.bookLong)}</a><CallButton label={n.call} /></div>
          </div>
          <div className="lists">
            <div>
              <h3>{t(c.explore)}</h3>
              <ul>
                <li><a href="#services">{t(n.services)}</a></li>
                <li><a href="#prices">{t(n.prices)}</a></li>
                <li><a href="#team">{t(n.team)}</a></li>
                <li><a href="#work">{t(n.work)}</a></li>
              </ul>
            </div>
            <div>
              <h3>{t(c.visit)}</h3>
              <ul>
                <li>{t(CONTENT.strip.address)}</li>
                <li>{t(CONTENT.strip.hours)}</li>
                <li><a href="#visit">{t(n.visit)}</a></li>
                <li><a href="#questions">{t(n.questions)}</a></li>
              </ul>
            </div>
          </div>
        </div>
        <p className="legal">{t(c.rights)}</p>
      </div>
    </footer>
  );
}

export default function App() {
  const [lang, setLang] = useState<Lang>(CONTENT.defaultLang as Lang);
  useEffect(() => {
    let saved: string | null = null;
    try { saved = localStorage.getItem("lang"); } catch {}
    const wanted = new URLSearchParams(location.search).get("lang") ?? saved;
    if (wanted === "en" || wanted === "zh") setLang(wanted);
  }, []);
  useEffect(() => {
    document.documentElement.lang = lang === "zh" ? "zh-CN" : "en";
    document.title = CONTENT.pageTitle[lang].replaceAll("{brand}", CONTENT.brand);
  }, [lang]);
  const change = (next: Lang) => {
    setLang(next);
    try { localStorage.setItem("lang", next); } catch {}
  };
  return (
    <LangContext.Provider value={lang}>
      <div className="tr" style={colorVars() as CSSProperties}>
        <style>{CSS}</style>
        <Bar lang={lang} setLang={change} />
        <main>
          <Hero />
          <Strip />
          <About />
          <Services />
          <Team />
          <Salon />
          <Prices />
          <Work />
          <Reviews />
          <Consult />
          <Questions />
          <Book />
        </main>
        <Footer />
      </div>
    </LangContext.Provider>
  );
}

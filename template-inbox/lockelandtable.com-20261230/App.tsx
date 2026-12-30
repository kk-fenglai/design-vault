// Kettleby Kitchen: a one-page site for a local neighborhood restaurant. Needs React 18+ and lucide-react.
// Everything you will want to change is in CONTENT: name, phone, colors, photos, dishes, prices, group rates and hours,
// with English (en) and Chinese (zh) side by side. The reviews, names, photos, dishes and prices are samples: use your own.
// The form checks its fields but sends nothing. Connect it to your inbox in BookingForm before you go live.

import { createContext, useContext, useEffect, useRef, useState } from "react";
import type { CSSProperties, FormEvent, ReactNode } from "react";
import { ArrowDown, CircleCheck, MapPin, Menu, Phone, Plus, X } from "lucide-react";

const CONTENT = {
  brand: "Kettleby Kitchen",
  phone: "(503) 555-0142",
  phoneLink: "tel:+15035550142",
  emailLink: "mailto:hello@kettlebykitchen.example",
  mapLink: "https://www.google.com/maps/search/?api=1&query=restaurant",
  colors: { ink: "#171717", dark: "#222222", paper: "#f7f7f7", white: "#ffffff", gold: "#e0b04c", rust: "#9a4a16" },
  photos: {
    hero: "https://images.pexels.com/photos/16444386/pexels-photo-16444386.jpeg?auto=compress&cs=tinysrgb&w=1400",
    chef: "https://images.pexels.com/photos/5737836/pexels-photo-5737836.jpeg?auto=compress&cs=tinysrgb&w=900&h=1080&fit=crop&crop=top",
    cook: "https://images.pexels.com/photos/21715780/pexels-photo-21715780.jpeg?auto=compress&cs=tinysrgb&w=700&h=760&fit=crop",
    room: "https://images.pexels.com/photos/41695288/pexels-photo-41695288.jpeg?auto=compress&cs=tinysrgb&w=1800",
    events: "https://images.pexels.com/photos/4992827/pexels-photo-4992827.jpeg?auto=compress&cs=tinysrgb&w=1000&h=1120&fit=crop",
    reviews: "https://images.pexels.com/photos/10075346/pexels-photo-10075346.jpeg?auto=compress&cs=tinysrgb&w=1300",
    grid1: "https://images.pexels.com/photos/39022517/pexels-photo-39022517.jpeg?auto=compress&cs=tinysrgb&w=640&h=800&fit=crop&crop=bottom",
    grid2: "https://images.pexels.com/photos/38431253/pexels-photo-38431253.jpeg?auto=compress&cs=tinysrgb&w=640&h=800&fit=crop",
    grid3: "https://images.pexels.com/photos/29978697/pexels-photo-29978697.jpeg?auto=compress&cs=tinysrgb&w=640&h=800&fit=crop",
    grid4: "https://images.pexels.com/photos/5779781/pexels-photo-5779781.jpeg?auto=compress&cs=tinysrgb&w=640&h=800&fit=crop",
    grid5: "https://images.pexels.com/photos/12318013/pexels-photo-12318013.jpeg?auto=compress&cs=tinysrgb&w=640&h=800&fit=crop",
    grid6: "https://images.pexels.com/photos/5012819/pexels-photo-5012819.jpeg?auto=compress&cs=tinysrgb&w=640&h=800&fit=crop&crop=bottom",
    grid7: "https://images.pexels.com/photos/28247014/pexels-photo-28247014.jpeg?auto=compress&cs=tinysrgb&w=640&h=800&fit=crop",
    grid8: "https://images.pexels.com/photos/38773978/pexels-photo-38773978.jpeg?auto=compress&cs=tinysrgb&w=640&h=800&fit=crop",
    grid9: "https://images.pexels.com/photos/29843069/pexels-photo-29843069.jpeg?auto=compress&cs=tinysrgb&w=640&h=800&fit=crop&crop=bottom",
    grid10: "https://images.pexels.com/photos/34575930/pexels-photo-34575930.jpeg?auto=compress&cs=tinysrgb&w=640&h=800&fit=crop",
    grid11: "https://images.pexels.com/photos/38431252/pexels-photo-38431252.jpeg?auto=compress&cs=tinysrgb&w=640&h=800&fit=crop",
    grid12: "https://images.pexels.com/photos/29978686/pexels-photo-29978686.jpeg?auto=compress&cs=tinysrgb&w=640&h=800&fit=crop",
  },
  pageTitle: { en: "{brand} | Neighborhood restaurant in Ashby Hill", zh: "{brand}｜阿什比山的街坊餐厅" },
  defaultLang: "en",
  nav: {
    label: { en: "Main", zh: "主导航" },
    menu: { en: "Menu", zh: "菜单" },
    language: { en: "Language", zh: "语言" },
    food: { en: "Food", zh: "菜品" },
    desserts: { en: "Desserts", zh: "甜品" },
    drinks: { en: "Drinks", zh: "酒水" },
    kitchen: { en: "Our kitchen", zh: "我们的厨房" },
    photos: { en: "Photos", zh: "餐厅照片" },
    events: { en: "Groups", zh: "包间聚餐" },
    reviews: { en: "Reviews", zh: "客人评价" },
    questions: { en: "Questions", zh: "常见问题" },
    visit: { en: "Find us", zh: "地址时间" },
    book: { en: "Book a table", zh: "预订座位" },
    call: { en: "Call", zh: "致电" },
    see: { en: "See the menu", zh: "查看菜单" },
  },
  hero: {
    title: { en: "Dinner cooked over fire", zh: "明火现烤的晚餐" },
    text: { en: "Your neighborhood restaurant at 214 Alder Street, Ashby Hill. Open for dinner Tuesday to Sunday.", zh: "阿什比山奥尔德街 214 号的街坊餐厅，周二至周日供应晚餐。" },
    photoAlt: { en: "Grilled steak with herb cream and charred vegetables on a gray plate", zh: "灰色餐盘上的炭烤牛排，配香草奶油和炭烤蔬菜" },
  },
  kitchen: {
    title: { en: "A small kitchen with one big grill", zh: "小厨房，大烤炉" },
    text: [
      { en: "Rosa Delgado cooked in other people's kitchens for fourteen years before she opened this one on the street where she lives. She keeps the menu short, so everything on it is made here on the day.", zh: "罗莎·德尔加多在别人的厨房里做了十四年，后来在自己住的这条街上开了这家店。菜单不长，每道菜都是当天现做。" },
      { en: "Steak, fish and vegetables all go over the flames. Bread is baked each afternoon, before we open.", zh: "牛排、鱼和蔬菜都用明火烤。面包每天下午现烤，开门前出炉。" },
    ],
    name: { en: "Rosa Delgado, chef and owner", zh: "罗莎·德尔加多，主厨兼店主" },
    note: { en: "Sample names and photos. Replace them with your own team.", zh: "姓名和照片均为示例，请换成您自己的团队。" },
    chefAlt: { en: "Sample portrait: the chef in a black jacket and brown apron smiles", zh: "示例照片：穿黑色厨师服、系棕色围裙的主厨微笑着" },
    cookAlt: { en: "Sample photo: a cook in a brown apron works over tall flames", zh: "示例照片：系棕色围裙的厨师在火焰前翻锅" },
  },
  room: { alt: { en: "The dining room: a long wooden table, brick walls and warm lamps", zh: "餐厅内景：长木桌、砖墙和暖色灯光" } },
  menu: {
    title: { en: "On the menu", zh: "菜单" },
    text: { en: "A short list that changes with the season. Dishes and prices are samples.", zh: "菜单不长，随季节更换。菜品和价格均为示例。" },
    diet: {
      veg: { en: "Vegetarian", zh: "素食" },
      vegan: { en: "Vegan", zh: "纯素" },
      gf: { en: "Gluten free", zh: "无麸质" },
      milk: { en: "Contains milk", zh: "含牛奶" },
      fish: { en: "Contains fish", zh: "含鱼类" },
      nuts: { en: "Contains nuts", zh: "含坚果" },
      shell: { en: "Contains shellfish", zh: "含贝类" },
      free: { en: "Alcohol free", zh: "无酒精" },
    },
    groups: [
      { id: "starters", name: { en: "Starters", zh: "前菜" }, items: [
        { name: { en: "Sourdough and salted butter", zh: "酸面包配咸黄油" }, text: { en: "Baked here every afternoon", zh: "每天下午现烤" }, price: "$7", diet: ["veg"] },
        { name: { en: "Mussels and clams", zh: "青口与蛤蜊" }, text: { en: "Tomato and pepper broth, grilled bread", zh: "番茄甜椒汤底，配烤面包" }, price: "$17", diet: ["shell"] },
        { name: { en: "Grilled squid", zh: "炭烤鱿鱼" }, text: { en: "Thick yogurt, lemon oil, herbs", zh: "浓酸奶、柠檬油、香草" }, price: "$16", diet: ["shell", "gf"] },
        { name: { en: "Goat cheese salad", zh: "山羊奶酪沙拉" }, text: { en: "Grilled cheese, beets, walnuts, leaves", zh: "烤奶酪、甜菜根、核桃、绿叶菜" }, price: "$14", diet: ["veg", "gf", "nuts"] },
        { name: { en: "Charred leeks", zh: "炭烤大葱" }, text: { en: "White beans, lemon, olive oil", zh: "白芸豆、柠檬、橄榄油" }, price: "$12", diet: ["vegan", "gf"] },
      ] },
      { id: "mains", name: { en: "Mains", zh: "主菜" }, items: [
        { name: { en: "Grilled steak", zh: "炭烤牛排" }, text: { en: "Croquettes, charred vegetables, herb cream", zh: "炸土豆球、炭烤蔬菜、香草奶油" }, price: "$36", diet: ["milk"] },
        { name: { en: "Salmon and asparagus", zh: "三文鱼配芦笋" }, text: { en: "Crispy potato cake, yellow pepper sauce", zh: "香脆土豆饼、黄椒酱" }, price: "$29", diet: ["fish"] },
        { name: { en: "Stuffed chicken breast", zh: "酿鸡胸" }, text: { en: "Spinach, green beans, peppercorn sauce", zh: "菠菜、四季豆、胡椒汁" }, price: "$26", diet: ["gf"] },
        { name: { en: "Wild mushroom risotto", zh: "野菌烩饭" }, text: { en: "Aged cheese, thyme, grilled lemon", zh: "陈年奶酪、百里香、烤柠檬" }, price: "$23", diet: ["veg", "gf"] },
        { name: { en: "Smoked squash", zh: "烟熏南瓜" }, text: { en: "Chickpeas, chard, chili oil", zh: "鹰嘴豆、瑞士甜菜、辣椒油" }, price: "$21", diet: ["vegan", "gf"] },
      ] },
      { id: "desserts", name: { en: "Desserts", zh: "甜品" }, items: [
        { name: { en: "Dark chocolate bark", zh: "黑巧克力脆片" }, text: { en: "Cocoa crumble, vanilla ice cream", zh: "可可酥粒、香草冰淇淋" }, price: "$12", diet: ["veg"] },
        { name: { en: "Baked cheesecake", zh: "烤芝士蛋糕" }, text: { en: "Biscuit crumb, vanilla ice cream", zh: "饼干碎、香草冰淇淋" }, price: "$11", diet: ["veg"] },
        { name: { en: "Red berry sorbet", zh: "红莓雪葩" }, text: { en: "White chocolate, berries, crushed cocoa", zh: "白巧克力、鲜莓、可可碎" }, price: "$10", diet: ["veg", "gf"] },
      ] },
      { id: "drinks", name: { en: "Drinks", zh: "酒水" }, items: [
        { name: { en: "House wine", zh: "招牌葡萄酒" }, text: { en: "Red or white, by the glass", zh: "红或白，按杯" }, price: "$11", diet: [] },
        { name: { en: "Red berry spritz", zh: "红莓气泡鸡尾酒" }, text: { en: "Gin, red berries, soda", zh: "金酒、红莓、苏打水" }, price: "$13", diet: [] },
        { name: { en: "Local draft beer", zh: "本地生啤" }, text: { en: "Pale ale or lager, 16 oz", zh: "淡色艾尔或拉格，约 470 毫升" }, price: "$7", diet: [] },
        { name: { en: "Apple and ginger fizz", zh: "苹果姜汁气泡饮" }, text: { en: "Pressed apple, fresh ginger, soda", zh: "鲜榨苹果、鲜姜、苏打水" }, price: "$6", diet: ["free"] },
      ] },
    ],
    allergyTitle: { en: "Allergies and children", zh: "过敏与儿童" },
    allergy: { en: "Tell us about allergies when you book. Our kitchen handles nuts, fish, shellfish, milk and gluten. Children can have half a main for half the price.", zh: "如有过敏，请在预订时告诉我们。厨房会接触坚果、鱼类、贝类、牛奶和麸质。儿童可点半份主菜，价格减半。" },
  },
  gallery: {
    title: { en: "A look at the food", zh: "看看菜品" },
    items: [
      { en: "Mussels and clams", zh: "青口与蛤蜊" },
      { en: "Grilled squid", zh: "炭烤鱿鱼" },
      { en: "Dark chocolate bark", zh: "黑巧克力脆片" },
      { en: "The grill", zh: "明火烤炉" },
      { en: "Salmon and asparagus", zh: "三文鱼配芦笋" },
      { en: "Sourdough", zh: "酸面包" },
      { en: "Stuffed chicken breast", zh: "酿鸡胸" },
      { en: "Tables set for Friday", zh: "周五晚餐开始前" },
      { en: "Goat cheese salad", zh: "山羊奶酪沙拉" },
      { en: "Red berry spritz", zh: "红莓气泡鸡尾酒" },
      { en: "Baked cheesecake", zh: "烤芝士蛋糕" },
      { en: "Red berry sorbet", zh: "红莓雪葩" },
    ],
  },
  events: {
    title: { en: "Groups and private dining", zh: "聚餐与包场" },
    text: { en: "Birthdays, work dinners and family gatherings. The set menu is a starter, a main and a dessert each.", zh: "适合生日、公司聚餐和家庭聚会。套餐每人含一道前菜、一道主菜和一份甜品。" },
    photoAlt: { en: "A long wooden table set for a group dinner with candles and glasses", zh: "为聚餐布置好的长木桌，摆着蜡烛和酒杯" },
    items: [
      { name: { en: "The long table", zh: "长桌" }, size: { en: "9 to 14 guests", zh: "9–14 位" }, price: { en: "$48 each, set menu", zh: "套餐每位 $48" } },
      { name: { en: "The back room", zh: "独立包间" }, size: { en: "10 to 24 guests", zh: "10–24 位" }, price: { en: "$55 each, set menu", zh: "套餐每位 $55" } },
      { name: { en: "The whole restaurant", zh: "全店包场" }, size: { en: "25 to 60 guests", zh: "25–60 位" }, price: { en: "from $3,200 a night", zh: "每晚 $3,200 起" } },
    ],
    ask: { en: "Ask about a group", zh: "咨询聚餐" },
  },
  reviews: {
    title: { en: "What guests say", zh: "客人怎么说" },
    note: { en: "Sample reviews with invented names. Replace them with real ones.", zh: "以下评价和姓名均为虚构示例，请换成真实评价。" },
    items: [
      { text: { en: "We came for the steak and now argue over who gets the last of the leeks. Our Thursday table is sorted for good.", zh: "本来是冲着牛排来的，现在全家抢最后一口炭烤大葱。周四的晚饭就定这儿了。" }, name: { en: "Hannah P.", zh: "汉娜" }, job: { en: "Dinner for two", zh: "两人晚餐" } },
      { text: { en: "Fourteen of us, two vegans and a nut allergy. Every plate arrived right, and all at once.", zh: "我们十四个人，两位纯素，一位坚果过敏。每盘都没上错，还是一起上的。" }, name: { en: "Marcus L.", zh: "马库斯" }, job: { en: "Birthday at the long table", zh: "长桌生日聚餐" } },
      { text: { en: "Easy to park, high chair ready, and my son finished his salmon. That never happens.", zh: "停车方便，儿童椅也备好了，儿子把三文鱼吃得一干二净，真是头一回。" }, name: { en: "Yemi A.", zh: "叶米" }, job: { en: "Sunday family dinner", zh: "周日家庭晚餐" } },
    ],
  },
  faq: {
    title: { en: "Common questions", zh: "常见问题" },
    text: { en: "Not here? Call us from 10 am on any day we are open.", zh: "没找到答案？营业日上午 10 点起可以来电。" },
    items: [
      { q: { en: "Do I need to book?", zh: "需要预订吗？" }, a: { en: "It is best to on Friday and Saturday. On other nights there is usually a table, and the seats at the bar are always first come, first served.", zh: "周五、周六最好先预订。其他晚上一般有空位，吧台座位不接受预订，先到先坐。" } },
      { q: { en: "Can you cook for allergies and special diets?", zh: "过敏或有忌口怎么办？" }, a: { en: "Yes. Vegetarian, vegan and gluten free dishes are marked on the menu. Tell us about an allergy when you book and the chef will go through the menu with you.", zh: "可以。菜单上标明了素食、纯素和无麸质菜品。预订时告诉我们过敏情况，主厨会和您逐道确认。" } },
      { q: { en: "Are children welcome?", zh: "可以带孩子吗？" }, a: { en: "Yes, all evening. We have high chairs, and children can have half a main for half the price.", zh: "欢迎，整晚都可以。店里有儿童椅，孩子可以点半份主菜，价格减半。" } },
      { q: { en: "Is there step-free access?", zh: "轮椅方便进出吗？" }, a: { en: "Yes. The front door, the dining room and one restroom are all on street level.", zh: "方便。正门、大堂和一间洗手间都在一楼，没有台阶。" } },
      { q: { en: "Can we bring our own cake or wine?", zh: "可以自带蛋糕或酒吗？" }, a: { en: "Cakes are welcome at no charge. Wine is $20 a bottle to open and serve.", zh: "自带蛋糕不收费。自带葡萄酒开瓶费每瓶 $20。" } },
      { q: { en: "How do I change or cancel?", zh: "怎么改期或取消？" }, a: { en: "Call us by noon on the day, free of charge. For groups of 9 or more, please give us three days.", zh: "当天中午 12 点前来电即可，不收费。9 位以上的聚餐请提前三天。" } },
    ],
  },
  visit: {
    title: { en: "Find us", zh: "地址与时间" },
    addressLabel: { en: "Address", zh: "地址" },
    street: { en: "214 Alder Street, Ashby Hill", zh: "阿什比山奥尔德街 214 号" },
    way: { en: "On the corner of Cooper Lane, opposite the library.", zh: "在库珀巷路口，图书馆对面。" },
    parkingLabel: { en: "Parking", zh: "停车" },
    parking: { en: "Free behind the restaurant, enter from Cooper Lane. Bus 14 stops at the door.", zh: "餐厅后面免费停车，从库珀巷进。14 路公交车就停在门口。" },
    hoursLabel: { en: "Hours", zh: "营业时间" },
    hours: [
      { day: { en: "Tuesday to Thursday", zh: "周二至周四" }, time: { en: "5 pm to 10 pm", zh: "17:00–22:00" } },
      { day: { en: "Friday and Saturday", zh: "周五、周六" }, time: { en: "5 pm to 11 pm", zh: "17:00–23:00" } },
      { day: { en: "Sunday", zh: "周日" }, time: { en: "4 pm to 9 pm", zh: "16:00–21:00" } },
      { day: { en: "Monday", zh: "周一" }, time: { en: "Closed", zh: "休息" } },
    ],
    contactLabel: { en: "Contact", zh: "联系方式" },
    email: { en: "Email us", zh: "发邮件给我们" },
    map: { en: "Directions", zh: "查看路线" },
  },
  book: {
    closedDays: [1],
    title: { en: "Book a table", zh: "预订座位" },
    text: { en: "Send this and we call back the same day to confirm. For tonight, please call.", zh: "提交后我们当天回电确认。想订今晚的座位，请直接打电话。" },
    kind: { en: "What would you like to book?", zh: "想预订什么？" },
    kinds: [
      { name: { en: "A table, 1 to 8 guests", zh: "普通餐桌，1–8 位" }, min: 1, max: 8 },
      { name: { en: "The long table, 9 to 14 guests", zh: "长桌，9–14 位" }, min: 9, max: 14 },
      { name: { en: "The back room, 10 to 24 guests", zh: "独立包间，10–24 位" }, min: 10, max: 24 },
      { name: { en: "The whole restaurant, 25 to 60 guests", zh: "全店包场，25–60 位" }, min: 25, max: 60 },
    ],
    day: { en: "Day", zh: "日期" },
    time: { en: "Time", zh: "时间" },
    chooseTime: { en: "Choose", zh: "请选择" },
    times: [
      { en: "5:00 pm", zh: "17:00" },
      { en: "5:30 pm", zh: "17:30" },
      { en: "6:00 pm", zh: "18:00" },
      { en: "6:30 pm", zh: "18:30" },
      { en: "7:00 pm", zh: "19:00" },
      { en: "7:30 pm", zh: "19:30" },
      { en: "8:00 pm", zh: "20:00" },
    ],
    guests: { en: "Guests", zh: "人数" },
    name: { en: "Your name", zh: "姓名" },
    phone: { en: "Phone", zh: "电话" },
    note: { en: "Allergies or requests (optional)", zh: "过敏或其他要求（选填）" },
    dayError: { en: "Choose a day from tomorrow on. We are closed on Mondays.", zh: "请选明天或以后的日期，周一休息。" },
    timeError: { en: "Please choose a time.", zh: "请选择时间。" },
    guestsError: { en: "Enter a number that fits the booking above.", zh: "人数要和上面选的类型相符。" },
    nameError: { en: "Please enter your name.", zh: "请填写姓名。" },
    phoneError: { en: "Enter a phone number with at least 7 digits.", zh: "请填写至少 7 位的电话号码。" },
    send: { en: "Request this booking", zh: "提交预订" },
    doneTitle: { en: "Your request looks good", zh: "信息填写完整" },
    doneText: { en: "This is a sample form, so nothing was sent. Connect it to the restaurant's inbox before you go live. Until then, please call to book.", zh: "这是示例表单，内容没有发送。上线前请接到餐厅的收件箱，在那之前请打电话预订。" },
    again: { en: "Edit my request", zh: "返回修改" },
  },
  footer: {
    text: { en: "Neighborhood restaurant in Ashby Hill. Dinner cooked over fire, Tuesday to Sunday.", zh: "阿什比山的街坊餐厅，周二至周日供应明火现烤的晚餐。" },
    rights: { en: "© 2026 {brand}. Sample content: replace names, dishes, prices and photos with your own.", zh: "© 2026 {brand}。示例内容，请换成您自己的姓名、菜品、价格和照片。" },
  },
};

const CSS = `
@import url("https://fonts.googleapis.com/css2?family=Jost:wght@400;500;700&family=Noto+Sans+SC:wght@400;500;700&display=swap");
.kk, .kk * { box-sizing: border-box; margin: 0; padding: 0; }
html { -webkit-text-size-adjust: 100%; scroll-padding-top: 124px; }
html, body { overflow-x: clip; }
html:has(.bar.open) { overflow: hidden; }
body { margin: 0; background: #f7f7f7; }
.kk { --text: color-mix(in srgb, var(--ink) 80%, transparent); --pale: color-mix(in srgb, var(--white) 80%, transparent); --line: color-mix(in srgb, var(--ink) 18%, transparent); --line-dark: color-mix(in srgb, var(--white) 22%, transparent); background: var(--paper); color: var(--text); font: 400 18px/1.6 "Jost", "Noto Sans SC", sans-serif; -webkit-font-smoothing: antialiased; text-wrap: pretty; }
.kk a { color: inherit; text-decoration: none; }
.kk ul { list-style: none; }
.kk img { display: block; width: 100%; height: 100%; object-fit: cover; }
.kk button, .kk input, .kk select, .kk textarea { font: inherit; color: inherit; }
.kk button { border: 0; background: none; cursor: pointer; }
.kk svg { flex: none; }
.kk b, .kk strong { font-weight: 500; }
.kk [hidden] { display: none !important; }
.kk :focus-visible { outline: 3px solid var(--rust); outline-offset: 3px; }
.hero :focus-visible, .menu :focus-visible, .reviews :focus-visible, .foot :focus-visible { outline-color: var(--gold); }
.wrap { width: calc(100% - 80px); max-width: 960px; margin: 0 auto; }
.kk h1, .kk h2 { font-weight: 700; text-transform: uppercase; letter-spacing: -.01em; text-wrap: balance; }
.kk h1 { font-size: 60px; line-height: 1.06; }
.kk h2 { font-size: 32px; line-height: 1.2; color: var(--ink); }
.kk h3 { font-size: 22px; line-height: 1.3; font-weight: 700; color: var(--ink); }
.photo { overflow: hidden; }
.photo img { transition: transform .5s; }
.photo:hover img { transform: scale(1.02); }
.note { font-size: 16px; line-height: 1.5; }

.kk .btn { display: inline-flex; align-items: center; justify-content: center; gap: 10px; height: 56px; padding: 0 28px; border-radius: 3px; font-size: 15px; font-weight: 500; line-height: 1; letter-spacing: .1em; text-transform: uppercase; white-space: nowrap; transition: transform .2s, background-color .2s; }
.kk .btn:hover { transform: translateY(-2px); }
.kk .btn-white { background: var(--white); color: var(--ink); }
.kk .btn-white:hover { background: var(--gold); }
.kk .btn-dark { background: var(--dark); color: var(--white); }
.kk .btn-dark:hover { background: var(--rust); }
.kk .btn-line { border: 1px solid currentColor; letter-spacing: .04em; }
.acts { display: flex; flex-wrap: wrap; gap: 12px; }

.bar { position: sticky; z-index: 10; top: 0; background: var(--white); color: var(--ink); }
.bar-row { display: grid; grid-template-columns: 1fr auto 1fr; grid-template-rows: 28px 52px; align-items: center; gap: 6px 24px; height: 124px; padding: 0 40px; align-content: center; }
.links { grid-row: 1 / span 2; justify-self: start; display: grid; grid-template-columns: repeat(3, auto); gap: 0 26px; font-size: 15px; font-weight: 500; white-space: nowrap; }
.links a { padding: 3px 0; }
.links a, .where a, .foot a:not(.btn), .info p a, .more { transition: color .2s; }
.links a:hover, .where a:hover, .info p a:hover { color: var(--rust); }
.foot a:not(.btn):hover, .more:hover { color: var(--gold); }
.logo { grid-column: 2; grid-row: 1 / span 2; display: flex; flex-direction: column; align-items: center; gap: 6px; }
.logo span { font-size: 17px; font-weight: 700; line-height: 1; letter-spacing: .08em; text-transform: uppercase; white-space: nowrap; }
.lang { grid-column: 3; grid-row: 1; justify-self: end; display: flex; gap: 4px; margin-right: -8px; }
.lang button { min-width: 40px; height: 28px; padding: 0 8px; font-size: 14px; font-weight: 500; white-space: nowrap; color: var(--text); }
.lang button[aria-pressed="true"] { color: var(--ink); text-decoration: underline; text-decoration-thickness: 2px; text-underline-offset: 5px; }
.tools { grid-column: 3; grid-row: 2; justify-self: end; display: flex; align-items: center; gap: 22px; }
.where { text-align: right; font-size: 15px; line-height: 1.5; white-space: nowrap; }
.where a { display: block; }
.where a:first-child { font-weight: 700; font-size: 17px; }
.kk .bar .tools .btn { height: 52px; padding: 0 22px; font-size: 14px; }
.menu-button { display: none; width: 44px; height: 44px; align-items: center; justify-content: center; }
.menu-button .lucide-x, .bar.open .menu-button .lucide-menu { display: none; }
.bar.open .menu-button .lucide-x { display: block; }
.panel { display: none; }
@keyframes appear { from { opacity: 0; } }

.hero, .menu, .reviews, .foot { background: var(--ink); color: var(--pale); }
.kk .hero h1, .menu h2, .reviews h2, .foot h2, .kk .hero .btn-line, .foot .logo { color: var(--white); }
.hero, .reviews { position: relative; display: flex; align-items: center; }
.hero { min-height: max(560px, calc(100vh - 124px)); min-height: max(560px, calc(100svh - 124px)); }
.kk .side-photo { position: absolute; top: 0; right: 0; width: 60%; height: 100%; -webkit-mask-image: linear-gradient(90deg, transparent, #000 34%); mask-image: linear-gradient(90deg, transparent, #000 34%); }
.hero .wrap, .reviews .wrap { position: relative; }
.kk .hero .btn-line { padding: 0 20px; }
.hero-text { width: 450px; padding: 56px 0; }
.hero-text > p { max-width: 400px; margin: 22px 0 30px; font-size: 20px; line-height: 1.5; }
.more { display: inline-flex; align-items: center; gap: 8px; min-height: 44px; margin-top: 18px; font-weight: 500; color: var(--white); }
.more span { text-decoration: underline; text-decoration-thickness: 1px; text-underline-offset: 6px; }

.kitchen { padding: 112px 0; }
.kitchen .wrap { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 64px; align-items: center; }
.kitchen h2 + p { margin-top: 24px; }
.kitchen p + p { margin-top: 18px; }
.kitchen .name { font-weight: 700; color: var(--ink); }
.kitchen .note { margin-top: 4px; }
.pair { position: relative; height: 560px; }
.pair .photo { position: absolute; }
.pair .photo:first-child { right: 0; top: 0; width: 80%; height: 440px; }
.pair .photo:last-child { left: 0; bottom: 0; width: 52%; height: 250px; border: 10px solid var(--paper); border-left: 0; border-bottom: 0; }

.room { height: 640px; }
.room img { object-position: 50% 60%; }

.menu { padding: 112px 0; }
.intro { max-width: 620px; }
.intro p { margin-top: 12px; }
.courses { columns: 2; column-gap: 80px; margin-top: 48px; }
.course { break-inside: avoid; }
.course + .course { margin-top: 60px; }
.kk .course h3 { padding-bottom: 12px; border-bottom: 1px solid var(--line-dark); font-size: 24px; color: var(--gold); }
.course li { padding-top: 21px; }
.dish { display: flex; justify-content: space-between; gap: 20px; }
.course h4, .course strong { font-size: 20px; line-height: 1.35; font-weight: 700; color: var(--white); }
.course strong { font-variant-numeric: tabular-nums; }
.course li p { font-size: 17px; line-height: 1.45; }
.course .diet { font-size: 15px; color: var(--gold); }
.diet span { white-space: nowrap; }
.diet span + span::before { content: "/"; margin: 0 8px; opacity: .6; }
.course.end p { margin: 14px 0 24px; }

.photos { padding: 104px 40px 84px; }
.grid { columns: 4; column-gap: 20px; margin-top: 32px; }
.grid figure { break-inside: avoid; padding-bottom: 20px; }
.grid .photo { aspect-ratio: 4 / 5; }
.grid figcaption { padding-top: 8px; font-size: 16px; line-height: 1.4; font-weight: 500; color: var(--ink); }

.groups { padding: 20px 0 112px; }
.groups .wrap { display: flex; align-items: center; gap: 64px; }
.groups .photo { flex: none; width: 380px; height: 480px; }
.groups .wrap > div:last-child { flex: 1; min-width: 0; }
.groups h2 + p { margin-top: 14px; }
.groups ul { margin: 22px 0 32px; border-top: 1px solid var(--line); }
.groups li { display: flex; flex-wrap: wrap; justify-content: space-between; column-gap: 20px; padding: 13px 0 14px; border-bottom: 1px solid var(--line); line-height: 1.45; }
.groups li h3 { width: 100%; font-size: 20px; }
.groups li strong { color: var(--ink); }

.reviews { padding: 140px 0; }
.quotes { width: 500px; }
.quotes .note { margin-top: 10px; }
.quotes figure { margin-top: 48px; }
.quotes blockquote { font-size: 24px; line-height: 1.5; color: var(--white); }
.quotes figcaption { margin-top: 10px; font-size: 16px; }
.quotes figcaption b { margin-right: 10px; color: var(--gold); }
.quotes .btn { margin-top: 52px; }

.faq { padding: 112px 0 0; }
.faq .wrap { display: flex; gap: 64px; align-items: flex-start; }
.faq .wrap > div:first-child { flex: none; width: 270px; }
.faq .wrap > div:first-child p { margin: 14px 0 24px; }
.faq .wrap > div:last-child { flex: 1; min-width: 0; }
.faq details { border-bottom: 1px solid var(--line); }
.faq details:first-child { border-top: 1px solid var(--line); }
.faq summary { display: flex; align-items: center; justify-content: space-between; gap: 20px; min-height: 64px; padding: 12px 0; font-size: 20px; font-weight: 500; line-height: 1.35; color: var(--ink); cursor: pointer; list-style: none; }
.faq summary::-webkit-details-marker { display: none; }
.faq summary svg { color: var(--rust); transition: transform .3s; }
.faq details[open] summary svg { transform: rotate(45deg); }
.faq details p { padding: 0 40px 22px 0; }

.visit { padding: 112px 0; }
.visit .wrap { display: flex; gap: 64px; align-items: flex-start; }
.info { flex: 1; min-width: 0; }
.info h3 { margin: 26px 0 4px; }
.info p a { text-decoration: underline; text-decoration-thickness: 1px; text-underline-offset: 5px; }
.info .btn { margin-top: 28px; color: var(--ink); }
.kk dl div { display: flex; justify-content: space-between; gap: 16px; padding: 3px 0; }
.kk dd { white-space: nowrap; }
.info dl { max-width: 350px; }
.sheet { flex: none; width: 520px; padding: 36px; background: var(--white); border: 1px solid var(--line); border-radius: 3px; }
.sheet form { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 18px 16px; }
.full { grid-column: 1 / -1; }
.sheet h2 + p { margin-top: 8px; }
.sheet label { display: block; margin-bottom: 6px; font-size: 16px; font-weight: 500; line-height: 1.35; color: var(--ink); }
.sheet input, .sheet select, .sheet textarea { display: block; width: 100%; min-width: 0; height: 52px; padding: 0 14px; border: 1px solid color-mix(in srgb, var(--ink) 55%, transparent); border-radius: 3px; background: var(--white); color: var(--ink); font-size: 17px; }
#book { scroll-margin-top: 24px; }
.sheet select { appearance: none; -webkit-appearance: none; padding-right: 36px; background-image: linear-gradient(45deg, transparent 50%, var(--ink) 50%), linear-gradient(135deg, var(--ink) 50%, transparent 50%); background-position: right 20px center, right 14px center; background-size: 6px 6px; background-repeat: no-repeat; }
.sheet textarea { height: 78px; padding: 10px 14px; line-height: 1.5; resize: vertical; }
.sheet [aria-invalid="true"] { border: 2px solid #b3261e; }
.error { margin-top: 6px; font-size: 15px; line-height: 1.4; font-weight: 500; color: #a01c15; }
.done { padding: 24px 0; color: var(--ink); }
.done > svg { color: var(--rust); }
.done h2 { margin-top: 16px; }
.done p { margin: 12px 0 24px; color: var(--text); }
.done > button { display: block; min-height: 44px; margin-top: 12px; font-weight: 500; text-decoration: underline; text-underline-offset: 5px; }

.foot { padding: 72px 0 36px; font-size: 16px; }
.foot .wrap { display: flex; flex-wrap: wrap; justify-content: space-between; gap: 32px 48px; }
.foot .wrap > div:first-child { width: 230px; }
.foot .logo { align-items: flex-start; justify-self: start; }
.foot .logo + p { margin-top: 14px; }
.foot .wrap > div:nth-child(2) { width: 290px; }
.foot dl { margin-top: 10px; }
.foot ul a, .foot .wrap > div:nth-child(2) a { display: inline-block; padding: 2px 0; }
.foot .legal { width: 100%; padding-top: 20px; border-top: 1px solid var(--line-dark); font-size: 15px; }

.reviews .side-photo { width: 52%; }
@media (max-width: 1099px) {
  html { scroll-padding-top: 88px; }
  .bar-row { grid-template-columns: 1fr auto 1fr; grid-template-rows: auto; height: 88px; padding: 0 40px; }
  .links, .where { display: none; }
  .logo, .lang, .tools { grid-row: 1; }
  .lang { grid-column: 1; justify-self: start; margin: 0 0 0 -8px; }
  .lang button { height: 44px; }
  .logo { justify-self: center; gap: 5px; }
  .logo svg { width: 40px; height: 40px; }
  .logo span { font-size: 15px; }
  .foot .logo span { font-size: 17px; }
  .tools { grid-column: 3; justify-self: end; gap: 8px; }
  .menu-button { display: flex; margin-right: -8px; }
  .kk .bar .tools .btn { height: 48px; }
  .bar.open .panel { display: flex; flex-direction: column; position: absolute; left: 0; right: 0; top: 100%; height: calc(100vh - 88px); height: calc(100dvh - 88px); overflow-y: auto; padding: 8px 40px 32px; background: var(--white); border-top: 1px solid var(--line); animation: appear .2s; }
  .panel > a { padding: 11px 0; border-bottom: 1px solid var(--line); font-size: 21px; font-weight: 500; line-height: 1.35; }
  .panel .acts { margin-top: 24px; }
  .hero { min-height: max(560px, calc(100vh - 88px)); min-height: max(560px, calc(100svh - 88px)); }
  .kitchen .wrap, .groups .wrap, .faq .wrap, .visit .wrap { gap: 48px; }
  .grid { columns: 3; }
}
@media (max-width: 899px) {
  .kk h1 { font-size: 48px; }
  .hero-text { width: 350px; }
  .kk .side-photo { width: 52%; object-position: 46% 50%; }
  .room { height: 440px; }
  .courses { column-gap: 48px; }
  .groups .photo { width: 280px; }
  .quotes { width: 420px; }
  .faq .wrap, .visit .wrap { flex-direction: column; }
  .faq .wrap > div:first-child, .faq .wrap > div:last-child, .info, .sheet { width: 100%; }
  .info dl { max-width: 420px; }
}
@media (max-width: 699px) {
  html { scroll-padding-top: 80px; }
  .wrap { width: calc(100% - 40px); }
  .bar-row { grid-template-columns: auto 1fr auto; height: 80px; padding: 0 16px 0 20px; gap: 4px; }
  .bar .logo { grid-column: 1; justify-self: start; }
  .lang { grid-column: 2; justify-self: center; margin-left: 0; gap: 0; }
  .lang button { min-width: 32px; padding: 0 5px; }
  .logo { gap: 4px; }
  .logo svg { width: 32px; height: 32px; }
  .logo span { max-width: 80px; font-size: 13px; line-height: 1.05; letter-spacing: .06em; text-align: center; white-space: normal; }
  .foot .logo span { max-width: none; font-size: 17px; }
  .foot .logo svg { width: 44px; height: 44px; }
  .tools { gap: 2px; }
  .kk .bar .tools .btn { height: 44px; padding: 0 11px; font-size: 13px; letter-spacing: .03em; }
  .bar.open .panel { height: calc(100vh - 80px); height: calc(100dvh - 80px); padding: 4px 20px 24px; }
  .panel .acts { margin-top: 20px; }
  .acts { flex-direction: column; }
  .hero, .reviews { display: block; }
  .kk .side-photo { position: static; width: 100%; height: 320px; object-position: 50% 45%; -webkit-mask-image: none; mask-image: none; }
  .hero { min-height: 0; }
  .hero-text { width: auto; padding: 26px 0 26px; }
  .kk h1 { font-size: 36px; }
  .hero-text > p { max-width: none; margin: 10px 0 20px; font-size: 18px; }
  .more { margin-top: 8px; }
  .kk h2 { font-size: 28px; }
  .kitchen, .menu, .visit { padding: 72px 0; }
  .kitchen .wrap { grid-template-columns: minmax(0, 1fr); gap: 36px; }
  .pair { height: 460px; }
  .pair .photo:first-child { height: 370px; }
  .pair .photo:last-child { height: 200px; }
  .room { height: 300px; }
  .courses { columns: 1; margin-top: 24px; }
  .photos { padding: 72px 20px 52px; }
  .grid { columns: 2; column-gap: 14px; margin-top: 24px; }
  .grid figure { padding-bottom: 16px; }
  .groups { padding: 0 0 72px; }
  .groups .wrap { flex-direction: column; align-items: stretch; gap: 28px; }
  .groups .photo { width: 100%; height: 320px; }
  .reviews { padding: 0 0 72px; }
  .quotes { width: auto; padding-top: 44px; }
  .quotes blockquote { font-size: 21px; }
  .faq { padding-top: 72px; }
  .faq .wrap, .visit .wrap { gap: 32px; }
  .faq summary { font-size: 19px; }
  .faq details p { padding-right: 24px; }
  .sheet { padding: 26px 18px; }
  .foot .wrap { flex-direction: column; gap: 28px; }
  .foot .wrap > div:nth-child(2) { width: 100%; }
  .foot ul { columns: 2; }
  .foot ul a { padding: 6px 0; }
}
@media (max-width: 379px) { .kk h1 { font-size: 33px; } .bar-row { padding: 0 12px 0 14px; } .logo span { font-size: 12px; max-width: 72px; } .kk .bar .tools .btn { padding: 0 8px; font-size: 12px; } .sheet form { grid-template-columns: minmax(0, 1fr); } }
html[lang="zh-CN"] .kk { word-break: keep-all; overflow-wrap: anywhere; }
html[lang="zh-CN"] .kk :is(h1, h2, .btn) { letter-spacing: 0; }
html[lang="zh-CN"] .kk h1 { font-size: 52px; line-height: 1.3; }
html[lang="zh-CN"] .kk h2 { line-height: 1.35; }
html[lang="zh-CN"] .kk .quotes blockquote { font-size: 20px; line-height: 1.7; }
@media (max-width: 899px) { html[lang="zh-CN"] .kk h1 { font-size: 42px; } }
@media (max-width: 699px) { html[lang="zh-CN"] .kk h1 { font-size: 34px; } }
@media (prefers-reduced-motion: reduce) { .kk *, .kk *::before, .kk *::after { animation: none !important; transition: none !important; } }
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

/** CONTENT.colors as CSS variables: gold becomes --gold. */
function colorVars(): Record<string, string> {
  return Object.fromEntries(Object.entries(CONTENT.colors).map(([name, value]) => ["--" + name, value]));
}

const FIELDS = ["day", "time", "guests", "name", "phone"] as const;
type FieldName = (typeof FIELDS)[number];

/** Names of the fields that still need fixing, in form order. */
function checkBooking(form: HTMLFormElement): FieldName[] {
  const value = (name: string) => String(new FormData(form).get(name) ?? "").trim();
  const day = value("day"), guests = Number(value("guests"));
  const kind = CONTENT.book.kinds.find((item) => item.name.en === value("kind")) ?? CONTENT.book.kinds[0];
  const wrong: Record<FieldName, boolean> = {
    day: !day || new Date(day + "T00:00") < new Date() || CONTENT.book.closedDays.includes(new Date(day + "T12:00").getDay()),
    time: !value("time"),
    guests: !Number.isInteger(guests) || guests < kind.min || guests > kind.max,
    name: !value("name"),
    phone: value("phone").replace(/\D/g, "").length < 7,
  };
  return FIELDS.filter((name) => wrong[name]);
}

/** Sets the booking type when a visitor arrives from a "Book a table" or group button. */
function chooseKind(value: string): void {
  const select = document.getElementById("book-kind");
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
  return (
    <a className="logo" href="#top">
      <svg width="44" height="44" viewBox="0 0 44 44" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><circle cx="22" cy="22" r="20" /><path d="M22 34c-6 0-9.5-3.8-9.5-8.8 0-4.4 2.8-6.6 4.6-9.4.5 2.2 1.5 3.4 3 4.2-.6-4 .8-7.6 4-10 .2 4.4 7.4 8 7.4 15 0 5.4-3.9 9-9.5 9Z" /><path d="M22 34v-6" /></svg>
      <span>{t(CONTENT.brand)}</span>
    </a>
  );
}

function BookButton({ look }: { look: "btn-white" | "btn-dark" }) {
  const t = useT();
  const kind = CONTENT.book.kinds[0].name.en;
  return <a className={`btn ${look}`} href="#book" onClick={() => chooseKind(kind)} data-kind={kind}>{t(CONTENT.nav.book)}</a>;
}

function CallButton({ look = "btn-line" }: { look?: "btn-line" | "btn-dark" }) {
  const t = useT();
  return <a className={`btn ${look}`} href={CONTENT.phoneLink}><Phone size={18} aria-hidden="true" /><span><span>{t(CONTENT.nav.call)}</span> <span>{t(CONTENT.phone)}</span></span></a>;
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
      <div className="bar-row">
        <nav className="links" aria-label={t(c.label)}>
          <a href="#menu">{t(c.food)}</a>
          <a href="#desserts">{t(c.desserts)}</a>
          <a href="#drinks">{t(c.drinks)}</a>
          <a href="#kitchen">{t(c.kitchen)}</a>
          <a href="#photos">{t(c.photos)}</a>
          <a href="#groups">{t(c.events)}</a>
          <a href="#reviews">{t(c.reviews)}</a>
          <a href="#questions">{t(c.questions)}</a>
          <a href="#visit">{t(c.visit)}</a>
        </nav>
        <div className="lang" role="group" aria-label={t(c.language)}>
          <button type="button" data-lang="en" aria-pressed={lang === "en"} onClick={() => setLang("en")}>EN</button>
          <button type="button" data-lang="zh" aria-pressed={lang === "zh"} onClick={() => setLang("zh")}>中文</button>
        </div>
        <Logo />
        <div className="tools">
          <div className="where">
            <a href={CONTENT.phoneLink}>{t(CONTENT.phone)}</a>
            <a href="#visit">{t(CONTENT.visit.street)}</a>
          </div>
          <BookButton look="btn-dark" />
          <button type="button" className="menu-button" data-menu aria-label={t(c.menu)} aria-controls="site-menu" aria-expanded={open} onClick={() => setOpen(!open)}>
            <Menu size={28} aria-hidden="true" /><X size={28} aria-hidden="true" />
          </button>
        </div>
      </div>
      <div className="panel" id="site-menu" onClick={() => setOpen(false)} data-panel>
        <a href="#menu">{t(c.food)}</a>
        <a href="#desserts">{t(c.desserts)}</a>
        <a href="#drinks">{t(c.drinks)}</a>
        <a href="#kitchen">{t(c.kitchen)}</a>
        <a href="#photos">{t(c.photos)}</a>
        <a href="#groups">{t(c.events)}</a>
        <a href="#reviews">{t(c.reviews)}</a>
        <a href="#questions">{t(c.questions)}</a>
        <a href="#visit">{t(c.visit)}</a>
        <div className="acts"><BookButton look="btn-dark" /><CallButton /></div>
      </div>
    </header>
  );
}

function Hero() {
  const t = useT();
  const c = CONTENT.hero;
  return (
    <section className="hero" id="top">
      <img className="side-photo" src={CONTENT.photos.hero} data-photo="hero" alt={t(c.photoAlt)} fetchPriority="high" />
      <div className="wrap">
        <div className="hero-text">
          <h1>{t(c.title)}</h1>
          <p>{t(c.text)}</p>
          <div className="acts"><BookButton look="btn-white" /><CallButton /></div>
          <a className="more" href="#menu"><span>{t(CONTENT.nav.see)}</span><ArrowDown size={18} aria-hidden="true" /></a>
        </div>
      </div>
    </section>
  );
}

function Kitchen() {
  const t = useT();
  const c = CONTENT.kitchen;
  return (
    <section className="kitchen" id="kitchen">
      <div className="wrap">
        <div>
          <h2>{t(c.title)}</h2>
          {c.text.map((line, i) => <p key={i}>{t(line)}</p>)}
          <p className="name">{t(c.name)}</p>
          <p className="note">{t(c.note)}</p>
        </div>
        <div className="pair">
          <div className="photo"><img src={CONTENT.photos.chef} data-photo="chef" alt={t(c.chefAlt)} loading="lazy" /></div>
          <div className="photo"><img src={CONTENT.photos.cook} data-photo="cook" alt={t(c.cookAlt)} loading="lazy" /></div>
        </div>
      </div>
    </section>
  );
}

function Room() {
  const t = useT();
  return <section className="room"><img src={CONTENT.photos.room} data-photo="room" alt={t(CONTENT.room.alt)} loading="lazy" /></section>;
}

function FoodMenu() {
  const t = useT();
  const c = CONTENT.menu;
  return (
    <section className="menu" id="menu">
      <div className="wrap">
        <div className="intro"><h2>{t(c.title)}</h2><p>{t(c.text)}</p></div>
        <div className="courses">
          {c.groups.map((group) => (
            <div className="course" id={group.id} key={group.id}>
              <h3>{t(group.name)}</h3>
              <ul>
                {group.items.map((item, i) => (
                  <li key={i}>
                    <div className="dish"><h4>{t(item.name)}</h4><strong>{t(item.price)}</strong></div>
                    <p>{t(item.text)}</p>
                    {item.diet.length > 0 && <p className="diet">{item.diet.map((mark) => <span key={mark}>{t(c.diet[mark as keyof typeof c.diet])}</span>)}</p>}
                  </li>
                ))}
              </ul>
            </div>
          ))}
          <div className="course end"><h3>{t(c.allergyTitle)}</h3><p>{t(c.allergy)}</p><BookButton look="btn-white" /></div>
        </div>
      </div>
    </section>
  );
}

function Photos() {
  const t = useT();
  const c = CONTENT.photos;
  const g = CONTENT.gallery;
  return (
    <section className="photos" id="photos">
      <h2>{t(g.title)}</h2>
      <div className="grid">
        {g.items.map((item, i) => {
          const photo = `grid${i + 1}` as keyof typeof c;
          return <figure key={i}><div className="photo"><img src={c[photo]} data-photo={photo} alt="" loading="lazy" /></div><figcaption>{t(item)}</figcaption></figure>;
        })}
      </div>
    </section>
  );
}

function Groups() {
  const t = useT();
  const c = CONTENT.events;
  const kind = CONTENT.book.kinds[2].name.en;
  return (
    <section className="groups" id="groups">
      <div className="wrap">
        <div className="photo"><img src={CONTENT.photos.events} data-photo="events" alt={t(c.photoAlt)} loading="lazy" /></div>
        <div>
          <h2>{t(c.title)}</h2>
          <p>{t(c.text)}</p>
          <ul>{c.items.map((item, i) => <li key={i}><h3>{t(item.name)}</h3><span>{t(item.size)}</span><strong>{t(item.price)}</strong></li>)}</ul>
          <a className="btn btn-dark" href="#book" onClick={() => chooseKind(kind)} data-kind={kind}>{t(c.ask)}</a>
        </div>
      </div>
    </section>
  );
}

function Reviews() {
  const t = useT();
  const c = CONTENT.reviews;
  return (
    <section className="reviews" id="reviews">
      <img className="side-photo" src={CONTENT.photos.reviews} data-photo="reviews" alt="" loading="lazy" />
      <div className="wrap">
        <div className="quotes">
          <h2>{t(c.title)}</h2>
          <p className="note">{t(c.note)}</p>
          {c.items.map((item, i) => (
            <figure key={i}><blockquote>{t(item.text)}</blockquote><figcaption><b>{t(item.name)}</b> <span>{t(item.job)}</span></figcaption></figure>
          ))}
          <BookButton look="btn-white" />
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
        <div><h2>{t(c.title)}</h2><p>{t(c.text)}</p><CallButton look="btn-dark" /></div>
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
    <div className="sheet" id="book">
      <form ref={form} noValidate onSubmit={submit} hidden={done} data-form>
        <div className="full"><h2>{t(c.title)}</h2><p>{t(c.text)}</p></div>
        <div className="field full"><label htmlFor="book-kind">{t(c.kind)}</label><select id="book-kind" name="kind">{c.kinds.map((kind) => <option key={kind.min} value={kind.name.en}>{t(kind.name)}</option>)}</select></div>
        <div className="field full"><label htmlFor="book-day">{t(c.day)}</label><input {...props("day")} type="date" />{error("day", c.dayError)}</div>
        <div className="field"><label htmlFor="book-time">{t(c.time)}</label><select {...props("time")} defaultValue=""><option value="">{t(c.chooseTime)}</option>{c.times.map((time) => <option key={time.en} value={time.en}>{t(time)}</option>)}</select>{error("time", c.timeError)}</div>
        <div className="field"><label htmlFor="book-guests">{t(c.guests)}</label><input {...props("guests")} type="number" inputMode="numeric" min="1" />{error("guests", c.guestsError)}</div>
        <div className="field"><label htmlFor="book-name">{t(c.name)}</label><input {...props("name")} autoComplete="name" />{error("name", c.nameError)}</div>
        <div className="field"><label htmlFor="book-phone">{t(c.phone)}</label><input {...props("phone")} type="tel" autoComplete="tel" />{error("phone", c.phoneError)}</div>
        <div className="field full"><label htmlFor="book-note">{t(c.note)}</label><textarea id="book-note" name="note" rows={2} /></div>
        <button type="submit" className="btn btn-dark full">{t(c.send)}</button>
      </form>
      <div className="done" role="status" hidden={!done} data-done>
        <CircleCheck size={48} strokeWidth={1.5} aria-hidden="true" />
        <h2>{t(c.doneTitle)}</h2>
        <p>{t(c.doneText)}</p>
        <CallButton />
        <button type="button" onClick={() => setDone(false)} data-again>{t(c.again)}</button>
      </div>
    </div>
  );
}

function Hours() {
  const t = useT();
  return <dl>{CONTENT.visit.hours.map((line, i) => <div key={i}><dt>{t(line.day)}</dt><dd>{t(line.time)}</dd></div>)}</dl>;
}

function Visit() {
  const t = useT();
  const c = CONTENT.visit;
  return (
    <section className="visit" id="visit">
      <div className="wrap">
        <div className="info">
          <h2>{t(c.title)}</h2>
          <h3>{t(c.addressLabel)}</h3>
          <p>{t(c.street)}</p>
          <p>{t(c.way)}</p>
          <h3>{t(c.parkingLabel)}</h3>
          <p>{t(c.parking)}</p>
          <h3>{t(c.hoursLabel)}</h3>
          <Hours />
          <h3>{t(c.contactLabel)}</h3>
          <p><a href={CONTENT.phoneLink}>{t(CONTENT.phone)}</a></p>
          <p><a href={CONTENT.emailLink}>{t(c.email)}</a></p>
          <a className="btn btn-line" href={CONTENT.mapLink} data-map><MapPin size={18} aria-hidden="true" /><span>{t(c.map)}</span></a>
        </div>
        <BookingForm />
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
        <div>
          <Logo />
          <p>{t(c.text)}</p>
        </div>
        <div>
          <p>{t(CONTENT.visit.street)}</p>
          <p><a href={CONTENT.phoneLink}>{t(CONTENT.phone)}</a></p>
          <Hours />
        </div>
        <ul>
          <li><a href="#menu">{t(n.food)}</a></li>
          <li><a href="#kitchen">{t(n.kitchen)}</a></li>
          <li><a href="#photos">{t(n.photos)}</a></li>
          <li><a href="#groups">{t(n.events)}</a></li>
          <li><a href="#reviews">{t(n.reviews)}</a></li>
          <li><a href="#questions">{t(n.questions)}</a></li>
          <li><a href="#visit">{t(n.visit)}</a></li>
        </ul>
        <BookButton look="btn-white" />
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
      <div className="kk" style={colorVars() as CSSProperties}>
        <style>{CSS}</style>
        <Bar lang={lang} setLang={change} />
        <main>
          <Hero />
          <Kitchen />
          <Room />
          <FoodMenu />
          <Photos />
          <Groups />
          <Reviews />
          <Questions />
          <Visit />
        </main>
        <Footer />
      </div>
    </LangContext.Provider>
  );
}

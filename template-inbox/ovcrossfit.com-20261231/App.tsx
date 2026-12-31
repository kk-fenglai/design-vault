// Millrace Gym: a one-page site for a local independent gym or fitness studio. Needs React 18+ and lucide-react.
// Everything you will want to change is in CONTENT: name, phone, colors, photos, plans, prices, timetable and hours,
// with English (en) and Chinese (zh) side by side. The reviews, names, photos, prices and times are samples: use your own.
// The form checks its fields but sends nothing. Connect it to your inbox in BookingForm before you go live.

import { createContext, useContext, useEffect, useRef, useState } from "react";
import type { CSSProperties, FormEvent, ReactNode } from "react";
import { ArrowRight, Check, MapPin, Menu, Phone, Plus, X } from "lucide-react";

const CONTENT = {
  brand: "Millrace Gym",
  phone: "(503) 555-0178",
  phoneLink: "tel:+15035550178",
  email: "hello@millracegym.example",
  emailLink: "mailto:hello@millracegym.example",
  mapLink: "https://www.google.com/maps/search/?api=1&query=gym",
  colors: { ink: "#000000", white: "#ffffff", pale: "#efefef", accent: "#d8281d", accentDark: "#a81a11" },
  photos: {
    hero: "https://images.pexels.com/photos/39219657/pexels-photo-39219657.jpeg?auto=compress&cs=tinysrgb&w=1600",
    open: "https://images.pexels.com/photos/39219668/pexels-photo-39219668.jpeg?auto=compress&cs=tinysrgb&w=800&h=480&fit=crop",
    group: "https://images.pexels.com/photos/6740300/pexels-photo-6740300.jpeg?auto=compress&cs=tinysrgb&w=800&h=480&fit=crop",
    personal: "https://images.pexels.com/photos/39219676/pexels-photo-39219676.jpeg?auto=compress&cs=tinysrgb&w=800&h=480&fit=crop&crop=top",
    steps: "https://images.pexels.com/photos/4162451/pexels-photo-4162451.jpeg?auto=compress&cs=tinysrgb&w=1500",
    classes: "https://images.pexels.com/photos/6740305/pexels-photo-6740305.jpeg?auto=compress&cs=tinysrgb&w=1200&h=1140&fit=crop&crop=left",
    start: "https://images.pexels.com/photos/39219658/pexels-photo-39219658.jpeg?auto=compress&cs=tinysrgb&w=1100&h=640&fit=crop&crop=top",
    day: "https://images.pexels.com/photos/39219692/pexels-photo-39219692.jpeg?auto=compress&cs=tinysrgb&w=1100&h=560&fit=crop&crop=top",
    gym1: "https://images.pexels.com/photos/39219682/pexels-photo-39219682.jpeg?auto=compress&cs=tinysrgb&w=1200",
    gym2: "https://images.pexels.com/photos/16513601/pexels-photo-16513601.jpeg?auto=compress&cs=tinysrgb&w=700&h=520&fit=crop",
    gym3: "https://images.pexels.com/photos/39219654/pexels-photo-39219654.jpeg?auto=compress&cs=tinysrgb&w=700&h=520&fit=crop&crop=bottom",
    coach1: "https://images.pexels.com/photos/39219661/pexels-photo-39219661.jpeg?auto=compress&cs=tinysrgb&w=600&h=1000&fit=crop&crop=top",
    coach2: "https://images.pexels.com/photos/39219662/pexels-photo-39219662.jpeg?auto=compress&cs=tinysrgb&w=600&h=1000&fit=crop&crop=top",
    coach3: "https://images.pexels.com/photos/39219677/pexels-photo-39219677.jpeg?auto=compress&cs=tinysrgb&w=600&h=1500&fit=crop&crop=right",
    reviews: "https://images.pexels.com/photos/39219698/pexels-photo-39219698.jpeg?auto=compress&cs=tinysrgb&w=1500",
  },
  pageTitle: { en: "{brand} | Local gym and fitness studio in Eastmoor", zh: "{brand}｜东沼的社区健身房" },
  defaultLang: "en",
  nav: {
    label: { en: "Main", zh: "主导航" },
    menu: { en: "Menu", zh: "菜单" },
    language: { en: "Language", zh: "语言" },
    training: { en: "Training", zh: "训练方式" },
    timetable: { en: "Timetable", zh: "课程表" },
    prices: { en: "Prices", zh: "会员价格" },
    gym: { en: "The gym", zh: "场地器材" },
    coaches: { en: "Coaches", zh: "教练" },
    reviews: { en: "Reviews", zh: "会员评价" },
    questions: { en: "Questions", zh: "常见问题" },
    visit: { en: "Find us", zh: "地址时间" },
    book: { en: "Book a free trial", zh: "预约免费体验" },
    bookShort: { en: "Free trial", zh: "免费体验" },
    call: { en: "Call", zh: "致电" },
  },
  hero: {
    place: { en: "Local gym and fitness studio in Eastmoor", zh: "东沼的社区健身房" },
    title: { en: "Get strong with a coach beside you", zh: "有教练陪着，练得更踏实" },
    text: { en: "Open gym, small group classes and personal training at 40 Foundry Lane. Beginners are welcome every day.", zh: "铸造巷 40 号，有自由训练、小班课和私教，每天都欢迎新手。" },
    photoAlt: { en: "A man holds a barbell on his shoulders in a bright gym while a coach in a pink top watches", zh: "明亮的健身房里，一位男士扛着杠铃，穿粉色上衣的教练在旁边看着" },
  },
  training: {
    title: { en: "Three ways to train", zh: "三种训练方式" },
    lead: { en: "Pick one, or mix them as you go", zh: "选一种，或者搭配着练" },
    items: [
      { name: { en: "Open gym", zh: "自由训练" }, text: { en: "Racks, weights and floor space whenever we are open. A coach is on the floor if you need a hand.", zh: "营业时间内随时来练，深蹲架、哑铃和训练区都能用，场内有教练可以请教。" }, price: { en: "From $39 a month", zh: "每月 $39 起" }, alt: { en: "A woman works with heavy training ropes", zh: "一位女士在甩战绳" } },
      { name: { en: "Group classes", zh: "小班课" }, text: { en: "Fifty minutes, up to twelve people and one coach. Weights are set for you, not for the room.", zh: "每节 50 分钟，最多 12 人，重量由教练按各人情况定。" }, price: { en: "From $69 a month", zh: "每月 $69 起" }, alt: { en: "A coach kneels between two men who hold a plank", zh: "两位男士做平板支撑，教练跪在中间指导" } },
      { name: { en: "Personal training", zh: "私人教练" }, text: { en: "One coach, one plan and 45 minutes that are all yours. Good for a goal, or a return after injury.", zh: "一对一，45 分钟，按您的目标制定计划，也适合伤后恢复训练的人。" }, price: { en: "$55 a session", zh: "每节 $55" }, alt: { en: "A coach watches a woman do a leg raise on a mat", zh: "教练看着一位女士在垫子上做举腿" } },
    ],
  },
  steps: {
    title: { en: "Your first visit", zh: "第一次来怎么安排" },
    lead: { en: "One free visit, no fitness test", zh: "首次体验免费，不做体能测试" },
    items: [
      { name: { en: "1. Book a free trial", zh: "1. 预约免费体验" }, text: { en: "Choose a class, an open gym hour or a short tour. We call you back to agree a time.", zh: "选一节课、一小时自由训练，或只来参观。我们会回电和您约时间。" } },
      { name: { en: "2. Meet your coach", zh: "2. 和教练见面" }, text: { en: "Tell us about old injuries and what you want to change. We show you round and train together.", zh: "聊聊旧伤和想达到的目标，教练带您熟悉场地，再一起练一次。" } },
      { name: { en: "3. Pick a plan", zh: "3. 选一个方案" }, text: { en: "Join on the day, or go home and think about it. Every plan runs month to month.", zh: "可以当天加入，也可以回家想想。所有方案都按月付，不绑长约。" } },
    ],
  },
  classes: {
    title: { en: "Group classes", zh: "小班课" },
    lead: { en: "Four classes, every level", zh: "四种课，什么基础都能上" },
    items: [
      { name: { en: "Strength", zh: "力量训练" }, text: { en: "Squat, press and pull, a little heavier each week.", zh: "深蹲、推举和拉，每周加一点重量。" } },
      { name: { en: "Conditioning", zh: "体能训练" }, text: { en: "Short efforts with ropes, boxes and bodyweight.", zh: "战绳、跳箱和自重动作，练一阵歇一阵。" } },
      { name: { en: "Kettlebells", zh: "壶铃" }, text: { en: "Swings, carries and presses with one simple tool.", zh: "只用一只壶铃，练摆动、负重行走和推举。" } },
      { name: { en: "Mobility", zh: "灵活性训练" }, text: { en: "Slow, easy work for stiff hips, backs and shoulders.", zh: "动作慢、强度低，放松髋部、腰背和肩膀。" } },
    ],
    see: { en: "See the timetable", zh: "查看课程表" },
    photoAlt: { en: "Two people hold a plank facing each other", zh: "两个人面对面做平板支撑" },
  },
  visitors: {
    title: { en: "New, or just visiting?", zh: "第一次来？只是路过？" },
    items: [
      { name: { en: "Starter course", zh: "新手入门课" }, text: { en: "Four sessions with a coach, $79", zh: "教练带四节课，$79" }, alt: { en: "A coach watches a woman get ready to jump onto a box", zh: "一位女士准备跳上跳箱，教练在旁边看着" } },
      { name: { en: "Day pass", zh: "单日票" }, text: { en: "The gym floor or one class, $15", zh: "自由训练或任选一节课，$15" }, alt: { en: "A woman swings on gymnastic rings by a tall window", zh: "一位女士在高窗边练吊环" } },
    ],
  },
  timetable: {
    title: { en: "Class timetable", zh: "课程表" },
    lead: { en: "Fifty minutes each, twelve places a class", zh: "每节 50 分钟，每班 12 人" },
    text: { en: "Every class is open to beginners. The coach is named with each one.", zh: "所有课程都适合新手，每节课都写了带课教练。" },
    dayLabel: { en: "Day", zh: "日期" },
    classesLabel: { en: "Classes", zh: "课程" },
    days: [
      { day: { en: "Monday", zh: "周一" }, classes: [
        { time: { en: "6:00 am", zh: "06:00" }, name: { en: "Strength", zh: "力量训练" }, coach: "Tom" },
        { time: { en: "9:30 am", zh: "09:30" }, name: { en: "Mobility", zh: "灵活性训练" }, coach: "Beth" },
        { time: { en: "12:15 pm", zh: "12:15" }, name: { en: "Conditioning", zh: "体能训练" }, coach: "Nora" },
        { time: { en: "5:30 pm", zh: "17:30" }, name: { en: "Strength", zh: "力量训练" }, coach: "Tom" },
        { time: { en: "6:45 pm", zh: "18:45" }, name: { en: "Kettlebells", zh: "壶铃" }, coach: "Nora" },
      ] },
      { day: { en: "Tuesday", zh: "周二" }, classes: [
        { time: { en: "6:00 am", zh: "06:00" }, name: { en: "Conditioning", zh: "体能训练" }, coach: "Beth" },
        { time: { en: "9:30 am", zh: "09:30" }, name: { en: "Strength", zh: "力量训练" }, coach: "Tom" },
        { time: { en: "12:15 pm", zh: "12:15" }, name: { en: "Kettlebells", zh: "壶铃" }, coach: "Nora" },
        { time: { en: "5:30 pm", zh: "17:30" }, name: { en: "Conditioning", zh: "体能训练" }, coach: "Beth" },
        { time: { en: "6:45 pm", zh: "18:45" }, name: { en: "Mobility", zh: "灵活性训练" }, coach: "Beth" },
      ] },
      { day: { en: "Wednesday", zh: "周三" }, classes: [
        { time: { en: "6:00 am", zh: "06:00" }, name: { en: "Strength", zh: "力量训练" }, coach: "Tom" },
        { time: { en: "9:30 am", zh: "09:30" }, name: { en: "Kettlebells", zh: "壶铃" }, coach: "Nora" },
        { time: { en: "12:15 pm", zh: "12:15" }, name: { en: "Strength", zh: "力量训练" }, coach: "Tom" },
        { time: { en: "5:30 pm", zh: "17:30" }, name: { en: "Strength", zh: "力量训练" }, coach: "Nora" },
        { time: { en: "6:45 pm", zh: "18:45" }, name: { en: "Conditioning", zh: "体能训练" }, coach: "Beth" },
      ] },
      { day: { en: "Thursday", zh: "周四" }, classes: [
        { time: { en: "6:00 am", zh: "06:00" }, name: { en: "Conditioning", zh: "体能训练" }, coach: "Beth" },
        { time: { en: "9:30 am", zh: "09:30" }, name: { en: "Mobility", zh: "灵活性训练" }, coach: "Beth" },
        { time: { en: "12:15 pm", zh: "12:15" }, name: { en: "Conditioning", zh: "体能训练" }, coach: "Nora" },
        { time: { en: "5:30 pm", zh: "17:30" }, name: { en: "Kettlebells", zh: "壶铃" }, coach: "Nora" },
        { time: { en: "6:45 pm", zh: "18:45" }, name: { en: "Strength", zh: "力量训练" }, coach: "Tom" },
      ] },
      { day: { en: "Friday", zh: "周五" }, classes: [
        { time: { en: "6:00 am", zh: "06:00" }, name: { en: "Strength", zh: "力量训练" }, coach: "Tom" },
        { time: { en: "9:30 am", zh: "09:30" }, name: { en: "Conditioning", zh: "体能训练" }, coach: "Nora" },
        { time: { en: "12:15 pm", zh: "12:15" }, name: { en: "Mobility", zh: "灵活性训练" }, coach: "Beth" },
        { time: { en: "5:30 pm", zh: "17:30" }, name: { en: "Strength", zh: "力量训练" }, coach: "Tom" },
      ] },
      { day: { en: "Saturday", zh: "周六" }, classes: [
        { time: { en: "8:30 am", zh: "08:30" }, name: { en: "Strength", zh: "力量训练" }, coach: "Tom" },
        { time: { en: "10:00 am", zh: "10:00" }, name: { en: "Conditioning", zh: "体能训练" }, coach: "Beth" },
      ] },
      { day: { en: "Sunday", zh: "周日" }, classes: [
        { time: { en: "10:00 am", zh: "10:00" }, name: { en: "Mobility", zh: "灵活性训练" }, coach: "Beth" },
      ] },
    ],
  },
  prices: {
    title: { en: "Membership prices", zh: "会员价格" },
    lead: { en: "Month to month, no joining fee", zh: "按月付费，没有入会费" },
    items: [
      { name: { en: "Open Gym", zh: "自由训练" }, price: "$39", per: { en: "a month", zh: "每月" }, points: [{ en: "Gym floor in all opening hours", zh: "营业时间内随时使用训练区" }, { en: "A written plan to start with", zh: "一份书面入门计划" }, { en: "Showers and lockers", zh: "淋浴和储物柜" }], ask: { en: "Try Open Gym free", zh: "免费体验自由训练" } },
      { name: { en: "Open Gym + Classes", zh: "自由训练加小班课" }, price: "$69", per: { en: "a month", zh: "每月" }, points: [{ en: "Everything in Open Gym", zh: "包含自由训练的全部内容" }, { en: "All 27 classes a week", zh: "每周 27 节课随便上" }, { en: "Book up to seven days ahead", zh: "可提前七天约课" }], ask: { en: "Try a class free", zh: "免费体验小班课" } },
      { name: { en: "Coached", zh: "教练陪练" }, price: "$159", per: { en: "a month", zh: "每月" }, points: [{ en: "Everything in the other two plans", zh: "包含前两个方案的全部内容" }, { en: "Two personal sessions a month", zh: "每月两节私教课" }, { en: "Your plan reviewed every month", zh: "每月调整一次训练计划" }], ask: { en: "Meet a coach free", zh: "免费和教练见面" } },
    ],
    extrasTitle: { en: "Without a membership", zh: "不办会员也能来" },
    extras: [
      { name: { en: "Day pass, gym floor or one class", zh: "单日票，自由训练或一节课" }, price: "$15" },
      { name: { en: "Starter course, four sessions", zh: "新手入门课，四节" }, price: "$79" },
      { name: { en: "Personal training, 45 minutes", zh: "私教课，45 分钟" }, price: "$55" },
      { name: { en: "Personal training, five sessions", zh: "私教课，五节" }, price: "$260" },
    ],
    note: { en: "Under 21 or over 60? Take $10 off any monthly plan. Prices are samples.", zh: "21 岁以下或 60 岁以上，每月减 $10。价格均为示例。" },
  },
  gym: {
    title: { en: "One big room, plenty of kit", zh: "一整间大场地，器材齐全" },
    text: { en: "High windows, rubber floor and space to move. Most hours you will not have to wait for a rack.", zh: "高窗、橡胶地面，活动空间宽敞，大多数时段不用排队等深蹲架。" },
    items: [
      { en: "Four squat racks and two benches", zh: "四个深蹲架，两张卧推凳" },
      { en: "Dumbbells from 5 to 100 lb", zh: "哑铃 5–100 磅" },
      { en: "Kettlebells, ropes, rings and boxes", zh: "壶铃、战绳、吊环和跳箱" },
      { en: "Two changing rooms with showers", zh: "两间更衣室，带淋浴" },
    ],
    see: { en: "Book a tour", zh: "预约参观" },
    alts: [
      { en: "The training floor: ropes in use, a wooden box and tall windows", zh: "训练区：有人在甩战绳，旁边是木跳箱和高窗" },
      { en: "Hexagonal dumbbells on a rack", zh: "架子上的六角哑铃" },
      { en: "A person steps up onto a wooden box", zh: "有人正踏上木跳箱" },
    ],
  },
  coaches: {
    title: { en: "Meet the coaches", zh: "认识教练" },
    lead: { en: "Three people who will know your name", zh: "三位教练，都会记得您的名字" },
    note: { en: "Sample names and photos. Replace them with your own team.", zh: "姓名和照片均为示例，请换成您自己的团队。" },
    items: [
      { name: "Tom Ashdown", job: { en: "Owner, strength", zh: "店主，力量训练" }, text: { en: "Teaches first-timers to lift, and is patient about it.", zh: "擅长教新手举重，很有耐心。" }, alt: { en: "Sample portrait: a man in a gray T-shirt, head and shoulders", zh: "示例照片：穿灰色 T 恤的男士，半身近照" } },
      { name: "Nora Field", job: { en: "Kettlebells, personal training", zh: "壶铃、私教" }, text: { en: "Fits your plan around work and children.", zh: "会按工作和带孩子的时间安排计划。" }, alt: { en: "Sample portrait: a woman in a pink top, head and shoulders", zh: "示例照片：穿粉色上衣的女士，半身近照" } },
      { name: "Beth Marlow", job: { en: "Conditioning, mobility", zh: "体能、灵活性" }, text: { en: "Helps stiff backs and tired knees move again.", zh: "帮僵硬的腰背和膝盖重新动起来。" }, alt: { en: "Sample portrait: a smiling woman in a pale top, seen from the side", zh: "示例照片：穿浅色上衣、面带微笑的女士，侧面近照" } },
    ],
  },
  reviews: {
    title: { en: "What members say", zh: "会员怎么说" },
    note: { en: "Sample reviews with invented names. Replace them with real ones.", zh: "以下评价和姓名均为虚构示例，请换成真实评价。" },
    items: [
      { text: { en: "I had never touched a barbell. Tom started me with an empty one and nobody stared.", zh: "以前从没碰过杠铃，教练让我从空杆练起，也没人盯着看。" }, name: "Priya S.", job: { en: "Starter course", zh: "新手入门课" } },
      { text: { en: "The 6 am class is the only plan I have kept all year. Done before the kids wake up.", zh: "早上六点的课，是我今年唯一坚持下来的事，练完孩子还没醒。" }, name: "Marcus D.", job: { en: "Classes plan", zh: "小班课会员" } },
      { text: { en: "At 63 I came for my back. Now I carry my own shopping up three floors.", zh: "我 63 岁，因为腰不好才来，现在能自己提着菜上三楼。" }, name: "Helen W.", job: { en: "Mobility class", zh: "灵活性训练" } },
      { text: { en: "No contract, no sales talk. I paused for a month in summer with one phone call.", zh: "没有长约，也不推销。夏天想停一个月，打个电话就行。" }, name: "Owen R.", job: { en: "Open Gym plan", zh: "自由训练会员" } },
    ],
  },
  faq: {
    title: { en: "Common questions", zh: "常见问题" },
    text: { en: "Not here? Call us, or ask at the desk.", zh: "没找到答案？打电话或到前台问都行。" },
    items: [
      { q: { en: "I have never been to a gym. Is that all right?", zh: "从没去过健身房，可以吗？" }, a: { en: "Yes. Many people who try us have not. Start with a free trial, or take the starter course: four sessions with a coach for $79.", zh: "可以，来体验的人里很多都是第一次。可以先免费体验，也可以报新手入门课，教练带四节，$79。" } },
      { q: { en: "What should I bring?", zh: "需要带什么？" }, a: { en: "Trainers, water and a towel. Lockers are free. Bring a small padlock.", zh: "运动鞋、水和毛巾。储物柜免费使用，请自带一把小锁。" } },
      { q: { en: "How do I pause or cancel?", zh: "怎么暂停或取消？" }, a: { en: "Tell us by phone or email before your next payment date. You can pause for up to three months a year at no charge.", zh: "在下次扣款日之前打电话或发邮件告知。每年最多可免费暂停三个月。" } },
      { q: { en: "Do I need to book classes?", zh: "上课需要预约吗？" }, a: { en: "Yes, because each class has twelve places. Members can book up to seven days ahead, at the desk or by phone.", zh: "需要，每班只有 12 个名额。会员可提前七天在前台或打电话预约。" } },
      { q: { en: "How old do I have to be?", zh: "多大年龄可以来？" }, a: { en: "Sixteen for the gym floor and classes. Anyone under 18 needs a parent to sign the form on the first visit.", zh: "满 16 岁可以使用训练区和上课。未满 18 岁的，第一次来需要家长签字。" } },
      { q: { en: "Is there step-free access?", zh: "轮椅方便进出吗？" }, a: { en: "Yes. The gym, one shower and one changing room are all on street level.", zh: "方便。训练区、一间淋浴和一间更衣室都在一楼，没有台阶。" } },
    ],
  },
  visit: {
    title: { en: "Find us", zh: "地址与时间" },
    addressLabel: { en: "Address", zh: "地址" },
    street: { en: "40 Foundry Lane, Eastmoor", zh: "东沼铸造巷 40 号" },
    way: { en: "The brick building behind the bus station. Free parking for two hours in the yard.", zh: "汽车站后面的砖楼，院内可免费停车两小时。" },
    hoursLabel: { en: "Opening hours", zh: "营业时间" },
    hours: [
      { day: { en: "Monday to Friday", zh: "周一至周五" }, time: { en: "5:30 am to 9 pm", zh: "05:30–21:00" } },
      { day: { en: "Saturday", zh: "周六" }, time: { en: "8 am to 4 pm", zh: "08:00–16:00" } },
      { day: { en: "Sunday", zh: "周日" }, time: { en: "9 am to 2 pm", zh: "09:00–14:00" } },
    ],
    contactLabel: { en: "Contact", zh: "联系方式" },
    map: { en: "Directions", zh: "查看路线" },
  },
  book: {
    title: { en: "Book a free trial", zh: "预约免费体验" },
    text: { en: "One visit, free of charge. Send this and we call you back to agree the time.", zh: "首次体验免费。提交后我们会回电，和您约好时间。" },
    kind: { en: "What would you like to try?", zh: "想体验什么？" },
    kinds: [
      { en: "A group class", zh: "一节小班课" },
      { en: "An hour of open gym", zh: "一小时自由训练" },
      { en: "A talk with a coach", zh: "和教练聊聊" },
      { en: "Just a tour", zh: "只是参观" },
    ],
    day: { en: "Day", zh: "日期" },
    chooseDay: { en: "Choose", zh: "请选择" },
    time: { en: "Time of day", zh: "时间段" },
    chooseTime: { en: "Choose", zh: "请选择" },
    times: [
      { en: "Morning", zh: "上午" },
      { en: "Midday", zh: "中午" },
      { en: "Evening, weekdays only", zh: "晚上（仅工作日）" },
    ],
    name: { en: "Your name", zh: "姓名" },
    phone: { en: "Phone", zh: "电话" },
    note: { en: "Injuries or questions (optional)", zh: "伤病或其他问题（选填）" },
    dayError: { en: "Choose a day from tomorrow on.", zh: "请选择明天或以后的日期。" },
    timeError: { en: "Choose a time. Evenings are Monday to Friday.", zh: "请选择时间段，周末晚上不开放。" },
    nameError: { en: "Please enter your name.", zh: "请填写姓名。" },
    phoneError: { en: "Enter a phone number with at least 7 digits.", zh: "请填写至少 7 位的电话号码。" },
    send: { en: "Request my free trial", zh: "提交预约" },
    doneTitle: { en: "Your request looks good", zh: "信息填写完整" },
    doneText: { en: "This is a sample form, so nothing was sent. Connect it to the gym's inbox before you go live. Until then, please call to book.", zh: "这是示例表单，内容没有发送。上线前请接到健身房的收件箱，在那之前请打电话预约。" },
    again: { en: "Edit my request", zh: "返回修改" },
  },
  footer: {
    text: { en: "Local gym and fitness studio in Eastmoor. Open gym, classes and personal training.", zh: "东沼的社区健身房，有自由训练、小班课和私教。" },
    linksLabel: { en: "Quick links", zh: "快速链接" },
    rights: { en: "© 2026 {brand}. Sample content: replace names, prices, times and photos with your own.", zh: "© 2026 {brand}。示例内容，请换成您自己的姓名、价格、时间和照片。" },
  },
};

const CSS = `
@import url("https://fonts.googleapis.com/css2?family=Archivo:wdth,wght@100..125,400..800&family=Noto+Sans+SC:wght@400;500;700;900&display=swap");
.mg, .mg * { box-sizing: border-box; margin: 0; padding: 0; }
html { -webkit-text-size-adjust: 100%; scroll-padding-top: 100px; }
html, body { overflow-x: clip; }
html:has(.bar.open) { overflow: hidden; }
body { margin: 0; background: #ffffff; }
.mg { --line: color-mix(in srgb, var(--ink) 20%, transparent); --line-dark: color-mix(in srgb, var(--white) 34%, transparent); background: var(--white); color: var(--ink); font: 400 18px/1.5 "Archivo", "Noto Sans SC", sans-serif; -webkit-font-smoothing: antialiased; text-wrap: pretty; }
.mg a { color: inherit; text-decoration: none; }
.mg ul { list-style: none; }
.mg img { display: block; width: 100%; height: 100%; object-fit: cover; }
.mg button, .mg input, .mg select, .mg textarea { font: inherit; color: inherit; }
.mg button { border: 0; background: none; cursor: pointer; }
.mg svg { flex: none; }
.mg [hidden] { display: none !important; }
.mg :focus-visible { outline: 3px solid var(--accent); outline-offset: 3px; }
.dark :focus-visible, .bar :focus-visible, .strip :focus-visible { outline-color: var(--white); }
.wrap { width: calc(100% - 80px); max-width: 1200px; margin: 0 auto; }
.mg h1, .mg h2, .mg h3, .lead { font-weight: 700; font-stretch: 116%; text-wrap: balance; }
.mg h1, .lead { font-size: 24px; line-height: 1.35; }
.mg h2 { font-size: 48px; line-height: 1.1; letter-spacing: -.015em; text-transform: uppercase; }
.mg h3 { font-size: 22px; line-height: 1.25; }
.lead { margin-top: 12px; color: var(--accent); }
.dark .lead { color: var(--white); }
.photo { overflow: hidden; }
.photo img { transition: transform .5s; }
.photo:hover img, .tile:hover img { transform: scale(1.02); }
.note { font-size: 16px; }

.mg .btn { display: inline-flex; align-items: center; justify-content: center; gap: 10px; height: 52px; padding: 0 30px; border: 1px solid transparent; border-radius: 50px; font-size: 16px; font-weight: 500; line-height: 1; white-space: nowrap; transition: transform .2s, background-color .2s, color .2s; }
.mg .btn:hover { transform: translateY(-2px); }
.mg .btn-red { border: 0; background: var(--accent); color: var(--white); }
.mg .btn-red:hover { background: var(--accentDark); }
.mg .btn-line { border-color: var(--accent); color: var(--accentDark); }
.mg .btn-line:hover { background: var(--accentDark); color: var(--white); }
.dark .btn-line { border-color: var(--white); color: var(--white); }
.dark .btn-line:hover { background: var(--white); color: var(--ink); }
.acts { display: flex; flex-wrap: wrap; gap: 12px; }

.dark, .bar, .strip { background: var(--ink); color: var(--white); }
.strip { font-size: 15px; font-weight: 500; border-bottom: 1px solid var(--line-dark); }
.strip .wrap { display: flex; align-items: center; justify-content: space-between; gap: 24px; height: 39px; max-width: none; white-space: nowrap; }
.strip a { display: inline-flex; align-items: center; gap: 8px; min-height: 32px; }
.strip a:hover span, .foot a:not(.btn):hover, .info p a:hover, .way > a:hover span { text-decoration: underline; text-underline-offset: 5px; }
.bar { position: sticky; z-index: 10; top: 0; }
.bar-row { display: flex; align-items: center; justify-content: space-between; gap: 28px; height: 100px; padding: 0 40px; }
.logo { display: inline-flex; align-items: center; gap: 12px; white-space: nowrap; font-size: 24px; font-weight: 800; font-stretch: 120%; line-height: 1; letter-spacing: -.01em; }
.logo svg { color: var(--accent); }
.links { position: relative; height: 32px; white-space: nowrap; font-size: 16px; font-weight: 500; line-height: 32px; }
.links a { display: inline-block; padding: 0 11px; }
.links a, .panel > a { transition: color .2s; }
.links a:hover { text-decoration: underline; text-decoration-color: var(--accent); text-decoration-thickness: 3px; text-underline-offset: 8px; }
.tools { display: flex; align-items: center; gap: 18px; }
.tools .btn { height: 48px; padding: 0 24px; }
.lang { display: flex; }
.lang button { min-width: 40px; height: 40px; padding: 0 7px; font-size: 16px; font-weight: 500; white-space: nowrap; }
.lang button[aria-pressed="true"] { text-decoration: underline; text-decoration-color: var(--accent); text-decoration-thickness: 3px; text-underline-offset: 7px; }
.menu-button { display: none; width: 44px; height: 44px; align-items: center; justify-content: center; }
.menu-button .lucide-x, .bar.open .menu-button .lucide-menu { display: none; }
.bar.open .menu-button .lucide-x { display: block; }
.panel { display: none; }
@keyframes appear { from { opacity: 0; } }

.hero, .steps, .reviews { position: relative; text-align: center; }
.mg .back { position: absolute; inset: 0; }
.shade { position: absolute; inset: 0; background: rgb(0 0 0 / .68); }
.hero .wrap, .steps .wrap, .reviews .wrap { position: relative; }
.hero { display: flex; align-items: flex-end; min-height: max(600px, calc(100vh - 140px)); min-height: max(600px, calc(100svh - 140px)); }
.mg .hero .back { object-position: 50% 0; }
.hero .shade { background: linear-gradient(0deg, rgb(0 0 0 / .94) 0, rgb(0 0 0 / .84) 38%, rgb(0 0 0 / 0) 68%); }
.hero .wrap { padding: 0 0 48px; }
.mg .hero h2 { margin-top: 10px; }
.hero p { max-width: 640px; margin: 14px auto 24px; }
.hero .acts { width: fit-content; margin: 0 auto; }

.training, .prices, .coaches, .timetable, .faq { padding: 88px 0; text-align: center; }
.trio { display: flex; flex-wrap: wrap; gap: 20px; margin-top: 40px; text-align: left; }
.trio > * { flex: 1 1 300px; min-width: 0; }
.way { display: flex; flex-direction: column; background: var(--pale); padding-bottom: 26px; }
.way .photo { height: 230px; margin-bottom: 22px; }
.way > :not(.photo) { margin-left: 24px; margin-right: 20px; }
.mg .way h3 { font-size: 36px; line-height: 1.15; letter-spacing: -.025em; }
.way p { margin-top: 10px; margin-bottom: 14px; }
.way > a { display: inline-flex; align-items: center; gap: 8px; align-self: flex-start; min-height: 32px; margin-top: auto; font-weight: 700; color: var(--accentDark); }

.steps { padding: 80px 0; }
.steps .trio { text-align: center; }
.step { padding: 30px 28px 32px; border: 1px solid var(--line-dark); }
.mg .step h3 { font-size: 26px; }
.step p { margin-top: 12px; }
.steps .btn, .reviews .btn { margin-top: 36px; }

.half { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); min-height: 620px; }
.half .photo { position: relative; }
.half .photo img { position: absolute; inset: 0; }
.half-text { padding: 80px 64px 80px max(40px, calc((100vw - 1200px) / 2)); align-self: center; }
.half dl { margin: 24px 0 32px; border-top: 1px solid var(--line); }
.half dl div { padding: 12px 0 13px; border-bottom: 1px solid var(--line); }
.half dt, .info h3 { font-weight: 700; }
.mg .btn-line { background: transparent; }

.visitors { padding: 80px 0; background: var(--pale); text-align: center; }
.tiles { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 20px; margin-top: 40px; }
.tile { position: relative; display: block; height: 340px; overflow: hidden; color: var(--white); }
.tile .photo { height: 100%; }
.mg .tile .tile-text { position: absolute; left: 0; right: 0; bottom: 0; display: flex; flex-direction: column; padding: 20px 26px 22px; background: rgb(0 0 0 / .76); color: var(--white); text-align: left; }
.tile strong { font-size: 32px; line-height: 1.2; font-weight: 700; font-stretch: 110%; letter-spacing: -.015em; }

.timetable .lead + p { margin-top: 8px; }
.timetable table { width: 100%; margin: 40px 0 36px; border-collapse: collapse; text-align: left; table-layout: fixed; }
.timetable thead th { padding: 12px 16px; background: var(--ink); color: var(--white); font-size: 16px; font-weight: 500; }
.timetable thead th:first-child { width: 150px; }
.timetable tbody tr { border-bottom: 1px solid var(--line); }
.timetable tbody th { padding: 14px 16px; font-weight: 700; vertical-align: top; }
.timetable td { padding: 14px 16px; vertical-align: top; line-height: 1.35; }
.timetable td > * { display: block; }
.timetable td b { font-weight: 700; }
.timetable td span { font-size: 16px; }
.timetable .slot { font-variant-numeric: tabular-nums; color: var(--accentDark); font-weight: 500; }

.prices, .coaches, .visit { background: var(--pale); }
.plan { display: flex; flex-direction: column; padding: 32px 30px 34px; background: var(--white); }
.mg .plan h3 { font-size: 24px; }
.price { margin-top: 10px; }
.price span { margin-left: 4px; white-space: nowrap; }
.price strong { font-size: 60px; line-height: 1.1; font-weight: 800; font-stretch: 112%; letter-spacing: -.03em; }
.plan ul { margin: 18px 0 28px; padding-top: 20px; border-top: 1px solid var(--line); }
.plan li, .gym li { display: flex; gap: 12px; padding: 5px 0; }
.plan li svg, .gym li svg { margin-top: 3px; color: var(--accent); }
.plan .btn { align-self: flex-start; margin-top: auto; }
.extras { display: flex; gap: 48px; align-items: flex-start; margin-top: 20px; padding: 30px; background: var(--white); text-align: left; }
.extras h3 { flex: none; width: 300px; margin-top: 9px; }
.extras dl { flex: 1; columns: 2; column-gap: 40px; }
.extras dl div { display: flex; justify-content: space-between; gap: 16px; padding: 9px 0; break-inside: avoid; border-bottom: 1px solid var(--line); }
.extras dd { font-weight: 700; }
.trio + .note, .extras + .note { margin-top: 24px; }

.gym { padding: 88px 0; }
.gym .wrap { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 64px; align-items: center; }
.shots { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 12px; }
.shots .photo { height: 200px; }
.shots .photo:first-child { grid-column: 1 / -1; height: 340px; }
.gym h2 + p { margin-top: 20px; }
.gym ul { margin: 20px 0 30px; }

.coach .photo { height: 400px; margin-bottom: 18px; }
.mg .coach img { object-position: 50% 0; }
.coach .job { font-weight: 500; color: var(--accentDark); }
.coach p + p { margin-top: 6px; }

.reviews { padding: 80px 0; }
.reviews h2 + p { margin-top: 12px; }
.quotes { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 16px; margin-top: 36px; text-align: left; }
.quotes figure { display: flex; flex-direction: column; padding: 28px 24px; background: var(--white); color: var(--ink); }
.quotes figcaption { margin-top: auto; padding-top: 20px; font-size: 16px; line-height: 1.4; }
.quotes b { display: block; font-size: 18px; font-weight: 700; }

.asks { max-width: 860px; margin: 36px auto 0; text-align: left; }
.asks details { border-bottom: 1px solid var(--line); }
.asks details:first-child { border-top: 1px solid var(--line); }
.asks summary { display: flex; align-items: center; justify-content: space-between; gap: 20px; min-height: 64px; padding: 12px 0; font-size: 20px; font-weight: 700; line-height: 1.35; cursor: pointer; list-style: none; }
.asks summary::-webkit-details-marker { display: none; }
.asks summary svg { color: var(--accent); transition: transform .3s; }
.asks details[open] summary svg { transform: rotate(45deg); }
.asks details p { max-width: 720px; padding: 0 40px 22px 0; }

.visit { padding: 88px 0; }
.visit .wrap { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 88px; }
.info h3 { margin: 26px 0 4px; }
.info p a { text-decoration: underline; text-decoration-thickness: 1px; text-underline-offset: 5px; }
.info .btn { margin-top: 28px; }
.mg dl div dd { margin: 0; }
.info dl div, .foot dl div { display: flex; justify-content: space-between; gap: 16px; padding: 3px 0; }
.info dl { max-width: 380px; }
.info dl dd, .foot dl dd { white-space: nowrap; }
#book { scroll-margin-top: 24px; }
#extras { scroll-margin-top: 24px; }
.sheet form { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 24px 24px; }
.full { grid-column: 1 / -1; }
.sheet form .btn { justify-self: start; }
.sheet h2 + p { margin-top: 14px; }
.sheet label { display: block; margin-bottom: 6px; font-weight: 500; line-height: 1.35; }
.sheet input, .sheet select, .sheet textarea { display: block; width: 100%; min-width: 0; height: 52px; padding: 0 14px; border: 0; border-bottom: 2px solid var(--ink); border-radius: 0; background-color: var(--white); }
.sheet select { appearance: none; -webkit-appearance: none; padding-right: 40px; background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='20' height='20' viewBox='0 0 24 24' fill='none' stroke='black' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='m6 9 6 6 6-6'/%3E%3C/svg%3E"); background-position: right 12px center; background-repeat: no-repeat; }
.sheet textarea { height: 84px; padding: 12px 14px; line-height: 1.5; resize: none; }
.sheet [aria-invalid="true"] { border-bottom-color: #c01616; box-shadow: none; outline: 2px solid #c01616; outline-offset: 0; }
.sheet [aria-invalid="true"]:focus-visible { outline-width: 3px; }
.date { position: relative; display: block; }
.date .hint { position: absolute; left: 0; top: 0; right: 46px; bottom: 2px; padding-left: 14px; line-height: 50px; background: var(--white); pointer-events: none; }
.date input:is(:valid, :focus) + .hint { display: none; }
.error { margin-top: 8px; font-size: 16px; line-height: 1.4; font-weight: 500; color: #a11212; }
.sheet { display: flex; flex-direction: column; }
.done { flex: 1; display: flex; flex-direction: column; align-items: flex-start; justify-content: center; padding: 40px; background: var(--white); }
.tick { display: flex; align-items: center; justify-content: center; width: 60px; height: 60px; border-radius: 50px; background: var(--ink); color: var(--white); }
.mg .done h2 { margin-top: 16px; font-size: 36px; }
.done p { margin: 14px 0 26px; }
.done > button { display: block; min-height: 44px; margin-top: 12px; font-weight: 500; text-decoration: underline; text-underline-offset: 5px; }

.foot { padding: 64px 0 24px; font-size: 16px; }
.foot .wrap { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 40px; }
.foot .logo + p { margin-top: 16px; }
.mg .foot h3 { margin-bottom: 10px; font-size: 18px; }
.foot li a, .foot p a { display: inline-block; padding: 4px 0; }
.foot .btn { height: 48px; margin-top: 16px; padding: 0 24px; }
.foot dl div { padding: 4px 0; }
.legal { width: calc(100% - 80px); max-width: 1200px; margin: 40px auto 0; padding-top: 18px; border-top: 1px solid var(--line-dark); font-size: 15px; }

@media (max-width: 1239px) {
  .links { font-size: 15px; }
  .mg .way h3 { font-size: 32px; }
  .links a { padding: 0 8px; }
  .bar-row { gap: 16px; }
  .tools { gap: 10px; }
}
@media (max-width: 1159px) {
  html { scroll-padding-top: 84px; }
  .bar-row { height: 84px; }
  .links { display: none; }
  .menu-button { display: flex; margin-right: -8px; }
  .bar.open .panel { display: flex; flex-direction: column; position: absolute; left: 0; right: 0; top: 100%; height: calc(100vh - 84px); height: calc(100dvh - 84px); overflow-y: auto; padding: 8px 40px 32px; background: var(--ink); border-top: 1px solid var(--line-dark); animation: appear .2s; }
  .panel > a { padding: 11px 0; border-bottom: 1px solid var(--line-dark); font-size: 21px; font-weight: 700; line-height: 1.35; }
  .panel .acts { margin-top: 24px; }
  .bar .panel .btn-line { border-color: var(--white); color: var(--white); }
  .hero { min-height: max(560px, calc(100vh - 124px)); min-height: max(560px, calc(100svh - 124px)); }
  .mg h2 { font-size: 40px; }
  .mg .way h3 { font-size: 30px; }
  .half-text { padding: 56px 40px; }
  .quotes { grid-template-columns: repeat(2, minmax(0, 1fr)); }
  .gym .wrap, .visit .wrap { gap: 48px; }
  .foot .wrap { grid-template-columns: repeat(2, minmax(0, 1fr)); }
}
@media (max-width: 1019px) {
  .trio { gap: 16px; }
  .trio > * { flex-basis: 210px; }
  .way > :not(.photo) { margin-left: 18px; margin-right: 18px; }
  .mg .way h3 { font-size: 25px; }
  .way .photo { height: 180px; }
  .step, .plan { padding-left: 20px; padding-right: 20px; }
  .mg .step h3, .mg .plan h3 { font-size: 21px; }
  .plan .btn { padding: 0 18px; }
  .price strong { font-size: 48px; }
  .price span { display: block; margin: 0; }
  .extras { flex-direction: column; gap: 16px; }
  .extras h3 { width: auto; margin-top: 0; }
  .extras dl { width: 100%; }
  .coach .photo { height: 280px; }
  .timetable table, .timetable tbody { display: block; }
  .timetable thead { display: none; }
  .timetable tbody { columns: 2; column-gap: 32px; }
  .timetable tbody tr { display: block; padding: 0 0 12px; border: 0; break-inside: avoid; }
  .timetable tbody th { display: block; padding: 9px 14px; background: var(--ink); color: var(--white); }
  .timetable td { display: flex; gap: 12px; padding: 9px 14px; border-bottom: 1px solid var(--line); }
  .timetable .slot { flex: none; width: 84px; }
  .timetable td b { flex: 1; }
}
@media (max-width: 899px) {
  .half, .gym .wrap, .visit .wrap { grid-template-columns: minmax(0, 1fr); }
  .half { min-height: 0; }
  .half .photo { grid-row: 1; height: 420px; }
  .extras dl { columns: 1; }
}
@media (max-width: 699px) {
  html { scroll-padding-top: 106px; }
  .wrap, .legal { width: calc(100% - 40px); }
  .strip { font-size: 14px; }
  .strip .wrap { gap: 10px; height: 37px; }
  .strip a { gap: 6px; }
  .strip-hours { display: none; }
  .bar-row { position: relative; height: 106px; padding: 0 12px 44px 20px; gap: 8px; }
  .logo { gap: 8px; font-size: 18px; }
  .logo svg { width: 34px; height: 22px; }
  .tools { gap: 4px; }
  .lang { position: absolute; right: 14px; bottom: 0; }
  .lang button { min-width: 34px; height: 43px; padding: 0 5px; font-size: 15px; }
  .bar .tools .btn { height: 44px; padding: 0 13px; font-size: 15px; }
  .menu-button { margin-right: 0; width: 40px; }
  .links { display: flex; justify-content: space-between; position: absolute; left: 0; right: 0; bottom: 0; height: 44px; padding: 0 104px 0 20px; border-top: 1px solid var(--line-dark); font-size: 15px; line-height: 43px; }
  .links a { padding: 0; }
  .links a:not(.quick) { display: none; }
  .bar.open .panel { top: 62px; height: calc(100vh - 62px); height: calc(100dvh - 62px); padding: 4px 20px 24px; }
  .panel .acts { margin-top: 20px; }
  .acts, .mg .hero .acts { flex-direction: column; align-items: stretch; width: 100%; }
  .mg h1, .lead { font-size: 19px; }
  .mg h2 { font-size: 34px; }
  .hero { display: block; min-height: 0; }
  .mg .hero .back { position: static; height: 262px; object-position: 50% 0; }
  .hero .shade { display: none; }
  .hero .wrap { padding: 18px 0 30px; }
  .mg .hero h2 { margin-top: 6px; }
  .hero p { margin: 8px 0 16px; }
  .training, .prices, .coaches, .timetable, .faq, .gym, .visit, .steps, .reviews, .visitors { padding: 64px 0; }
  .trio { margin-top: 28px; }
  .trio > * { flex-basis: 100%; }
  .way .photo { height: 220px; }
  .mg .way h3 { font-size: 30px; }
  .way > :not(.photo) { margin-left: 22px; margin-right: 22px; }
  .mg .step h3, .mg .plan h3 { font-size: 24px; }
  .price strong { font-size: 60px; }
  .price span { display: inline; margin-left: 4px; }
  .steps > .wrap > .btn, .reviews > .wrap > .btn, .timetable .btn, .plan .btn, .gym .btn, .sheet .btn { width: 100%; align-self: stretch; }
  .half .photo { height: 280px; }
  .half-text { padding: 40px 20px 64px; }
  .tiles { grid-template-columns: minmax(0, 1fr); gap: 16px; margin-top: 28px; }
  .tile { height: 280px; }
  .tile strong { font-size: 28px; }
  .timetable table { margin: 28px 0; }
  .timetable tbody { columns: 1; }
  .extras { padding: 24px 22px; }
  .extras dl dd { white-space: nowrap; }
  .gym .wrap { gap: 32px; }
  .shots .photo { height: 140px; }
  .shots .photo:first-child { height: 240px; }
  .coaches .trio { gap: 28px; }
  .coach { display: grid; grid-template-columns: 130px minmax(0, 1fr); column-gap: 18px; align-content: center; }
  .coach .photo { grid-row: 1 / 5; height: 130px; margin: 0; }
  .coach .job { font-size: 16px; }
  .quotes { grid-template-columns: minmax(0, 1fr); gap: 12px; }
  .quotes figure { padding: 22px; }
  .asks summary { font-size: 19px; }
  .asks details p { padding-right: 20px; }
  .sheet form { gap: 20px 16px; }
  .sheet form .btn { grid-column: 1 / -1; justify-self: stretch; }
  .done { padding: 28px 20px; }
  .foot .wrap { grid-template-columns: minmax(0, 1fr); gap: 32px; }
  .foot li a, .foot p a { padding: 6px 0; }
}
@media (max-width: 379px) { .bar-row { padding-left: 14px; padding-right: 6px; } .logo { font-size: 16px; } .logo svg { display: none; } .mg h2 { font-size: 30px; } .strip { font-size: 13px; } .sheet form { grid-template-columns: minmax(0, 1fr); } }
html[lang="zh-CN"] .mg { word-break: keep-all; overflow-wrap: anywhere; line-height: 1.65; }
html[lang="zh-CN"] .mg :is(h1, h2, h3, .btn, strong) { letter-spacing: 0; }
html[lang="zh-CN"] .mg h2 { line-height: 1.3; font-weight: 900; }
html[lang="zh-CN"] .mg h3 { line-height: 1.35; }
@media (prefers-reduced-motion: reduce) { .mg *, .mg *::before, .mg *::after { animation: none !important; transition: none !important; } }
`;

/**
 * Chinese has no spaces, so mark the gaps between words; CSS keep-all then never splits a word across two lines.
 * A sentence of 19 to 26 characters keeps clauses of up to 14 characters whole, so short texts wrap after a comma. A number stays with its unit.
 */
function phrase(text: string): string {
  text = text.replace(/(\d) (?=[\u4e00-\u9fff])/g, "$1\u00a0").replace(/([\u4e00-\u9fff]) (?=[\d$])/g, "$1\u00a0");
  if (text.length <= 18 || text.length > 26) return markWords(text);
  return text.split(/(?<=[，。；？！])/).map((clause) => (clause.length > 14 ? markWords(clause) : clause)).join("");
}

function markWords(text: string): string {
  if (!("Segmenter" in Intl)) return text;
  const han = /^[\u4e00-\u9fff]/, tiny = /^[的了着过们里上下在就都也还才又被把和与是到得地个台天条片圈下声单师课区箱前后均名间]$/;
  let out = "", before = "";
  for (const { segment } of new Intl.Segmenter("zh", { granularity: "word" }).segment(text)) {
    if (han.test(segment) && han.test(before) && !tiny.test(segment) && segment.length + before.length > 2) out += "\u200b";
    out += segment;
    before = segment;
  }
  return out;
}

/** CONTENT.colors as CSS variables: accent becomes --accent. */
function colorVars(): Record<string, string> {
  return Object.fromEntries(Object.entries(CONTENT.colors).map(([name, value]) => ["--" + name, value]));
}

const FIELDS = ["day", "time", "name", "phone"] as const;
type FieldName = (typeof FIELDS)[number];

/** Names of the fields that still need fixing, in form order. */
function checkBooking(form: HTMLFormElement): FieldName[] {
  const value = (name: string) => String(new FormData(form).get(name) ?? "").trim();
  const day = value("day"), time = value("time");
  const weekend = [0, 6].includes(new Date(day + "T12:00").getDay());
  const evening = time === CONTENT.book.times[2].en;
  const wrong: Record<FieldName, boolean> = {
    day: !day || new Date(day + "T00:00") < new Date(),
    time: !time || (evening && weekend),
    name: !value("name"),
    phone: value("phone").replace(/\D/g, "").length < 7,
  };
  return FIELDS.filter((name) => wrong[name]);
}

/** Chooses the trial type when a visitor arrives from a button elsewhere on the page. */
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
      <svg width="46" height="30" viewBox="0 0 46 30" fill="currentColor" aria-hidden="true"><path d="M0 11h4v8H0zM5 5h6v20H5zM12 0h6v30h-6zM18 12h10v6H18zM28 0h6v30h-6zM35 5h6v20h-6zM42 11h4v8h-4z" /></svg>
      <span>{t(CONTENT.brand)}</span>
    </a>
  );
}

/** Opens the form with one of the trial types already chosen: 0 class, 1 open gym, 2 coach, 3 tour. */
function BookLink({ kind = 0, look = "btn-red", label }: { kind?: number; look?: "btn-red" | "btn-line"; label?: Text }) {
  const t = useT();
  const value = CONTENT.book.kinds[kind].en;
  return <a className={`btn ${look}`} href="#book" onClick={() => chooseKind(value)} data-kind={kind}>{t(label ?? CONTENT.nav.book)}</a>;
}

function CallButton() {
  const t = useT();
  return <a className="btn btn-line" href={CONTENT.phoneLink}><Phone size={18} aria-hidden="true" /><span><span>{t(CONTENT.nav.call)}</span> <span>{t(CONTENT.phone)}</span></span></a>;
}

function Photo({ name, alt }: { name: keyof typeof CONTENT.photos; alt: Text }) {
  const t = useT();
  return <div className="photo"><img src={CONTENT.photos[name]} data-photo={name} alt={t(alt)} loading="lazy" /></div>;
}

function Strip() {
  const t = useT();
  const hours = CONTENT.visit.hours[0];
  return (
    <div className="strip">
      <div className="wrap">
        <a href="#visit"><MapPin size={16} aria-hidden="true" /><span>{t(CONTENT.visit.street)}</span></a>
        <span className="strip-hours"><span>{t(hours.day)}</span> <span>{t(hours.time)}</span></span>
        <a href={CONTENT.phoneLink}><Phone size={16} aria-hidden="true" /><span>{t(CONTENT.phone)}</span></a>
      </div>
    </div>
  );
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
    <div className={open ? "bar open" : "bar"} data-bar>
      <div className="bar-row">
        <Logo />
        <nav className="links" aria-label={t(c.label)}>
          <a href="#training">{t(c.training)}</a>
          <a className="quick" href="#timetable">{t(c.timetable)}</a>
          <a className="quick" href="#prices">{t(c.prices)}</a>
          <a href="#gym">{t(c.gym)}</a>
          <a className="quick" href="#coaches">{t(c.coaches)}</a>
          <a href="#reviews">{t(c.reviews)}</a>
          <a href="#questions">{t(c.questions)}</a>
          <a className="quick" href="#visit">{t(c.visit)}</a>
        </nav>
        <div className="tools">
          <div className="lang" role="group" aria-label={t(c.language)}>
            <button type="button" data-lang="en" aria-pressed={lang === "en"} onClick={() => setLang("en")}>EN</button>
            <button type="button" data-lang="zh" aria-pressed={lang === "zh"} onClick={() => setLang("zh")}>中文</button>
          </div>
          <BookLink label={c.bookShort} />
          <button type="button" className="menu-button" data-menu aria-label={t(c.menu)} aria-controls="site-menu" aria-expanded={open} onClick={() => setOpen(!open)}>
            <Menu size={28} aria-hidden="true" /><X size={28} aria-hidden="true" />
          </button>
        </div>
      </div>
      <div className="panel" id="site-menu" onClick={() => setOpen(false)} data-panel>
        <a href="#training">{t(c.training)}</a>
        <a href="#timetable">{t(c.timetable)}</a>
        <a href="#prices">{t(c.prices)}</a>
        <a href="#gym">{t(c.gym)}</a>
        <a href="#coaches">{t(c.coaches)}</a>
        <a href="#reviews">{t(c.reviews)}</a>
        <a href="#questions">{t(c.questions)}</a>
        <a href="#visit">{t(c.visit)}</a>
        <div className="acts"><BookLink /><CallButton /></div>
      </div>
    </div>
  );
}

function Hero() {
  const t = useT();
  const c = CONTENT.hero;
  return (
    <section className="hero dark">
      <img className="back" src={CONTENT.photos.hero} data-photo="hero" alt={t(c.photoAlt)} fetchPriority="high" />
      <div className="shade" />
      <div className="wrap">
        <h1>{t(c.place)}</h1>
        <h2>{t(c.title)}</h2>
        <p>{t(c.text)}</p>
        <div className="acts"><BookLink /><CallButton /></div>
      </div>
    </section>
  );
}

function Training() {
  const t = useT();
  const c = CONTENT.training;
  const photos = ["open", "group", "personal"] as const;
  return (
    <section className="training" id="training">
      <div className="wrap">
        <h2>{t(c.title)}</h2>
        <p className="lead">{t(c.lead)}</p>
        <div className="trio">
          {c.items.map((item, i) => (
            <article className="way" key={i}>
              <Photo name={photos[i]} alt={item.alt} />
              <h3>{t(item.name)}</h3>
              <p>{t(item.text)}</p>
              <a href="#prices"><span>{t(item.price)}</span><ArrowRight size={18} aria-hidden="true" /></a>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function Steps() {
  const t = useT();
  const c = CONTENT.steps;
  return (
    <section className="steps dark">
      <img className="back" src={CONTENT.photos.steps} data-photo="steps" alt="" loading="lazy" />
      <div className="shade" />
      <div className="wrap">
        <h2>{t(c.title)}</h2>
        <p className="lead">{t(c.lead)}</p>
        <div className="trio">{c.items.map((item, i) => <div className="step" key={i}><h3>{t(item.name)}</h3><p>{t(item.text)}</p></div>)}</div>
        <BookLink />
      </div>
    </section>
  );
}

function Classes() {
  const t = useT();
  const c = CONTENT.classes;
  return (
    <section className="classes" id="classes">
      <div className="half">
        <div className="half-text">
          <h2>{t(c.title)}</h2>
          <p className="lead">{t(c.lead)}</p>
          <dl>{c.items.map((item, i) => <div key={i}><dt>{t(item.name)}</dt><dd>{t(item.text)}</dd></div>)}</dl>
          <div className="acts"><BookLink /><a className="btn btn-line" href="#timetable">{t(c.see)}</a></div>
        </div>
        <Photo name="classes" alt={c.photoAlt} />
      </div>
    </section>
  );
}

function Visitors() {
  const t = useT();
  const c = CONTENT.visitors;
  const photos = ["start", "day"] as const;
  return (
    <section className="visitors">
      <div className="wrap">
        <h2>{t(c.title)}</h2>
        <div className="tiles">
          {c.items.map((item, i) => (
            <a className="tile" href="#extras" key={i}>
              <Photo name={photos[i]} alt={item.alt} />
              <span className="tile-text"><strong>{t(item.name)}</strong><span>{t(item.text)}</span></span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}

function Timetable() {
  const t = useT();
  const c = CONTENT.timetable;
  return (
    <section className="timetable" id="timetable">
      <div className="wrap">
        <h2>{t(c.title)}</h2>
        <p className="lead">{t(c.lead)}</p>
        <p>{t(c.text)}</p>
        <table>
          <thead><tr><th scope="col">{t(c.dayLabel)}</th><th scope="col" colSpan={5}>{t(c.classesLabel)}</th></tr></thead>
          <tbody>
            {c.days.map((day, i) => (
              <tr key={i}>
                <th scope="row">{t(day.day)}</th>
                {day.classes.map((item, k) => <td key={k}><span className="slot">{t(item.time)}</span><b>{t(item.name)}</b><span>{t(item.coach)}</span></td>)}
              </tr>
            ))}
          </tbody>
        </table>
        <BookLink />
      </div>
    </section>
  );
}

function Prices() {
  const t = useT();
  const c = CONTENT.prices;
  const kinds = [1, 0, 2];
  return (
    <section className="prices" id="prices">
      <div className="wrap">
        <h2>{t(c.title)}</h2>
        <p className="lead">{t(c.lead)}</p>
        <div className="trio">
          {c.items.map((item, i) => (
            <article className="plan" key={i}>
              <h3>{t(item.name)}</h3>
              <p className="price"><strong>{t(item.price)}</strong> <span>{t(item.per)}</span></p>
              <ul>{item.points.map((point, k) => <li key={k}><Check size={20} aria-hidden="true" /><span>{t(point)}</span></li>)}</ul>
              <BookLink kind={kinds[i]} label={item.ask} />
            </article>
          ))}
        </div>
        <div className="extras" id="extras">
          <h3>{t(c.extrasTitle)}</h3>
          <dl>{c.extras.map((item, i) => <div key={i}><dt>{t(item.name)}</dt><dd>{t(item.price)}</dd></div>)}</dl>
        </div>
        <p className="note">{t(c.note)}</p>
      </div>
    </section>
  );
}

function Gym() {
  const t = useT();
  const c = CONTENT.gym;
  return (
    <section className="gym" id="gym">
      <div className="wrap">
        <div className="shots">
          <Photo name="gym1" alt={c.alts[0]} />
          <Photo name="gym2" alt={c.alts[1]} />
          <Photo name="gym3" alt={c.alts[2]} />
        </div>
        <div>
          <h2>{t(c.title)}</h2>
          <p>{t(c.text)}</p>
          <ul>{c.items.map((item, i) => <li key={i}><Check size={20} aria-hidden="true" /><span>{t(item)}</span></li>)}</ul>
          <BookLink kind={3} label={c.see} />
        </div>
      </div>
    </section>
  );
}

function Coaches() {
  const t = useT();
  const c = CONTENT.coaches;
  const photos = ["coach1", "coach2", "coach3"] as const;
  return (
    <section className="coaches" id="coaches">
      <div className="wrap">
        <h2>{t(c.title)}</h2>
        <p className="lead">{t(c.lead)}</p>
        <div className="trio">
          {c.items.map((item, i) => (
            <article className="coach" key={i}>
              <Photo name={photos[i]} alt={item.alt} />
              <h3>{t(item.name)}</h3>
              <p className="job">{t(item.job)}</p>
              <p>{t(item.text)}</p>
            </article>
          ))}
        </div>
        <p className="note">{t(c.note)}</p>
      </div>
    </section>
  );
}

function Reviews() {
  const t = useT();
  const c = CONTENT.reviews;
  return (
    <section className="reviews dark" id="reviews">
      <img className="back" src={CONTENT.photos.reviews} data-photo="reviews" alt="" loading="lazy" />
      <div className="shade" />
      <div className="wrap">
        <h2>{t(c.title)}</h2>
        <p>{t(c.note)}</p>
        <div className="quotes">
          {c.items.map((item, i) => <figure key={i}><blockquote>{t(item.text)}</blockquote><figcaption><b>{t(item.name)}</b><span>{t(item.job)}</span></figcaption></figure>)}
        </div>
        <BookLink />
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
        <h2>{t(c.title)}</h2>
        <p className="lead">{t(c.text)}</p>
        <div className="asks">{c.items.map((item, i) => <details key={i} open={i === 0}><summary><span>{t(item.q)}</span><Plus size={22} aria-hidden="true" /></summary><p>{t(item.a)}</p></details>)}</div>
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
        <div className="field full"><label htmlFor="book-kind">{t(c.kind)}</label><select id="book-kind" name="kind">{c.kinds.map((kind) => <option key={kind.en} value={kind.en}>{t(kind)}</option>)}</select></div>
        <div className="field"><label htmlFor="book-day">{t(c.day)}</label><span className="date"><input {...props("day")} type="date" /><span className="hint" aria-hidden="true">{t(c.chooseDay)}</span></span>{error("day", c.dayError)}</div>
        <div className="field"><label htmlFor="book-time">{t(c.time)}</label><select {...props("time")} defaultValue=""><option value="">{t(c.chooseTime)}</option>{c.times.map((time) => <option key={time.en} value={time.en}>{t(time)}</option>)}</select>{error("time", c.timeError)}</div>
        <div className="field"><label htmlFor="book-name">{t(c.name)}</label><input {...props("name")} autoComplete="name" />{error("name", c.nameError)}</div>
        <div className="field"><label htmlFor="book-phone">{t(c.phone)}</label><input {...props("phone")} type="tel" autoComplete="tel" />{error("phone", c.phoneError)}</div>
        <div className="field full"><label htmlFor="book-note">{t(c.note)}</label><textarea id="book-note" name="note" rows={2} /></div>
        <button type="submit" className="btn btn-red">{t(c.send)}</button>
      </form>
      <div className="done" role="status" hidden={!done} data-done>
        <span className="tick"><Check size={32} aria-hidden="true" /></span>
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
        <BookingForm />
        <div className="info">
          <h2>{t(c.title)}</h2>
          <h3>{t(c.addressLabel)}</h3>
          <p>{t(c.street)}</p>
          <p>{t(c.way)}</p>
          <h3>{t(c.hoursLabel)}</h3>
          <Hours />
          <h3>{t(c.contactLabel)}</h3>
          <p><a href={CONTENT.phoneLink}>{t(CONTENT.phone)}</a></p>
          <p><a href={CONTENT.emailLink}>{t(CONTENT.email)}</a></p>
          <a className="btn btn-line" href={CONTENT.mapLink} data-map><MapPin size={18} aria-hidden="true" /><span>{t(c.map)}</span></a>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  const t = useT();
  const c = CONTENT.footer;
  const n = CONTENT.nav;
  const v = CONTENT.visit;
  return (
    <footer className="foot dark">
      <div className="wrap">
        <div>
          <Logo />
          <p>{t(c.text)}</p>
        </div>
        <div>
          <h3>{t(c.linksLabel)}</h3>
          <ul>
            <li><a href="#training">{t(n.training)}</a></li>
            <li><a href="#timetable">{t(n.timetable)}</a></li>
            <li><a href="#prices">{t(n.prices)}</a></li>
            <li><a href="#coaches">{t(n.coaches)}</a></li>
          </ul>
        </div>
        <div>
          <h3>{t(v.contactLabel)}</h3>
          <p><a href={CONTENT.phoneLink}>{t(CONTENT.phone)}</a></p>
          <p>{t(v.street)}</p>
          <BookLink />
        </div>
        <div>
          <h3>{t(v.hoursLabel)}</h3>
          <Hours />
        </div>
      </div>
      <p className="legal">{t(c.rights)}</p>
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
      <div className="mg" id="top" style={colorVars() as CSSProperties}>
        <style>{CSS}</style>
        <Strip />
        <Bar lang={lang} setLang={change} />
        <main>
          <Hero />
          <Training />
          <Steps />
          <Classes />
          <Visitors />
          <Timetable />
          <Prices />
          <Gym />
          <Coaches />
          <Reviews />
          <Questions />
          <Visit />
        </main>
        <Footer />
      </div>
    </LangContext.Provider>
  );
}

// Pennycress Dental: a one-page site for a local general dental clinic. Needs React 18+ and lucide-react.
// Everything you will want to change is in CONTENT: name, phone, colors, photos, services, prices, team and hours,
// with English (en) and Chinese (zh) side by side. The reviews, names, photos, prices and address are samples: use your own.
// The form checks its fields but sends nothing. Connect it to your inbox in BookingForm before you go live.

import { createContext, useContext, useEffect, useRef, useState } from "react";
import type { CSSProperties, FormEvent, ReactNode } from "react";
import { ArrowRight, CalendarDays, Check, CircleCheck, MapPin, Menu, Phone, Plus, ShieldCheck, Wallet, X } from "lucide-react";

const CONTENT = {
  brand: "Pennycress Dental",
  phone: "(541) 555-0136",
  phoneLink: "tel:+15415550136",
  mapLink: "https://www.google.com/maps/search/?api=1&query=dentist",
  colors: { green: "#16423b", deep: "#10302c", paper: "#f5f8f5", mint: "#dfe9e3", gold: "#cfa03e", ink: "#101a16", soft: "#52605a" },
  photos: {
    hero: "https://images.pexels.com/photos/6812577/pexels-photo-6812577.jpeg?auto=compress&cs=tinysrgb&w=1080&h=1160&fit=crop&crop=top",
    visit: "https://images.pexels.com/photos/6812510/pexels-photo-6812510.jpeg?auto=compress&cs=tinysrgb&w=1080&h=1240&fit=crop&crop=left",
    services: "https://images.pexels.com/photos/6812570/pexels-photo-6812570.jpeg?auto=compress&cs=tinysrgb&w=800",
    team1: "https://images.pexels.com/photos/6812458/pexels-photo-6812458.jpeg?auto=compress&cs=tinysrgb&w=1100",
    team2: "https://images.pexels.com/photos/6812571/pexels-photo-6812571.jpeg?auto=compress&cs=tinysrgb&w=1300",
    team3: "https://images.pexels.com/photos/6812426/pexels-photo-6812426.jpeg?auto=compress&cs=tinysrgb&w=900&h=1125&fit=crop&crop=right",
    urgent: "https://images.pexels.com/photos/6812560/pexels-photo-6812560.jpeg?auto=compress&cs=tinysrgb&w=1300",
  },
  crops: {
    team1: { focus: "40% 30%", zoom: 1 },
    team2: { focus: "82% 42%", zoom: 1.45 },
    team3: { focus: "0% 28%", zoom: 1.6 },
  },
  pageTitle: { en: "{brand} | Dentist in Wrenfield", zh: "{brand}｜雷恩菲尔德牙科诊所" },
  defaultLang: "en",
  nav: {
    label: { en: "Main", zh: "主导航" },
    menu: { en: "Menu", zh: "菜单" },
    language: { en: "Language", zh: "语言" },
    services: { en: "Services", zh: "诊疗项目" },
    visit: { en: "First visit", zh: "初次就诊" },
    team: { en: "Our team", zh: "诊所团队" },
    reviews: { en: "Reviews", zh: "患者评价" },
    questions: { en: "Questions", zh: "常见问题" },
    contact: { en: "Contact", zh: "联系我们" },
    insurance: { en: "Insurance", zh: "保险与付款" },
    urgent: { en: "Urgent visits", zh: "急诊" },
    book: { en: "Book", zh: "预约" },
    bookLong: { en: "Book a visit", zh: "预约就诊" },
    call: { en: "Call", zh: "致电" },
  },
  hero: {
    title: { en: "Your local dentist", zh: "您身边的牙医，" },
    place: { en: "in Wrenfield", zh: "就在雷恩菲尔德" },
    text: { en: "Checkups, fillings, crowns and urgent visits for adults and children, at 28 Mill Lane.", zh: "为大人和孩子做检查、补牙、牙冠和急诊，就在米尔巷 28 号。" },
    facts: [
      { name: { en: "60 minutes", zh: "60 分钟" }, text: { en: "for your first visit", zh: "留给初次就诊" }, href: "#visit" },
      { name: { en: "Same day", zh: "当天可约" }, text: { en: "if you call before 11 am", zh: "上午 11 点前来电" }, href: "#urgent" },
      { name: { en: "Saturdays", zh: "周六也开" }, text: { en: "open 9 am to 1 pm", zh: "9:00–13:00" }, href: "#contact" },
    ],
    badge: { en: "New patients welcome", zh: "欢迎新患者" },
    photoAlt: { en: "The dentist shakes hands with a smiling patient beside the treatment chair", zh: "牙医在诊疗椅旁与面带笑容的患者握手" },
  },
  visit: {
    title: { en: "Your first visit", zh: "初次就诊" },
    lead: { en: "Allow an hour. We check, polish and explain. Fillings and other treatment wait until you have agreed to a plan.", zh: "请预留一小时。先检查、洗牙，再讲清楚情况。补牙等治疗，等您同意方案后再做。" },
    stepsLabel: { en: "What happens", zh: "就诊过程" },
    steps: [
      { name: { en: "A short talk", zh: "先聊几句" }, text: { en: "Your health, your medicines and anything that worries you.", zh: "了解健康状况、正在吃的药，以及您担心的事。" } },
      { name: { en: "Checkup and X-rays", zh: "检查与拍片" }, text: { en: "Teeth, gums and bite. X-rays only if we need them.", zh: "检查牙齿和牙龈，必要时拍片。" } },
      { name: { en: "Scale and polish", zh: "洗牙" }, text: { en: "Usually in the same visit, about 25 minutes.", zh: "一般当次完成，约 25 分钟。" } },
      { name: { en: "A written plan", zh: "书面方案" }, text: { en: "What can wait, what cannot, and the price of each step.", zh: "写明哪些可以等、哪些要尽快做，以及每一步的价格。" } },
    ],
    bringLabel: { en: "What to bring", zh: "请带上" },
    bring: [
      { en: "Photo ID", zh: "带照片的证件" },
      { en: "Insurance card, if you have one", zh: "保险卡（如有）" },
      { en: "A list of your medicines", zh: "正在服用的药品清单" },
      { en: "X-rays from the last year", zh: "近一年的牙片" },
    ],
    photoAlt: { en: "The dentist and a patient look at a scan together in the treatment room", zh: "牙医和患者在诊室里一起看牙片" },
  },
  services: {
    title: { en: "Dental services", zh: "诊疗项目" },
    text: { en: "Choose a service to book it. Urgent visits are booked by phone. Prices are samples, before insurance.", zh: "点任意一项即可预约，急诊直接拨打电话。价格为示例，未扣除保险。" },
    photoAlt: { en: "The dentist treats a patient in the chair", zh: "牙医正在为诊疗椅上的患者治疗" },
    from: { en: "from", zh: "起价" },
    groups: [
      { name: { en: "Preventive care", zh: "预防保健" }, byPhone: false, items: [
        { name: { en: "Checkup and polish", zh: "检查与洗牙" }, text: { en: "Exam, polish and any X-rays you need. Twice a year for most.", zh: "含检查、洗牙和必要的牙片。" }, price: "$140", from: false },
        { name: { en: "Children's checkup", zh: "儿童口腔检查" }, text: { en: "For ages 1 to 17. A parent can stay in the room.", zh: "适合 1 至 17 岁，家长可以陪同。" }, price: "$85", from: false },
        { name: { en: "Sealants and fluoride", zh: "窝沟封闭与涂氟" }, text: { en: "A thin coat that helps protect back teeth from decay.", zh: "给后牙涂保护膜，预防蛀牙。" }, price: "$45", from: true },
      ] },
      { name: { en: "Restorative care", zh: "牙齿修复" }, byPhone: false, items: [
        { name: { en: "Fillings", zh: "补牙" }, text: { en: "Tooth-colored fillings, usually done in one visit.", zh: "颜色接近牙齿，一般一次补好。" }, price: "$180", from: true },
        { name: { en: "Crowns and bridges", zh: "牙冠与牙桥" }, text: { en: "For a weak or missing tooth. Two visits, two weeks apart.", zh: "用于脆弱或缺失的牙，分两次做，间隔两周。" }, price: "$1,150", from: true },
        { name: { en: "Root canal treatment", zh: "根管治疗" }, text: { en: "Treats an infected tooth so that you can keep it.", zh: "治疗感染的牙齿，尽量把牙留住。" }, price: "$790", from: true },
      ] },
      { name: { en: "Urgent visits", zh: "急诊" }, byPhone: true, items: [
        { name: { en: "Toothache or swelling", zh: "牙痛或肿胀" }, text: { en: "We find the cause and ease the pain first.", zh: "先找出原因，缓解疼痛。" }, price: "$95", from: false },
        { name: { en: "Broken tooth or lost filling", zh: "牙齿断裂或补牙脱落" }, text: { en: "Bring the piece with you if you have it.", zh: "断下来的部分请一起带来。" }, price: "$160", from: true },
        { name: { en: "Knocked-out tooth", zh: "牙齿被撞掉" }, text: { en: "Call at once. Keep an adult tooth in milk on the way.", zh: "请马上来电，恒牙泡在牛奶里。" }, price: "$210", from: true },
      ] },
    ],
  },
  team: {
    title: { en: "The people you will meet", zh: "您会见到的人" },
    note: { en: "Sample names and photos. Replace them with your own team.", zh: "以下为示例姓名和照片，请换成您自己的团队。" },
    people: [
      { name: { en: "Dr. Tomas Varga", zh: "托马斯·瓦尔加医生" }, role: { en: "Dentist and owner", zh: "牙医、诊所负责人" }, text: { en: "Tomas does the checkups, fillings, crowns and root canals himself, so you see the same dentist each time. He shows you the scan first and explains it in plain words. If you are nervous, tell him: he will stop whenever you raise a hand.", zh: "检查、补牙、牙冠和根管治疗都由他亲自做，每次来见到的都是同一位医生。他会先给您看牙片，讲清楚情况。中途您一举手，他就停。" }, alt: { en: "Sample portrait: a dentist in navy scrubs smiles beside the treatment chair", zh: "示例照片：穿藏青色工作服的牙医在诊疗椅旁微笑" } },
      { name: { en: "Lena Moreau", zh: "莱娜·莫罗" }, role: { en: "Dental hygienist", zh: "口腔卫生师" }, text: { en: "Lena does the polishing, sealants and fluoride, and helps Dr. Varga during treatment.", zh: "负责洗牙、窝沟封闭和涂氟，治疗时协助瓦尔加医生。" }, alt: { en: "Sample portrait: a hygienist in a mask and dark scrubs at work", zh: "示例照片：戴口罩、穿深色工作服的卫生师正在工作" } },
      { name: { en: "Nora Quist", zh: "诺拉·奎斯特" }, role: { en: "Front desk", zh: "前台" }, text: { en: "Nora answers the phone, finds you a time and checks your insurance before you come in.", zh: "接听电话、安排时间，并在您来之前查好保险。" }, alt: { en: "Sample portrait: the receptionist in a black shirt holds a notebook", zh: "示例照片：穿黑衬衫的前台拿着记事本" } },
    ],
  },
  reviews: {
    title: { en: "Patient reviews", zh: "患者评价" },
    note: { en: "Sample reviews with invented names. Replace them with real ones.", zh: "以下评价和姓名均为虚构示例，请换成真实评价。" },
    main: { text: { en: "I had put off the dentist for six years. Nobody lectured me. I got a clear plan, a price for each step, and I have not missed a checkup since.", zh: "六年没看牙，来了也没人说教。方案清楚，每步都写明价格。现在每次检查我都按时来。" }, name: { en: "Marian T.", zh: "玛丽安" }, job: { en: "Checkup and two fillings", zh: "检查加补两颗牙" } },
    items: [
      { text: { en: "Called at nine with a cracked tooth, sat in the chair by two.", zh: "早上九点打电话说牙裂了，下午两点就看上了。" }, name: { en: "Owen B.", zh: "欧文" }, job: { en: "Urgent visit", zh: "急诊" } },
      { text: { en: "My daughter now asks when we are going back. That says it all.", zh: "女儿现在会问什么时候再去，这就够说明问题了。" }, name: { en: "Priya S.", zh: "普里娅" }, job: { en: "Children's checkup", zh: "儿童口腔检查" } },
      { text: { en: "Nora sorted out my insurance before I arrived. The bill matched.", zh: "我到之前诺拉就查好了保险，账单和她说的一样。" }, name: { en: "Carl H.", zh: "卡尔" }, job: { en: "Crown", zh: "牙冠" } },
    ],
  },
  faq: {
    title: { en: "Common questions", zh: "常见问题" },
    text: { en: "Something else on your mind? The front desk is happy to help.", zh: "还有别的问题？前台很乐意帮忙。" },
    items: [
      { q: { en: "Do you take my insurance?", zh: "你们接受我的保险吗？" }, a: { en: "We work with most dental plans. Call with the name on your card and we will tell you what it pays before you book.", zh: "多数牙科保险都能用。来电告诉我们卡上的保险名称，预约前就知道能报多少。" } },
      { q: { en: "What if I have no insurance?", zh: "没有保险怎么办？" }, a: { en: "You pay the listed price and get a written total before we start. Larger treatments can be split into monthly payments.", zh: "按价目付款，开始前给您书面总价。费用较高的治疗可以分月付。" } },
      { q: { en: "I am nervous about the dentist. Can you help?", zh: "我怕看牙，怎么办？" }, a: { en: "Yes. Tell us when you book and we will plan a longer visit. You can stop at any time by raising a hand.", zh: "请在预约时告诉我们，我们会多留时间。过程中一举手就停。" } },
      { q: { en: "Will I need X-rays?", zh: "一定要拍片吗？" }, a: { en: "Not always. Bring any from the last year and we will use those first. New ones are included in the checkup price.", zh: "不一定。近一年拍过的牙片请带来。需要新拍的话，费用已含在检查里。" } },
      { q: { en: "How often should I have a checkup?", zh: "多久检查一次？" }, a: { en: "Twice a year suits most people. If your teeth and gums are healthy we may suggest once a year.", zh: "多数人每年两次。牙齿和牙龈都健康的话，一年一次也可以。" } },
      { q: { en: "How do I change or cancel a visit?", zh: "怎么改期或取消？" }, a: { en: "Call us at least 24 hours before and there is no charge.", zh: "提前 24 小时打电话即可，不收费。" } },
    ],
  },
  contact: {
    title: { en: "Contact and hours", zh: "地址与营业时间" },
    street: { en: "28 Mill Lane, Wrenfield", zh: "雷恩菲尔德米尔巷 28 号" },
    way: { en: "Ground floor, next to the library. Free parking behind the building.", zh: "一楼，在图书馆旁边。楼后有免费停车位。" },
    map: { en: "Directions", zh: "查看路线" },
    hours: [
      { day: { en: "Monday to Thursday", zh: "周一至周四" }, time: { en: "8 am to 6 pm", zh: "8:00–18:00" } },
      { day: { en: "Friday", zh: "周五" }, time: { en: "8 am to 3 pm", zh: "8:00–15:00" } },
      { day: { en: "Saturday", zh: "周六" }, time: { en: "9 am to 1 pm", zh: "9:00–13:00" } },
      { day: { en: "Sunday", zh: "周日" }, time: { en: "Closed", zh: "休息" } },
    ],
  },
  book: {
    closedDays: [0],
    title: { en: "Book a visit", zh: "预约就诊" },
    text: { en: "Send this and we call you back to agree on a time. In pain? Please call instead.", zh: "提交后我们会回电确认时间。如果正在疼，请直接打电话。" },
    name: { en: "Your name", zh: "姓名" },
    phone: { en: "Phone", zh: "电话" },
    service: { en: "What do you need?", zh: "需要什么服务？" },
    choose: { en: "Choose a service", zh: "请选择项目" },
    patient: { en: "Have you been here before?", zh: "以前来过吗？" },
    patientNew: { en: "No, I am new", zh: "没有，第一次来" },
    patientBack: { en: "Yes, I have", zh: "来过" },
    day: { en: "Preferred day", zh: "希望哪天来" },
    time: { en: "Preferred time", zh: "希望的时段" },
    chooseTime: { en: "Choose a time", zh: "请选择时段" },
    times: [
      { en: "Morning", zh: "上午" },
      { en: "Midday", zh: "中午" },
      { en: "Afternoon", zh: "下午" },
    ],
    insurance: { en: "Insurance plan (optional)", zh: "保险名称（选填）" },
    nameError: { en: "Please enter your name.", zh: "请填写姓名。" },
    phoneError: { en: "Please enter a phone number with at least 7 digits.", zh: "请填写至少 7 位的电话号码。" },
    serviceError: { en: "Please choose a service.", zh: "请选择项目。" },
    dayError: { en: "Please choose a day from today on. We are closed on Sundays.", zh: "请选今天或以后的日期，周日休息。" },
    timeError: { en: "Please choose a time.", zh: "请选择时段。" },
    send: { en: "Send my request", zh: "提交预约" },
    doneTitle: { en: "Your request looks good", zh: "信息填写完整" },
    doneText: { en: "This is a sample form, so nothing was sent. Connect it to the clinic's inbox before you go live. Until then, please call us.", zh: "这是示例表单，内容没有发送。上线前请接到诊所的收件箱，在那之前请打电话预约。" },
    again: { en: "Edit my request", zh: "返回修改" },
  },
  insurance: {
    title: { en: "Insurance and payment", zh: "保险与付款" },
    text: { en: "You will know your share before any treatment starts.", zh: "治疗开始之前，您就知道自己要付多少。" },
    items: [
      { name: { en: "With insurance", zh: "有保险" }, text: { en: "Bring your card. We check your plan, send the claim for you and ask you only for your share.", zh: "请带上保险卡。我们帮您查保额、提交理赔，您只付自己承担的部分。" } },
      { name: { en: "Without insurance", zh: "没有保险" }, text: { en: "Pay the listed price by card, cash or bank transfer. You get a written total first.", zh: "按价目付款，可刷卡、付现金或转账。我们先给书面总价。" } },
      { name: { en: "Monthly payments", zh: "分月付款" }, text: { en: "Split a treatment over $500 into six equal payments with no interest. Sample terms.", zh: "超过 $500 的治疗可分六个月等额付，不收利息。此为示例条款。" } },
    ],
  },
  urgent: {
    title: { en: "Toothache today? Call us first", zh: "今天牙疼？请先打电话" },
    text: { en: "Call before 11 am and we can usually see you the same day. When we are closed, the recorded message gives the number for urgent care.", zh: "上午 11 点前来电，一般当天就能看。下班后，语音留言会告诉您急诊电话。" },
    danger: { en: "Trouble breathing or swallowing? Call 911 right away.", zh: "如果呼吸或吞咽困难，请立即拨打 911。" },
    book: { en: "Ask us to call back", zh: "请诊所回电" },
    service: { en: "Toothache or swelling", zh: "牙痛或肿胀" },
  },
  footer: {
    text: { en: "A general dental clinic for adults and children in Wrenfield.", zh: "雷恩菲尔德的全科牙科诊所，大人和孩子都看。" },
    visit: { en: "Visit", zh: "地址" },
    hours: { en: "Hours", zh: "营业时间" },
    pages: { en: "On this page", zh: "本页内容" },
    rights: { en: "© 2026 {brand}. Sample content: replace names, prices and photos with your own.", zh: "© 2026 {brand}。示例内容，请换成您自己的姓名、价格和照片。" },
  },
};

const CSS = `
@import url("https://fonts.googleapis.com/css2?family=Gupter&family=Noto+Sans+SC:wght@400;500;600&family=Noto+Serif+SC:wght@500&family=Onest:wght@400;500;600&display=swap");
.pc, .pc * { box-sizing: border-box; margin: 0; padding: 0; }
html { -webkit-text-size-adjust: 100%; scroll-padding-top: 80px; }
html, body { overflow-x: clip; }
html:has(.bar.open) { overflow: hidden; }
body { margin: 0; background: #f5f8f5; }
.pc { --pale: color-mix(in srgb, var(--paper) 78%, transparent); --line: color-mix(in srgb, var(--ink) 16%, transparent); --line-dark: color-mix(in srgb, var(--paper) 20%, transparent); background: var(--paper); color: var(--ink); font: 400 18px/1.6 "Onest", "Noto Sans SC", sans-serif; -webkit-font-smoothing: antialiased; text-wrap: pretty; }
.pc a { color: inherit; text-decoration: none; }
.pc ul, .pc ol { list-style: none; }
.pc img { display: block; width: 100%; height: 100%; object-fit: cover; }
.pc button, .pc input, .pc select { font: inherit; color: inherit; }
.pc button { border: 0; background: none; cursor: pointer; }
.pc svg { flex: none; }
.pc em, .pc address { font-style: normal; }
.pc b { font-weight: 500; }
.pc [hidden] { display: none !important; }
.pc :focus-visible { outline: 3px solid var(--green); outline-offset: 3px; }
.bar :focus-visible, .hero :focus-visible, .reviews :focus-visible, .urgent :focus-visible, .foot :focus-visible { outline-color: var(--gold); }
.wrap { width: 100%; max-width: 1280px; margin: 0 auto; padding: 0 40px; }
.grid { display: grid; grid-template-columns: repeat(12, minmax(0, 1fr)); column-gap: 40px; }
.pc h1, .pc h2, .pc h3, .pc blockquote { font-family: "Gupter", "Noto Serif SC", serif; font-weight: 400; text-wrap: balance; }
.pc h1 { font-size: 66px; line-height: 1.04; letter-spacing: -0.02em; }
.pc h2 { font-size: 56px; line-height: 1.08; letter-spacing: -0.02em; }
.pc h3 { font-size: 26px; line-height: 1.2; letter-spacing: -0.01em; }
.photo { overflow: hidden; border-radius: 6px; }

.pc .btn { display: inline-flex; align-items: center; justify-content: center; gap: 14px; height: 52px; padding: 0 24px; font-size: 16px; font-weight: 500; line-height: 1; white-space: nowrap; transition: transform .2s, background-color .2s, box-shadow .2s; }
.pc .btn:hover { transform: translateY(-2px); }
.pc .btn-main { background: var(--gold); color: var(--ink); }
.pc .btn-main:hover { background: color-mix(in srgb, var(--gold) 80%, white); }
.pc .btn-light { background: var(--paper); color: var(--ink); }
.pc .btn-light:hover { background: var(--mint); }
.pc .btn-line { box-shadow: inset 0 0 0 1px color-mix(in srgb, var(--ink) 35%, transparent); }
.pc .btn-line:hover { box-shadow: inset 0 0 0 2px var(--green); }
.pc .btn-green { background: var(--green); color: var(--paper); }
.pc .btn-green:hover { background: var(--deep); }
.acts { display: flex; flex-wrap: wrap; gap: 12px; }

.bar { position: sticky; z-index: 10; top: 0; background: var(--green); color: var(--paper); }
.bar nav { display: flex; align-items: center; justify-content: space-between; gap: 24px; height: 80px; }
.logo { display: flex; align-items: center; gap: 12px; }
.logo svg { color: var(--gold); }
.logo span { max-width: 130px; font: 400 23px/1.02 "Gupter", serif; }
.links { display: flex; gap: 28px; font-size: 15px; font-weight: 500; white-space: nowrap; }
.links a, .tel, .foot li a { transition: color .2s; }
.links a:hover, .tel:hover, .foot li a:hover { color: var(--gold); }
.tools { display: flex; align-items: center; gap: 18px; font-size: 15px; }
.tel { font-weight: 500; white-space: nowrap; }
.lang { display: flex; }
.lang button { min-width: 34px; height: 40px; padding: 0 5px; font-size: 14px; font-weight: 500; white-space: nowrap; color: var(--pale); }
.lang button[aria-pressed="true"] { color: var(--paper); text-decoration: underline; text-decoration-color: var(--gold); text-decoration-thickness: 2px; text-underline-offset: 6px; }
.pc .tools .btn { height: 44px; padding: 0 20px; font-size: 15px; }
.menu { display: none; width: 44px; height: 44px; align-items: center; justify-content: center; }
.menu .lucide-x, .bar.open .menu .lucide-menu { display: none; }
.bar.open .menu .lucide-x { display: block; }
.panel { display: none; }
@keyframes appear { from { opacity: 0; } }

.hero { display: flex; align-items: center; min-height: max(620px, calc(100vh - 80px)); min-height: max(620px, calc(100svh - 80px)); padding: 48px 0; background: var(--green); color: var(--paper); }
.hero .grid { grid-template-rows: auto auto; row-gap: 36px; }
.hero-text { grid-column: 1 / span 6; align-self: end; }
.hero h1 span { display: block; }
.gold { color: var(--gold); }
.hero-text > p { max-width: 500px; margin: 24px 0 32px; color: var(--pale); }
.hero-photo { position: relative; grid-column: 7 / span 6; grid-row: 1 / span 2; height: min(620px, calc(100vh - 176px)); height: min(620px, calc(100svh - 176px)); min-height: 480px; margin-left: 40px; }
.hero-photo img { border-radius: 20px; object-position: 50% 18%; }
.badge { position: absolute; left: -28px; top: 32px; padding: 11px 22px; border-radius: 999px; background: var(--gold); color: var(--ink); font-size: 16px; font-weight: 500; line-height: 1.4; }
.facts { grid-column: 1 / span 6; display: grid; grid-template-columns: repeat(3, auto); justify-content: space-between; align-self: start; border-top: 1px solid var(--line-dark); padding-top: 24px; }
.facts a { padding-left: 24px; border-left: 1px solid var(--line-dark); transition: transform .2s; }
.facts a:first-child { padding-left: 0; border: 0; }
.facts a:hover { transform: translateY(-2px); }
.facts b { display: block; font: 400 31px/1.15 "Gupter", "Noto Serif SC", serif; }
.facts span { font-size: 15px; line-height: 1.4; color: var(--pale); }

.visit { padding: 104px 0; }
.visit .photo { grid-column: 1 / span 6; position: relative; }
.visit .photo img { position: absolute; inset: 0; transition: transform .6s; }
.visit .photo:hover img { transform: scale(1.02); }
.visit .grid > div:last-child { grid-column: 7 / span 6; padding: 8px 0 0 16px; }
.lead { margin-top: 18px; font-size: 20px; line-height: 1.5; }
.visit h3 { margin-top: 32px; }
.visit ol { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); margin-top: 14px; border-top: 1px solid var(--line); }
.visit ol li { padding: 16px 20px 18px 0; border-bottom: 1px solid var(--line); }
.visit ol li:nth-child(even) { padding: 16px 0 18px 24px; border-left: 1px solid var(--line); }
.visit ol span { display: block; margin-top: 3px; font-size: 16px; line-height: 1.5; color: var(--soft); }
.visit ul { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 10px 24px; margin-top: 14px; font-size: 16px; line-height: 1.45; }
.visit ul li { position: relative; padding-left: 28px; }
.visit ul svg { position: absolute; left: 0; top: 3px; color: var(--green); }

.services { padding: 112px 0; background: var(--mint); }
.services .grid > div:first-child { grid-column: 1 / span 4; display: flex; flex-direction: column; align-items: flex-start; }
.services .photo { flex: 1 0 300px; position: relative; width: 100%; max-width: 330px; margin-top: 40px; }
.services .photo img { position: absolute; inset: 0; object-position: 76% 30%; }
.services .grid > div:first-child p { max-width: 330px; margin: 20px 0 28px; color: var(--soft); }
.services .grid > div:last-child { grid-column: 5 / span 8; }
.group + .group { margin-top: 48px; }
.group h3 { font-size: 30px; padding-bottom: 14px; color: var(--green); }
.group li { border-top: 1px solid var(--line); }
.group li:last-child { border-bottom: 1px solid var(--line); }
.group a { display: flex; column-gap: 24px; align-items: center; padding: 17px 0; }
.group a > div { flex: 1; min-width: 0; }
.group b { font-size: 19px; line-height: 1.35; }
.group span { display: block; margin-top: 2px; font-size: 16px; line-height: 1.5; color: var(--soft); }
.group em { text-align: right; white-space: nowrap; }
.group small { margin-right: 6px; font-size: 14px; color: var(--soft); }
.group strong { font-size: 19px; font-weight: 500; font-variant-numeric: tabular-nums; }
.group a > svg { flex: none; color: var(--green); transition: transform .2s; }
.group a:hover > svg { transform: translateX(4px); }
.group a:hover b { text-decoration: underline; text-decoration-thickness: 1px; text-underline-offset: 5px; }

.team { padding: 112px 0; }
.head { display: flex; align-items: end; justify-content: space-between; gap: 40px; margin-bottom: 48px; }
.head p { flex: none; max-width: 320px; font-size: 16px; color: var(--soft); }
.people { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 56px 40px; }
.people article { display: grid; grid-template-columns: 240px minmax(0, 1fr); gap: 28px; align-items: center; }
.people article:first-child { grid-column: 1 / -1; grid-template-columns: minmax(0, 7fr) minmax(0, 5fr); gap: 72px; }
.people .photo { height: 300px; transition: transform .3s; }
.people article:hover .photo { transform: translateY(-3px); }
.people article:first-child .photo { height: 480px; }
.people article:first-child h3 { font-size: 40px; line-height: 1.1; }
.people p { color: var(--soft); font-size: 16px; }
.people article:first-child p { font-size: 18px; }
.people .role { margin: 4px 0 12px; color: var(--green); font-weight: 500; }
.people .btn { margin-top: 28px; }

.reviews { padding: 104px 0; background: var(--green); color: var(--paper); }
.reviews .intro { grid-column: 1 / span 4; }
.pc .reviews h2 { font-size: 44px; }
.reviews .intro p { max-width: 280px; margin-top: 16px; font-size: 16px; color: var(--pale); }
.reviews figure { grid-column: 5 / span 8; }
.reviews blockquote { font-size: 38px; line-height: 1.26; text-wrap: pretty; }
.reviews figcaption, .reviews li div { display: flex; flex-wrap: wrap; column-gap: 12px; margin-top: 22px; font-size: 16px; }
.reviews figcaption span, .reviews li span { color: var(--gold); }
.reviews ul { grid-column: 1 / -1; display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); margin: 60px 0 44px; border-top: 1px solid var(--line-dark); }
.reviews li { display: flex; flex-direction: column; justify-content: space-between; padding: 30px 32px 6px; border-left: 1px solid var(--line-dark); }
.reviews li:first-child { padding-left: 0; border: 0; }
.reviews .acts { grid-column: 1 / -1; }

.faq { padding: 24px 0 112px; }
.faq .grid > div:first-child { grid-column: 1 / span 4; }
.faq .grid > div:first-child p { max-width: 300px; margin: 20px 0 28px; color: var(--soft); }
.faq .grid > div:last-child { grid-column: 5 / span 8; }
.faq details { border-top: 1px solid var(--line); }
.faq details:last-child { border-bottom: 1px solid var(--line); }
.faq summary { display: flex; align-items: center; justify-content: space-between; gap: 20px; min-height: 72px; padding: 14px 0; font-size: 20px; font-weight: 500; line-height: 1.35; cursor: pointer; list-style: none; }
.faq summary::-webkit-details-marker { display: none; }
.faq summary svg { color: var(--green); transition: transform .3s; }
.faq details[open] summary svg { transform: rotate(45deg); }
.faq details p { max-width: 640px; padding: 0 44px 26px 0; color: var(--soft); }

.contact { padding: 104px 0; background: var(--mint); }
.contact .grid > div:first-child { grid-column: 1 / span 5; }
.contact address { margin-top: 26px; font: 400 26px/1.25 "Gupter", "Noto Serif SC", serif; }
.contact .grid > div:first-child > p { max-width: 380px; margin-top: 8px; color: var(--soft); }
.big { display: inline-flex; align-items: center; gap: 12px; margin-top: 20px; min-height: 44px; font-size: 22px; font-weight: 500; }
.big:hover span { text-decoration: underline; text-decoration-thickness: 1px; text-underline-offset: 5px; }
.big svg { color: var(--green); }
.contact dl { margin: 20px 0 30px; border-top: 1px solid var(--line); }
.contact dl div { display: flex; justify-content: space-between; gap: 16px; padding: 13px 0; border-bottom: 1px solid var(--line); }
.contact dd { color: var(--soft); white-space: nowrap; }
.sheet { grid-column: 6 / span 7; margin-left: 24px; padding: 36px; border: 1px solid var(--line); border-radius: 6px; background: var(--paper); scroll-margin-top: 20px; }
.sheet h3 { font-size: 36px; }
.sheet h3 + p { margin-top: 6px; font-size: 16px; color: var(--soft); }
.sheet form { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 20px; align-items: start; }
.full { grid-column: 1 / -1; }
.field input, .field select { scroll-margin-top: 210px; }
.field label { display: block; margin-bottom: 6px; font-size: 15px; font-weight: 500; line-height: 1.3; }
.field input, .field select { display: block; width: 100%; height: 50px; padding: 0 14px; border: 1px solid #72807a; border-radius: 6px; background-color: #ffffff; font-size: 16px; }
.field select { appearance: none; padding-right: 40px; background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='8' fill='none' stroke='%23101a16' stroke-width='1.6'%3E%3Cpath d='M1 1.5l5 5 5-5'/%3E%3C/svg%3E"); background-repeat: no-repeat; background-position: right 15px center; }
.field [aria-invalid="true"] { border: 2px solid #b3261e; padding-left: 13px; }
.error { margin-top: 7px; font-size: 15px; font-weight: 500; line-height: 1.35; color: #b3261e; }
.done { padding: 56px 0; text-align: center; }
.done > svg { display: block; margin: 0 auto 16px; color: var(--green); }
.done p { max-width: 440px; margin: 12px auto 26px !important; text-wrap: balance; }
.pc .done > button { display: block; margin: 14px auto 0; min-height: 44px; padding: 0 12px; font-size: 16px; font-weight: 500; text-decoration: underline; text-underline-offset: 5px; }

.insurance { padding: 104px 0 112px; }
.insurance h2 + p { margin-top: 18px; color: var(--soft); }
.insurance ul { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); margin-top: 48px; border: 1px solid var(--line); }
.insurance li { padding: 32px 32px 36px; transition: background-color .3s, transform .3s; }
.insurance li + li { border-left: 1px solid var(--line); }
.insurance li svg { color: var(--green); }
.insurance h3 { margin: 18px 0 8px; }
.insurance li p { font-size: 16px; color: var(--soft); }

.urgent { overflow: hidden; position: relative; background: var(--deep); color: var(--paper); }
.urgent img { position: absolute; right: 0; top: 0; width: 60%; object-position: 50% 40%; }
.shade { position: absolute; inset: 0; background: linear-gradient(90deg, var(--deep) 41%, color-mix(in srgb, var(--deep) 0%, transparent) 72%); }
.urgent .wrap { position: relative; padding-top: 72px; padding-bottom: 72px; }
.urgent .grid > div { grid-column: 1 / span 6; }
.pc .urgent h2 { font-size: 50px; }
.urgent p { max-width: 470px; margin-top: 18px; color: var(--pale); }
.urgent p b { color: var(--paper); }
.urgent .acts { margin-top: 28px; }

.foot { padding: 80px 0 36px; background: var(--green); color: var(--paper); font-size: 16px; }
.foot .grid > div { grid-column: span 3; }
.foot .logo + p { max-width: 240px; margin-top: 18px; color: var(--pale); }
.pc .foot h3 { margin-bottom: 14px; font-size: 22px; color: var(--gold); }
.foot li { padding: 4px 0; }
.foot li a { display: inline-block; transition: color .2s, transform .2s; }
.foot li a:hover { transform: translateX(3px); }
.foot dl div { padding: 4px 0; }
.foot dd { font-size: 15px; color: var(--pale); }
.two { columns: 2; column-gap: 20px; }
.foot .legal { grid-column: 1 / -1; margin-top: 56px; padding-top: 22px; border-top: 1px solid var(--line-dark); font-size: 13px; color: var(--pale); }

@media (max-width: 1199px) {
  .links, .tel { display: none; }
  .menu { display: flex; }
  .bar.open .panel { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); align-content: start; column-gap: 40px; position: absolute; left: 0; right: 0; top: 100%; height: calc(100vh - 100%); height: calc(100dvh - 80px); overflow-y: auto; padding: 16px 40px 32px; border-top: 1px solid var(--line-dark); background: var(--green); animation: appear .2s; }
  .panel > a { padding: 13px 0; border-bottom: 1px solid var(--line-dark); font: 400 28px/1.25 "Gupter", "Noto Serif SC", serif; }
  .panel .acts { grid-column: 1 / -1; margin-top: 28px; }
  .grid { column-gap: 24px; }
  .pc h1 { font-size: 54px; }
  .pc h2 { font-size: 46px; }
  .hero-photo { margin-left: 28px; }
  .facts b { font-size: 26px; }
  .facts a { padding-left: 16px; }
  .facts { column-gap: 12px; }
  .visit ol, .visit ul { grid-template-columns: minmax(0, 1fr); }
  .visit ol li:nth-child(even) { padding: 16px 0 18px; border-left: 0; }
  .people article { grid-template-columns: minmax(0, 1fr); align-items: start; align-content: start; }
  .people article:first-child { gap: 40px; align-items: center; }
  .people .photo { height: 340px; }
  .people article:first-child .photo { height: 420px; }
  .reviews blockquote { font-size: 32px; }
  .sheet { margin-left: 0; padding: 28px; }
  .contact dl { font-size: 16px; }
}
@media (max-width: 899px) {
  .hero { display: block; min-height: 0; padding: 44px 0 48px; }
  .hero-text, .hero-photo, .facts, .visit .photo, .visit .grid > div:last-child, .services .grid > div:first-child, .services .grid > div:last-child, .reviews .intro, .reviews figure, .faq .grid > div:first-child, .faq .grid > div:last-child, .contact .grid > div:first-child, .sheet { grid-column: 1 / -1; }
  .hero-photo { grid-row: auto; height: 440px; min-height: 0; margin: 0; }
  .badge { left: 16px; top: 16px; }
  .visit .photo { height: 420px; }
  .visit .grid > div:last-child { padding: 36px 0 0; }
  .visit ol, .visit ul { grid-template-columns: repeat(2, minmax(0, 1fr)); }
  .visit ol li:nth-child(even) { padding: 16px 0 18px 24px; border-left: 1px solid var(--line); }
  .services, .team, .contact, .insurance, .reviews { padding: 80px 0; }
  .faq { padding: 0 0 80px; }
  .pc .urgent h2 { font-size: 40px; }
  .reviews ul { grid-template-columns: minmax(0, 1fr); margin: 40px 0 28px; }
  .reviews li, .reviews li:first-child { padding: 22px 0; border-left: 0; border-bottom: 1px solid var(--line-dark); }
  .reviews li div { margin-top: 10px; }
  .insurance ul { grid-template-columns: minmax(0, 1fr); margin-top: 32px; }
  .insurance li { padding: 24px 22px 26px; }
  .insurance li + li { border-left: 0; border-top: 1px solid var(--line); }
  .urgent img { width: 52%; }
  .services .photo { flex: none; max-width: none; height: 300px; margin-top: 32px; }
  .services .grid > div:last-child, .reviews figure, .faq .grid > div:last-child, .sheet { margin-top: 40px; }
  .people article:first-child { grid-template-columns: minmax(0, 1fr); gap: 28px; }
  .foot .grid > div { grid-column: span 6; margin-bottom: 32px; }
  .foot .legal { margin-top: 8px; }
}
@media (max-width: 699px) {
  html { scroll-padding-top: 72px; }
  .pc { font-size: 17px; }
  .wrap { padding: 0 20px; }
  .bar nav { height: 72px; gap: 8px; }
  .logo { gap: 8px; }
  .logo svg { width: 28px; }
  .logo span { max-width: 100px; font-size: 20px; }
  .tools { gap: 4px; }
  .lang button { min-width: 32px; padding: 0 4px; }
  .pc .tools .btn { height: 42px; margin-left: 4px; padding: 0 14px; }
  .menu { width: 40px; margin-right: -7px; }
  .bar.open .panel { grid-template-columns: minmax(0, 1fr); height: calc(100dvh - 72px); padding: 6px 20px 24px; }
  .panel > a { padding: 10px 0; font-size: 24px; }
  .panel .acts { margin-top: 20px; }
  .pc .panel .btn, .pc .hero .btn, .pc .reviews .btn, .pc .urgent .btn { width: 100%; justify-content: space-between; }
  .panel .btn > span, .hero .btn > span, .reviews .btn > span, .urgent .btn > span { flex: 1; }
  .acts { flex-direction: column; align-items: flex-start; gap: 10px; }
  .pc h1 { font-size: 43px; }
  .pc h2, .pc .reviews h2, .pc .urgent h2 { font-size: 38px; }
  .hero { padding: 30px 0 40px; }
  .hero .grid { row-gap: 26px; }
  .hero-text > p { margin: 14px 0 22px; line-height: 1.5; }
  .hero-photo { height: 370px; }
  .facts { padding-top: 0; border: 0; column-gap: 10px; }
  .facts a { padding-left: 12px; }
  .facts b { font-size: 21px; }
  .facts span { display: block; font-size: 14px; text-wrap: balance; }
  .visit { padding: 48px 0 64px; }
  .visit .photo { height: 340px; }
  .visit .grid > div:last-child { padding-top: 28px; }
  .lead { font-size: 18px; }
  .visit ol, .visit ul { grid-template-columns: minmax(0, 1fr); }
  .visit ol li, .visit ol li:nth-child(even) { padding: 14px 0 15px; border-left: 0; }
  .grid { grid-template-columns: minmax(0, 1fr); }
  .services, .team, .contact, .insurance, .reviews { padding: 64px 0; }
  .faq { padding: 0 0 64px; }
  .urgent .grid > div { grid-column: 1 / -1; }
  .services .photo { height: 230px; }
  .group a { column-gap: 14px; }
  .group em small { display: block; margin: 0 0 -4px; }
  .group b, .group strong { font-size: 18px; }
  .head { display: block; margin-bottom: 32px; }
  .head p { margin-top: 12px; }
  .people { grid-template-columns: minmax(0, 1fr); gap: 44px; }
  .people article { gap: 20px; }
  .people .photo, .people article:first-child .photo { height: 330px; }
  .people article:first-child h3 { font-size: 32px; }
  .people article:first-child p { font-size: 17px; }
  .reviews blockquote { font-size: 27px; line-height: 1.3; }
  .faq summary { min-height: 64px; font-size: 18px; }
  .faq details p { padding-right: 24px; }
  .sheet { padding: 26px 18px; }
  .sheet form { grid-template-columns: minmax(0, 1fr); gap: 16px; }
  .urgent img { width: 100%; height: 300px; }
  .shade { background: linear-gradient(180deg, color-mix(in srgb, var(--deep) 0%, transparent) 150px, var(--deep) 300px); }
  .urgent .wrap { padding-top: 280px; padding-bottom: 48px; }
  .foot { padding-top: 56px; }
  .foot .grid > div { grid-column: 1 / -1; }
}
@media (max-width: 379px) { .pc h1 { font-size: 37px; } .logo span { font-size: 18px; max-width: 88px; } .pc .tools .btn { padding: 0 10px; } .facts b { font-size: 18px; } }
html[lang="zh-CN"] .pc { word-break: keep-all; overflow-wrap: anywhere; }
html[lang="zh-CN"] .pc h1, html[lang="zh-CN"] .pc h2, html[lang="zh-CN"] .pc h3, html[lang="zh-CN"] .pc blockquote { font-weight: 500; letter-spacing: 0; line-height: 1.32; }
html[lang="zh-CN"] .pc h1 { font-size: 54px; }
html[lang="zh-CN"] .pc h2 { font-size: 46px; }
html[lang="zh-CN"] .pc .reviews h2, html[lang="zh-CN"] .pc .urgent h2 { font-size: 40px; }
html[lang="zh-CN"] .pc h3 { font-size: 24px; }
html[lang="zh-CN"] .pc .sheet h3 { font-size: 30px; }
html[lang="zh-CN"] .pc .reviews blockquote { font-size: 30px; line-height: 1.55; }
html[lang="zh-CN"] .pc .facts b { font-size: 26px; font-weight: 500; }
html[lang="zh-CN"] .pc .foot h3 { font-size: 20px; }
@media (max-width: 1199px) { html[lang="zh-CN"] .pc h1 { font-size: 44px; } html[lang="zh-CN"] .pc h2 { font-size: 38px; } html[lang="zh-CN"] .pc .facts b { font-size: 22px; } }
@media (max-width: 699px) { html[lang="zh-CN"] .pc h1 { font-size: 37px; } html[lang="zh-CN"] .pc h2, html[lang="zh-CN"] .pc .reviews h2, html[lang="zh-CN"] .pc .urgent h2 { font-size: 32px; } html[lang="zh-CN"] .pc .reviews blockquote { font-size: 22px; } html[lang="zh-CN"] .pc .facts b { font-size: 18px; } }
@media (prefers-reduced-motion: reduce) { .pc *, .pc *::before, .pc *::after { animation: none !important; transition: none !important; } }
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

/** CONTENT.colors as CSS variables: green becomes --green. */
function colorVars(): Record<string, string> {
  return Object.fromEntries(Object.entries(CONTENT.colors).map(([name, value]) => ["--" + name, value]));
}

/** Closer view of a team photo. For your own portraits set zoom to 1 and focus to "50% 30%". */
function cropStyle(photo: string) {
  const { focus, zoom } = (CONTENT.crops as Record<string, { focus: string; zoom: number }>)[photo];
  return { objectPosition: focus, transformOrigin: focus, transform: `scale(${zoom})` };
}

const FIELDS = ["name", "phone", "service", "day", "time"] as const;
type FieldName = (typeof FIELDS)[number];

/** Names of the fields that still need fixing, in form order. */
function checkBooking(form: HTMLFormElement): FieldName[] {
  const value = (name: string) => String(new FormData(form).get(name) ?? "").trim();
  const day = value("day");
  const wrong: Record<FieldName, boolean> = {
    name: !value("name"),
    phone: value("phone").replace(/\D/g, "").length < 7,
    service: !value("service"),
    day: !day || new Date(day + "T23:59") < new Date() || CONTENT.book.closedDays.includes(new Date(day + "T12:00").getDay()),
    time: !value("time"),
  };
  return FIELDS.filter((name) => wrong[name]);
}

/** Selects the service when a visitor arrives from a service line. */
function preselect(value: string): void {
  const select = document.getElementById("book-service");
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
      <svg width="34" height="38" viewBox="0 0 34 38" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinejoin="round" aria-hidden="true"><path d="M17 6.5C13 2 3 2.5 2.5 11.5 2.2 18 5.5 20 6.5 27c.7 5 1.5 8.5 4 8.5 3.5 0 2.3-10 6.5-10s3 10 6.5 10c2.5 0 3.3-3.5 4-8.5 1-7 4.3-9 4-15.5C31 2.5 21 2 17 6.5Z" /></svg>
      <span>{t(CONTENT.brand)}</span>
    </a>
  );
}

function CallButton({ main = false }: { main?: boolean }) {
  const t = useT();
  return <a className={main ? "btn btn-main" : "btn btn-light"} href={CONTENT.phoneLink}><span><span>{t(CONTENT.nav.call)}</span> <span>{t(CONTENT.phone)}</span></span><Phone size={18} aria-hidden="true" /></a>;
}

function BookButton() {
  const t = useT();
  return <a className="btn btn-main" href="#book"><span>{t(CONTENT.nav.bookLong)}</span><ArrowRight size={18} aria-hidden="true" /></a>;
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
        <Logo />
        <div className="links">
          <a href="#visit">{t(c.visit)}</a>
          <a href="#services">{t(c.services)}</a>
          <a href="#team">{t(c.team)}</a>
          <a href="#insurance">{t(c.insurance)}</a>
          <a href="#urgent">{t(c.urgent)}</a>
          <a href="#contact">{t(c.contact)}</a>
        </div>
        <div className="tools">
          <div className="lang" role="group" aria-label={t(c.language)}>
            <button type="button" data-lang="en" aria-pressed={lang === "en"} onClick={() => setLang("en")}>EN</button>
            <button type="button" data-lang="zh" aria-pressed={lang === "zh"} onClick={() => setLang("zh")}>中文</button>
          </div>
          <a className="tel" href={CONTENT.phoneLink}>{t(CONTENT.phone)}</a>
          <a className="btn btn-main" href="#book">{t(c.book)}</a>
          <button type="button" className="menu" data-menu aria-label={t(c.menu)} aria-controls="site-menu" aria-expanded={open} onClick={() => setOpen(!open)}>
            <Menu size={26} aria-hidden="true" /><X size={26} aria-hidden="true" />
          </button>
        </div>
      </nav>
      <div className="panel" id="site-menu" onClick={() => setOpen(false)} data-panel>
        <a href="#visit">{t(c.visit)}</a>
        <a href="#services">{t(c.services)}</a>
        <a href="#team">{t(c.team)}</a>
        <a href="#reviews">{t(c.reviews)}</a>
        <a href="#insurance">{t(c.insurance)}</a>
        <a href="#questions">{t(c.questions)}</a>
        <a href="#contact">{t(c.contact)}</a>
        <a href="#urgent">{t(c.urgent)}</a>
        <div className="acts"><BookButton /><CallButton /></div>
      </div>
    </header>
  );
}

function Hero() {
  const t = useT();
  const c = CONTENT.hero;
  return (
    <section className="hero" id="top">
      <div className="wrap grid">
        <div className="hero-text">
          <h1><span>{t(c.title)}</span> <span className="gold">{t(c.place)}</span></h1>
          <p>{t(c.text)}</p>
          <div className="acts"><BookButton /><CallButton /></div>
        </div>
        <div className="hero-photo">
          <img src={CONTENT.photos.hero} data-photo="hero" alt={t(c.photoAlt)} fetchPriority="high" />
          <p className="badge">{t(c.badge)}</p>
        </div>
        <div className="facts">{c.facts.map((fact, i) => <a key={i} href={fact.href}><b>{t(fact.name)}</b><span>{t(fact.text)}</span></a>)}</div>
      </div>
    </section>
  );
}

function Visit() {
  const t = useT();
  const c = CONTENT.visit;
  return (
    <section className="visit" id="visit">
      <div className="wrap grid">
        <div className="photo"><img src={CONTENT.photos.visit} data-photo="visit" alt={t(c.photoAlt)} loading="lazy" /></div>
        <div>
          <h2>{t(c.title)}</h2>
          <p className="lead">{t(c.lead)}</p>
          <h3>{t(c.stepsLabel)}</h3>
          <ol>{c.steps.map((step, i) => <li key={i}><b>{t(step.name)}</b><span>{t(step.text)}</span></li>)}</ol>
          <h3>{t(c.bringLabel)}</h3>
          <ul>{c.bring.map((item, i) => <li key={i}><Check size={18} aria-hidden="true" /><span>{t(item)}</span></li>)}</ul>
        </div>
      </div>
    </section>
  );
}

function Services() {
  const t = useT();
  const c = CONTENT.services;
  return (
    <section className="services" id="services">
      <div className="wrap grid">
        <div>
          <h2>{t(c.title)}</h2>
          <p>{t(c.text)}</p>
          <CallButton />
          <div className="photo"><img src={CONTENT.photos.services} data-photo="services" alt={t(c.photoAlt)} loading="lazy" /></div>
        </div>
        <div>
          {c.groups.map((group, g) => (
            <div className="group" key={g}>
              <h3>{t(group.name)}</h3>
              <ul>
                {group.items.map((item, i) => (
                  <li key={i}>
                    <a {...(group.byPhone ? { href: CONTENT.phoneLink } : { href: "#book", onClick: () => preselect(item.name.en), "data-service": item.name.en })}>
                      <div><b>{t(item.name)}</b><span>{t(item.text)}</span></div>
                      <em>{item.from && <small>{t(c.from)}</small>}<strong>{t(item.price)}</strong></em>
                      {group.byPhone ? <Phone size={20} aria-hidden="true" /> : <ArrowRight size={20} aria-hidden="true" />}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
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
        <div className="head"><h2>{t(c.title)}</h2><p>{t(c.note)}</p></div>
        <div className="people">
          {c.people.map((person, i) => {
            const photo = `team${i + 1}` as keyof typeof CONTENT.photos;
            return (
              <article key={i}>
                <div className="photo"><img src={CONTENT.photos[photo]} data-photo={photo} style={cropStyle(photo)} alt={t(person.alt)} loading="lazy" /></div>
                <div>
                  <h3>{t(person.name)}</h3>
                  <p className="role">{t(person.role)}</p>
                  <p>{t(person.text)}</p>
                  {i === 0 && <BookButton />}
                </div>
              </article>
            );
          })}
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
      <div className="wrap grid">
        <div className="intro"><h2>{t(c.title)}</h2><p>{t(c.note)}</p></div>
        <figure>
          <blockquote>{t(c.main.text)}</blockquote>
          <figcaption><b>{t(c.main.name)}</b><span>{t(c.main.job)}</span></figcaption>
        </figure>
        <ul>
          {c.items.map((item, i) => (
            <li key={i}><p>{t(item.text)}</p><div><b>{t(item.name)}</b><span>{t(item.job)}</span></div></li>
          ))}
        </ul>
        <div className="acts"><BookButton /><CallButton /></div>
      </div>
    </section>
  );
}

function Questions() {
  const t = useT();
  const c = CONTENT.faq;
  return (
    <section className="faq" id="questions">
      <div className="wrap grid">
        <div><h2>{t(c.title)}</h2><p>{t(c.text)}</p><a className="btn btn-line" href={CONTENT.phoneLink}><span><span>{t(CONTENT.nav.call)}</span> <span>{t(CONTENT.phone)}</span></span><Phone size={18} aria-hidden="true" /></a></div>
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
        <div className="full"><h3>{t(c.title)}</h3><p>{t(c.text)}</p></div>
        <div className="field"><label htmlFor="book-name">{t(c.name)}</label><input {...props("name")} autoComplete="name" />{error("name", c.nameError)}</div>
        <div className="field"><label htmlFor="book-phone">{t(c.phone)}</label><input {...props("phone")} type="tel" autoComplete="tel" />{error("phone", c.phoneError)}</div>
        <div className="field"><label htmlFor="book-service">{t(c.service)}</label><select {...props("service")} defaultValue=""><option value="">{t(c.choose)}</option>{CONTENT.services.groups.map((group) => group.items.map((item) => <option key={item.name.en} value={item.name.en}>{t(item.name)}</option>))}</select>{error("service", c.serviceError)}</div>
        <div className="field"><label htmlFor="book-patient">{t(c.patient)}</label><select id="book-patient" name="patient" defaultValue="new"><option value="new">{t(c.patientNew)}</option><option value="returning">{t(c.patientBack)}</option></select></div>
        <div className="field"><label htmlFor="book-day">{t(c.day)}</label><input {...props("day")} type="date" />{error("day", c.dayError)}</div>
        <div className="field"><label htmlFor="book-time">{t(c.time)}</label><select {...props("time")} defaultValue=""><option value="">{t(c.chooseTime)}</option>{c.times.map((time, i) => <option key={i} value={time.en}>{t(time)}</option>)}</select>{error("time", c.timeError)}</div>
        <div className="field full"><label htmlFor="book-insurance">{t(c.insurance)}</label><input id="book-insurance" name="insurance" /></div>
        <button type="submit" className="btn btn-green full">{t(c.send)}</button>
      </form>
      <div className="done" role="status" hidden={!done} data-done>
        <CircleCheck size={48} strokeWidth={1.5} aria-hidden="true" />
        <h3>{t(c.doneTitle)}</h3>
        <p>{t(c.doneText)}</p>
        <CallButton main />
        <button type="button" onClick={() => setDone(false)} data-again>{t(c.again)}</button>
      </div>
    </div>
  );
}

function Contact() {
  const t = useT();
  const c = CONTENT.contact;
  return (
    <section className="contact" id="contact">
      <div className="wrap grid">
        <div>
          <h2>{t(c.title)}</h2>
          <address>{t(c.street)}</address>
          <p>{t(c.way)}</p>
          <a className="big" href={CONTENT.phoneLink}><Phone size={20} aria-hidden="true" /><span>{t(CONTENT.phone)}</span></a>
          <dl>{c.hours.map((line, i) => <div key={i}><dt>{t(line.day)}</dt><dd>{t(line.time)}</dd></div>)}</dl>
          <a className="btn btn-line" href={CONTENT.mapLink} data-map><span>{t(c.map)}</span><MapPin size={18} aria-hidden="true" /></a>
        </div>
        <BookingForm />
      </div>
    </section>
  );
}

function Insurance() {
  const t = useT();
  const c = CONTENT.insurance;
  const icons = [ShieldCheck, Wallet, CalendarDays];
  return (
    <section className="insurance" id="insurance">
      <div className="wrap">
        <h2>{t(c.title)}</h2>
        <p>{t(c.text)}</p>
        <ul>{c.items.map((item, i) => { const Icon = icons[i]; return <li key={i}><Icon size={28} strokeWidth={1.6} aria-hidden="true" /><h3>{t(item.name)}</h3><p>{t(item.text)}</p></li>; })}</ul>
      </div>
    </section>
  );
}

function Urgent() {
  const t = useT();
  const c = CONTENT.urgent;
  return (
    <section className="urgent" id="urgent">
      <img src={CONTENT.photos.urgent} data-photo="urgent" alt="" loading="lazy" />
      <div className="shade" />
      <div className="wrap grid">
        <div>
          <h2>{t(c.title)}</h2>
          <p>{t(c.text)}</p>
          <p><b>{t(c.danger)}</b></p>
          <div className="acts"><CallButton main /><a className="btn btn-light" href="#book" onClick={() => preselect(c.service.en)} data-service={c.service.en}><span>{t(c.book)}</span><ArrowRight size={18} aria-hidden="true" /></a></div>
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
      <div className="wrap grid">
        <div><Logo /><p>{t(c.text)}</p></div>
        <div>
          <h3>{t(c.visit)}</h3>
          <ul><li>{t(CONTENT.contact.street)}</li><li><a href={CONTENT.phoneLink}>{t(CONTENT.phone)}</a></li><li><a href="#book">{t(n.bookLong)}</a></li></ul>
        </div>
        <div>
          <h3>{t(c.hours)}</h3>
          <dl>{CONTENT.contact.hours.map((line, i) => <div key={i}><dt>{t(line.day)}</dt><dd>{t(line.time)}</dd></div>)}</dl>
        </div>
        <div>
          <h3>{t(c.pages)}</h3>
          <ul className="two">
            <li><a href="#visit">{t(n.visit)}</a></li>
            <li><a href="#services">{t(n.services)}</a></li>
            <li><a href="#team">{t(n.team)}</a></li>
            <li><a href="#reviews">{t(n.reviews)}</a></li>
            <li><a href="#insurance">{t(n.insurance)}</a></li>
            <li><a href="#questions">{t(n.questions)}</a></li>
            <li><a href="#contact">{t(n.contact)}</a></li>
            <li><a href="#urgent">{t(n.urgent)}</a></li>
          </ul>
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
      <div className="pc" style={colorVars() as CSSProperties}>
        <style>{CSS}</style>
        <Bar lang={lang} setLang={change} />
        <main>
          <Hero />
          <Visit />
          <Services />
          <Team />
          <Reviews />
          <Insurance />
          <Questions />
          <Contact />
          <Urgent />
        </main>
        <Footer />
      </div>
    </LangContext.Provider>
  );
}

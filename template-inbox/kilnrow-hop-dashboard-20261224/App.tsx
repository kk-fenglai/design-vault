// Kilnrow: a hop farm dashboard over an aerial map. Needs React 18+ and lucide-react. The stylesheet and fonts are included.
// Change words, people, photos and figures in CONTENT (English and Chinese sit side by side).
// All figures are sample data. Replace CONTENT with your own API data. If you change the farm photo, redraw PLACES.

import { createContext, useCallback, useContext, useEffect, useRef, useState } from "react";
import type { CSSProperties, ReactNode } from "react";
import { Bell, ChartNoAxesColumn, Check, ChevronDown, Layers, LayoutGrid, Map as MapIcon, Maximize2, MessageCircle, Search as SearchIcon, SlidersHorizontal, Users, Wheat, X } from "lucide-react";
import type { LucideIcon } from "lucide-react";

const CONTENT = {
  brand: { en: "Kilnrow", zh: "Kilnrow" },
  defaultLang: "en",
  pageTitle: { en: "{brand} · Hop farm dashboard", zh: "{brand} · 酒花农场仪表盘" },
  images: {
    farm: "https://images.pexels.com/photos/31953699/pexels-photo-31953699.jpeg?auto=compress&cs=tinysrgb&w=2000",
    cones: "https://images.pexels.com/photos/41279853/pexels-photo-41279853.jpeg?auto=compress&cs=tinysrgb&fit=crop&w=640&h=320",
  },
  people: {
    nora: { name: "Nora K.", face: [0.45, 0.2, 2], photo: "https://images.pexels.com/photos/33087038/pexels-photo-33087038.jpeg?auto=compress&cs=tinysrgb&fit=crop&w=240&h=240" },
    abel: { name: "Abel R.", face: [0.49, 0.36, 1.25], photo: "https://images.pexels.com/photos/34719253/pexels-photo-34719253.jpeg?auto=compress&cs=tinysrgb&fit=crop&w=240&h=240" },
    signe: { name: "Signe L.", face: [0.5, 0.4, 1.12], photo: "https://images.pexels.com/photos/36116893/pexels-photo-36116893.jpeg?auto=compress&cs=tinysrgb&fit=crop&w=240&h=240" },
    tomas: { name: "Tomas W.", face: [0.72, 0.5, 1.2], photo: "https://images.pexels.com/photos/39206931/pexels-photo-39206931.jpeg?auto=compress&cs=tinysrgb&fit=crop&w=240&h=240" },
  },
  header: {
    role: { en: "Farm manager", zh: "农场经理" },
    search: { en: "Search yards, hops, people", zh: "搜索地块、品种、人员" },
    noMatch: { en: "Nothing found. Try “Yard 7”.", zh: "没有找到，试试“7 号地”。" },
    alerts: { en: "Alerts", zh: "提醒" },
    language: { en: "Language", zh: "语言" },
    alertList: [
      { en: "Yard 7 reached picking ripeness overnight.", zh: "7 号地昨夜达到采收成熟度。" },
      { en: "Rain is due on Thursday from 14:00.", zh: "周四 14:00 起有雨。" },
    ],
  },
  views: {
    label: { en: "Views", zh: "视图" },
    overview: { en: "Overview", zh: "总览" },
    map: { en: "Map", zh: "地图" },
    harvest: { en: "Harvest", zh: "采收" },
    crews: { en: "Crews", zh: "班组" },
    messages: { en: "Messages", zh: "消息" },
    orders: { en: "Orders", zh: "订单" },
  },
  layers: {
    alpha: { en: "Alpha acid", zh: "α 酸" },
    moisture: { en: "Moisture", zh: "含水率" },
  },
  status: {
    ready: { en: "Ready", zh: "可采收" },
    cutting: { en: "Cutting", zh: "采收中" },
    growing: { en: "Growing", zh: "生长中" },
    resting: { en: "Cleared", zh: "已采完" },
  },
  hops: {
    cascade: { en: "Cascade", zh: "卡斯卡特" },
    fuggle: { en: "Fuggle", zh: "法格尔" },
    saaz: { en: "Saaz", zh: "萨兹" },
  },
  yards: [
    { id: 7, hop: "cascade", status: "ready", area: 4.2, rows: 118, ripe: 96, alpha: 6.8, moisture: 76 },
    { id: 3, hop: "fuggle", status: "growing", area: 6.5, rows: 164, ripe: 71, alpha: 4.1, moisture: 81 },
    { id: 5, hop: "saaz", status: "growing", area: 3.8, rows: 97, ripe: 64, alpha: 3.2, moisture: 83 },
    { id: 1, hop: "fuggle", status: "resting", area: 2.9, rows: 82, ripe: 100, alpha: 4.4, moisture: 74 },
    { id: 9, hop: "cascade", status: "growing", area: 7.1, rows: 186, ripe: 83, alpha: 6.1, moisture: 79 },
  ],
  yard: {
    name: { en: "Yard {n}", zh: "{n} 号地" },
    size: { en: "{area} ha · {rows} rows", zh: "{area} 公顷 · {rows} 行" },
    ripe: { en: "ripe", zh: "成熟度" },
    start: { en: "Start cutting", zh: "开始采收" },
    started: { en: "Crew 2 is cutting", zh: "2 组正在采收" },
    remind: { en: "Remind me at 95%", zh: "到 95% 时提醒我" },
    reminded: { en: "Reminder set", zh: "已设提醒" },
    done: { en: "Cleared on Monday", zh: "周一已采完" },
    close: { en: "Close", zh: "关闭" },
  },
  harvest: {
    title: { en: "This week’s harvest", zh: "本周采收" },
    open: { en: "Open the daily log", zh: "打开每日记录" },
    about: { en: "About this figure", zh: "指标说明" },
    bales: { label: { en: "Bales pressed", zh: "已压包数" }, chip: { en: "On pace", zh: "进度正常" }, note: { en: "Pressed since Monday. One bale weighs 90 kg.", zh: "周一以来的总数，每包 90 公斤。" } },
    kilns: { label: { en: "Kilns lit", zh: "烘干窑" }, chip: { en: "Drying", zh: "烘干中" }, limit: { en: "Limit 8", zh: "上限 8" }, note: { en: "Kilns drying right now, out of eight.", zh: "八座烘干窑中正在使用的数量。" } },
    today: { label: { en: "Cut today", zh: "今日采收" }, unit: { en: "kg", zh: "公斤" }, chip: { en: "Up 9%", zh: "+9%" }, note: { en: "Green weight, measured before drying.", zh: "烘干前的鲜重。" } },
    grade: { label: { en: "First-grade cones", zh: "一级花占比" }, note: { en: "Share of cones that passed this week’s checks.", zh: "本周检验合格的花所占比例。" } },
  },
  log: {
    title: { en: "Daily log", zh: "每日记录" },
    head: [{ en: "Day", zh: "日期" }, { en: "Cut", zh: "采收" }, { en: "Bales", zh: "包数" }, { en: "First grade", zh: "一级花" }],
    days: [
      { day: { en: "Monday", zh: "周一" }, cut: 3110, bales: 71, grade: 89 },
      { day: { en: "Tuesday", zh: "周二" }, cut: 3460, bales: 78, grade: 90 },
      { day: { en: "Wednesday", zh: "周三" }, cut: 3720, bales: 84, grade: 92 },
      { day: { en: "Thursday", zh: "周四" }, cut: 3390, bales: 79, grade: 91 },
    ],
  },
  job: {
    code: { en: "Job K-218", zh: "作业 K-218" },
    title: { en: "Yard 7 · Cutting · Crew 2", zh: "7 号地 · 采收 · 2 组" },
    lead: { en: "Crew lead", zh: "组长" },
    about: { en: "About this job", zh: "作业说明" },
    note: { en: "Four steps: rig, cut, dry, press. Start it from Yard 7 on the map.", zh: "共四步：搭架、采收、烘干、压包。在地图的 7 号地开始。" },
    progress: { en: "Progress {n}%", zh: "进度 {n}%" },
    steps: { en: "{n} of 4", zh: "第 {n} 步，共 4 步" },
  },
  messages: {
    title: { en: "Crew messages", zh: "班组消息" },
    all: { en: "View all", zh: "查看全部" },
    now: { en: "now", zh: "刚刚" },
    started: { en: "First bines are down on Yard 7.", zh: "7 号地第一批藤已割下。" },
    list: [
      { who: "abel", text: { en: "Rig is at Yard 7, blades checked.", zh: "机器已到 7 号地，刀片已检查。" }, time: { en: "12m ago", zh: "12 分钟前" } },
      { who: "signe", text: { en: "Kiln 4 is down to 10% moisture.", zh: "4 号窑含水率降到 10%。" }, time: { en: "38m ago", zh: "38 分钟前" } },
      { who: "tomas", text: { en: "Two pallets left for the brewery.", zh: "两托盘货已发往啤酒厂。" }, time: { en: "2h ago", zh: "2 小时前" } },
      { who: "signe", text: { en: "Swapped the burlap on the press.", zh: "压包机的麻布换好了。" }, time: { en: "4h ago", zh: "4 小时前" } },
      { who: "abel", text: { en: "Yard 1 is cleared and the wires are up.", zh: "1 号地已采完，挂线也收好了。" }, time: { en: "Monday", zh: "周一" } },
    ],
  },
  planted: {
    title: { en: "Hops planted", zh: "种植品种" },
    note: { en: "Share of land by variety", zh: "各品种占地比例" },
    total: 84,
    unit: { en: "hectares", zh: "公顷" },
    share: { cascade: 48, fuggle: 31, saaz: 21 },
  },
  orders: {
    title: { en: "Brewery orders", zh: "啤酒厂订单" },
    note: { en: "Bales booked per month", zh: "每月预订包数" },
    tip: { en: "{month} · {n}k bales", zh: "{month} · {n} 千包" },
    range12: { en: "Next 12 mo", zh: "未来 12 个月" },
    range6: { en: "Next 6 mo", zh: "未来 6 个月" },
    filter: { en: "Choose a variety", zh: "选择品种" },
    all: { en: "All varieties", zh: "全部品种" },
    about: { en: "About these orders", zh: "订单说明" },
    info: { en: "Signed orders only. Quotes are left out.", zh: "只统计已签订单，不含报价。" },
    months: [
      { en: "Sep", zh: "9月" }, { en: "Oct", zh: "10月" }, { en: "Nov", zh: "11月" }, { en: "Dec", zh: "12月" },
      { en: "Jan", zh: "1月" }, { en: "Feb", zh: "2月" }, { en: "Mar", zh: "3月" }, { en: "Apr", zh: "4月" },
      { en: "May", zh: "5月" }, { en: "Jun", zh: "6月" }, { en: "Jul", zh: "7月" }, { en: "Aug", zh: "8月" },
    ],
    data: {
      cascade: [1.0, 1.3, 1.5, 1.2, 0.9, 0.8, 1.0, 1.2, 1.4, 1.5, 1.3, 1.0],
      fuggle: [0.7, 0.8, 0.9, 0.8, 0.6, 0.5, 0.6, 0.7, 0.8, 0.8, 0.7, 0.6],
      saaz: [0.5, 0.6, 0.7, 0.5, 0.4, 0.4, 0.4, 0.5, 0.6, 0.6, 0.5, 0.4],
    },
  },
};

const CSS = `
@import url("https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&family=Noto+Sans+SC:wght@400;500;600&display=swap");
:root {
  --u: min(calc(100vw / 1440), calc(100vh / 900));
  --card: rgba(31, 20, 10, .8);
  --pill: rgba(31, 20, 10, .82);
  --tile: rgba(255, 232, 200, .045);
  --line: rgba(255, 226, 190, .1);
  --line-strong: rgba(255, 226, 190, .16);
  --text: #f6ead8;
  --muted: #c0ab91;
  --accent: #f2b25c;
  --accent-deep: #c98a3a;
  --ink: #2b1a06;
  --ease: cubic-bezier(.22, 1, .36, 1);
}
* { box-sizing: border-box; margin: 0; padding: 0; }
html, body { overflow-x: clip; background: #1a0f06; }
body { color: var(--text); font: 400 13px/1.25 "Inter", "Noto Sans SC", ui-sans-serif, sans-serif; -webkit-font-smoothing: antialiased; }
button, input { font: inherit; color: inherit; background: none; border: 0; }
button { cursor: pointer; }
ul { list-style: none; }
svg { display: block; }
:focus-visible { outline: 2px solid var(--accent); outline-offset: 2px; }
html[lang="zh-CN"] * { letter-spacing: 0 !important; }
.farm { position: relative; min-height: 100vh; min-height: 100svh; overflow: hidden; }

.map { position: fixed; inset: 0; overflow: hidden; container-type: size; }
.world { position: absolute; left: 0; top: 0; width: max(121.6cqw, calc(121.6cqh * 1800 / 1134)); aspect-ratio: 1800 / 1134; animation: arrive .7s var(--ease) backwards; }
.plate { position: absolute; left: 0; top: -19.05%; width: 100%; height: 119.05%; object-fit: cover; filter: url(#dusk); }
.lit { position: absolute; inset: 0; overflow: hidden; clip-path: polygon(var(--parcel)); animation: fade .8s .75s backwards; }
.lit .plate { filter: url(#gold); }
.parcels { position: absolute; inset: 0; width: 100%; height: 100%; }
.parcels .edge { fill: none; stroke: #ffedcf; stroke-width: 2.4; stroke-linejoin: round; opacity: .9; stroke-dasharray: 1; animation: trace .9s .65s var(--ease) backwards; }
.parcels .tint { stroke: rgba(255, 237, 207, .5); stroke-width: 1.4; stroke-linejoin: round; opacity: 0; transition: opacity .3s; }
.parcels.show .tint { opacity: 1; }
.mist { position: absolute; inset: -10%; pointer-events: none; }
.mist i { position: absolute; border-radius: 50%; background: radial-gradient(closest-side, rgba(255, 226, 196, .42), rgba(255, 214, 176, .16) 55%, rgba(255, 214, 176, 0)); animation: drift 34s ease-in-out infinite alternate; }
.mist i:nth-child(1) { left: 34%; top: 2%; width: 46%; height: 26%; rotate: 14deg; }
.mist i:nth-child(2) { left: 26%; top: 36%; width: 34%; height: 20%; rotate: -24deg; animation-duration: 46s; }
.mist i:nth-child(3) { left: 62%; top: 44%; width: 40%; height: 22%; rotate: 16deg; animation-duration: 40s; animation-direction: alternate-reverse; }
.shade { position: absolute; inset: 0; pointer-events: none; background: radial-gradient(120% 90% at 60% 45%, rgba(0, 0, 0, 0) 45%, rgba(20, 10, 3, .5) 100%); }

.pin { position: absolute; width: 0; height: 0; animation: rise .38s .4s var(--ease) backwards; }
.pin::before { content: ""; position: absolute; left: calc(var(--u) * -7.5); top: calc(var(--u) * -7.5); width: calc(var(--u) * 15); height: calc(var(--u) * 15); border-radius: 50%; background: #fff; box-shadow: 0 0 0 calc(var(--u) * 3) rgba(31, 20, 10, .35), 0 calc(var(--u) * 2) calc(var(--u) * 8) rgba(0, 0, 0, .35); }
.pin::after { content: ""; position: absolute; left: calc(var(--u) * -.6); bottom: calc(var(--u) * 7); width: calc(var(--u) * 1.2); height: calc(var(--u) * 14); background: rgba(255, 236, 210, .55); }
.pin.hot::before { background: var(--accent); box-shadow: 0 0 0 calc(var(--u) * 3) rgba(255, 231, 191, .9), 0 0 calc(var(--u) * 14) rgba(242, 178, 92, .7); }
.pin .pulse { position: absolute; inset: calc(var(--u) * -16.5); border-radius: 50%; border: 1px solid rgba(242, 178, 92, .55); animation: pulse 2.4s var(--ease) infinite; pointer-events: none; }
.pin.open { z-index: 4; }
.tag { position: absolute; bottom: calc(var(--u) * 21); left: 0; transform: translateX(-50%); display: flex; align-items: center; gap: calc(var(--u) * 7); height: calc(var(--u) * 33); padding: 0 calc(var(--u) * 15) 0 calc(var(--u) * 13); border-radius: calc(var(--u) * 17); white-space: nowrap; background: var(--pill); border: 1px solid var(--line); backdrop-filter: blur(10px); font-size: max(12px, calc(var(--u) * 15)); font-weight: 500; transition: background .25s, border-color .25s; }
.tag:hover, .open > .tag { background: rgba(45, 29, 14, .92); border-color: var(--line-strong); }
.tag i { width: calc(var(--u) * 8); height: calc(var(--u) * 8); border-radius: 50%; background: #fff; }
.tag em { font-style: normal; font-weight: 400; color: #c9b498; }
.hot .tag i { background: var(--accent); }
.hot .tag em { color: var(--accent); }

.sheet { position: absolute; width: calc(var(--u) * 262); padding: calc(var(--u) * 9); border-radius: calc(var(--u) * 18); background: #24170b; border: 1px solid var(--line-strong); box-shadow: 0 calc(var(--u) * 22) calc(var(--u) * 50) rgba(10, 5, 0, .45); animation: pop .2s var(--ease); }
.sheet .photo { position: relative; height: calc(var(--u) * 118); border-radius: calc(var(--u) * 11); overflow: hidden; }
.sheet .photo img { width: 100%; height: 100%; object-fit: cover; filter: sepia(.45) saturate(1.25) brightness(.86); display: block; }
.sheet .photo .chip { position: absolute; left: calc(var(--u) * 8); top: calc(var(--u) * 8); }
.sheet .body { padding: calc(var(--u) * 11) calc(var(--u) * 7) calc(var(--u) * 5); }
.sheet h3 { font-size: max(14px, calc(var(--u) * 15.5)); font-weight: 500; }
.sheet .size { margin-top: calc(var(--u) * 3); font-size: max(12px, calc(var(--u) * 12.5)); color: var(--muted); }
.sheet .ripe { display: flex; align-items: baseline; gap: calc(var(--u) * 7); margin-top: calc(var(--u) * 10); font-size: max(12px, calc(var(--u) * 12.5)); color: var(--accent); }
.sheet .ripe b { font-size: max(20px, calc(var(--u) * 22)); font-weight: 500; color: var(--text); }
.sheet .track { height: calc(var(--u) * 5); margin-top: calc(var(--u) * 7); border-radius: calc(var(--u) * 3); background: rgba(246, 234, 216, .14); overflow: hidden; }
.sheet .track i { display: block; height: 100%; background: var(--accent); }
.sheet .facts { display: flex; justify-content: space-between; margin-top: calc(var(--u) * 9); font-size: max(12px, calc(var(--u) * 12)); color: rgba(246, 234, 216, .8); }
.go { display: flex; align-items: center; justify-content: center; gap: calc(var(--u) * 7); width: 100%; min-height: calc(var(--u) * 38); margin-top: calc(var(--u) * 12); border-radius: calc(var(--u) * 11); background: linear-gradient(#f7c06d, #eba24a); color: var(--ink); font-size: max(13px, calc(var(--u) * 14)); font-weight: 600; transition: filter .25s; }
.go:hover { filter: brightness(1.08); }
.go svg { width: calc(var(--u) * 16); height: calc(var(--u) * 16); }
.go.quiet { background: rgba(255, 232, 200, .1); color: var(--text); font-weight: 500; }
.x { position: absolute; right: calc(var(--u) * 8); top: calc(var(--u) * 8); display: grid; place-items: center; width: max(28px, calc(var(--u) * 28)); height: max(28px, calc(var(--u) * 28)); border-radius: 50%; background: rgba(31, 20, 10, .78); }
.x svg { width: 15px; height: 15px; }

.rail { position: absolute; z-index: 6; top: calc(var(--u) * 106); right: calc(var(--u) * 15); width: calc(var(--u) * 63); padding: calc(var(--u) * 7); border-radius: calc(var(--u) * 31); background: var(--pill); border: 1px solid var(--line); backdrop-filter: blur(14px); overflow: hidden; transition: width .3s var(--ease); animation: slide .45s .15s var(--ease) backwards; }
.rail:hover, .rail:has(:focus-visible) { width: calc(var(--u) * 196); }
.rail ul { position: relative; }
.rail .thumb { position: absolute; left: 0; right: 0; top: 0; height: calc(var(--u) * 51); border-radius: calc(var(--u) * 20); background: var(--accent); transform: translateY(calc(var(--at) * 100%)); transition: transform .3s var(--ease); }
.rail button { position: relative; display: flex; align-items: center; gap: calc(var(--u) * 13); width: 100%; height: calc(var(--u) * 51); padding-left: calc(var(--u) * 12.5); border-radius: calc(var(--u) * 20); white-space: nowrap; transition: background .2s, color .2s; }
.rail button:hover { background: rgba(255, 232, 200, .1); }
.rail button[aria-pressed="true"] { color: var(--ink); }
.rail button svg { width: calc(var(--u) * 22); height: calc(var(--u) * 22); flex: none; }
.rail button span { font-size: max(12px, calc(var(--u) * 14.5)); opacity: 0; transition: opacity .2s; }
.rail:hover button span, .rail:has(:focus-visible) button span { opacity: 1; }
.dot { position: absolute; left: calc(var(--u) * 28); top: calc(var(--u) * 13); width: calc(var(--u) * 7); height: calc(var(--u) * 7); border-radius: 50%; background: #ff9a3d; }

.layers { position: absolute; z-index: 5; left: calc(100% - calc(var(--u) * 183)); top: calc(var(--u) * 456); display: flex; flex-direction: column; align-items: flex-start; gap: calc(var(--u) * 11); animation: slide .42s .65s var(--ease) backwards; }
.layers button { display: flex; align-items: center; gap: calc(var(--u) * 10); height: calc(var(--u) * 37); padding: 0 calc(var(--u) * 17) 0 calc(var(--u) * 14); border-radius: calc(var(--u) * 19); background: rgba(31, 20, 10, .84); border: 1px solid var(--line); backdrop-filter: blur(12px); font-size: max(12px, calc(var(--u) * 15)); font-weight: 500; white-space: nowrap; transition: background .25s, color .25s; }
.layers button:hover { background: rgba(45, 29, 14, .92); }
.layers button[aria-pressed="true"] { background: var(--accent); color: var(--ink); }
.layers svg { width: calc(var(--u) * 18); height: calc(var(--u) * 18); }

.top { position: absolute; z-index: 7; left: 0; right: 0; top: 0; height: 0; }
.brand { position: absolute; left: calc(var(--u) * 417); top: calc(var(--u) * 20); display: flex; align-items: center; gap: calc(var(--u) * 28); animation: rise .45s .12s var(--ease) backwards; }
.logo { display: flex; align-items: center; gap: calc(var(--u) * 10); font-size: calc(var(--u) * 31); font-weight: 500; letter-spacing: -.02em; line-height: 1.2; }
.logo svg { width: calc(var(--u) * 38); height: calc(var(--u) * 38); }
.search { position: relative; width: calc(var(--u) * 389); }
.search label { display: flex; align-items: center; gap: calc(var(--u) * 13); height: calc(var(--u) * 46); padding: 0 calc(var(--u) * 19); border-radius: calc(var(--u) * 23); background: var(--card); border: 1px solid var(--line); backdrop-filter: blur(14px); font-size: max(12px, calc(var(--u) * 15)); transition: border-color .25s; }
.search label:focus-within { border-color: var(--accent); }
.search svg { width: calc(var(--u) * 19); height: calc(var(--u) * 19); flex: none; }
.search input { width: 100%; outline: 0; }
.search input::placeholder { color: #cdbca4; opacity: 1; }
.hits { position: absolute; left: 0; right: 0; top: calc(100% + 8px); padding: 6px; border-radius: calc(var(--u) * 18); background: #24170b; border: 1px solid var(--line-strong); }
.hits button, .hits p { display: flex; justify-content: space-between; width: 100%; padding: 9px 12px; border-radius: 11px; font-size: max(12px, calc(var(--u) * 13.5)); text-align: left; }
.hits button:hover, .hits li:first-child button { background: rgba(255, 232, 200, .1); }
.hits small { font-size: max(12px, calc(var(--u) * 12.5)); color: var(--muted); }
.side { position: absolute; right: calc(var(--u) * 23); top: calc(var(--u) * 15); display: flex; align-items: center; gap: calc(var(--u) * 14); animation: rise .45s .12s var(--ease) backwards; }
.lang { display: flex; padding: calc(var(--u) * 4); border-radius: calc(var(--u) * 20); background: var(--pill); border: 1px solid var(--line); backdrop-filter: blur(14px); }
.lang button { height: calc(var(--u) * 30); padding: 0 calc(var(--u) * 9); border-radius: calc(var(--u) * 15); font-size: max(12px, calc(var(--u) * 12.5)); font-weight: 500; white-space: nowrap; }
.lang button[aria-pressed="true"] { background: rgba(255, 232, 200, .16); }
.bell { position: relative; display: grid; place-items: center; width: calc(var(--u) * 50); height: calc(var(--u) * 50); border-radius: 50%; background: var(--pill); border: 1px solid var(--line); backdrop-filter: blur(14px); }
.bell svg { width: calc(var(--u) * 21); height: calc(var(--u) * 21); }
.bell .dot { left: calc(var(--u) * 26); top: calc(var(--u) * 12); width: calc(var(--u) * 8); height: calc(var(--u) * 8); }
.me { display: flex; align-items: center; gap: calc(var(--u) * 11); height: calc(var(--u) * 54); padding: 0 calc(var(--u) * 24) 0 calc(var(--u) * 8); border-radius: calc(var(--u) * 27); background: var(--pill); border: 1px solid var(--line); backdrop-filter: blur(14px); white-space: nowrap; }
.me b { display: block; font-size: max(13px, calc(var(--u) * 15.5)); font-weight: 500; }
.me small { font-size: max(12px, calc(var(--u) * 13.5)); color: #cdbca4; }
.face { flex: none; width: calc(var(--u) * 42); height: calc(var(--u) * 42); position: relative; display: block; overflow: hidden; border-radius: 50%; box-shadow: 0 0 0 calc(var(--u) * 1.5) var(--accent-deep); }

.face img { position: absolute; left: var(--x); top: var(--y); width: var(--zoom); height: var(--zoom); max-width: none; filter: sepia(.6) saturate(1.2) brightness(.94); }

.card { position: absolute; background: var(--card); border: 1px solid var(--line); border-radius: calc(var(--u) * 20); backdrop-filter: blur(18px) saturate(1.15); box-shadow: 0 calc(var(--u) * 18) calc(var(--u) * 40) rgba(12, 6, 1, .35); transition: transform .5s var(--ease), opacity .3s, border-color .3s, visibility 0s; animation: rise .45s var(--d, .12s) var(--ease) backwards; }
.card:has(.panel) { z-index: 8; }
.card.focus { border-color: var(--accent); }
.away .card { opacity: 0; visibility: hidden; transition: transform .5s var(--ease), opacity .3s, visibility 0s .5s; }
.away .left { transform: translateX(calc(var(--u) * -120)); }
.away .low { transform: translateY(calc(var(--u) * 90)); }
h2 { font-size: max(16px, calc(var(--u) * 21)); font-weight: 500; letter-spacing: -.01em; line-height: 1.22; }
.note { margin-top: calc(var(--u) * 3); font-size: max(12px, calc(var(--u) * 13)); color: var(--muted); }
.icon { display: grid; place-items: center; flex: none; width: calc(var(--u) * 38); height: calc(var(--u) * 38); border-radius: calc(var(--u) * 11); background: rgba(255, 232, 200, .06); border: 1px solid var(--line); transition: background .25s; }
.icon:hover { background: rgba(255, 232, 200, .14); }
.icon svg { width: calc(var(--u) * 17); height: calc(var(--u) * 17); }
.chip { display: inline-flex; align-items: center; height: calc(var(--u) * 20); padding: 0 calc(var(--u) * 8); border-radius: calc(var(--u) * 10); background: var(--accent); color: var(--ink); font-size: max(12px, calc(var(--u) * 11.5)); font-weight: 600; white-space: nowrap; }

.pop { position: relative; display: flex; flex: none; }
.panel { position: absolute; z-index: 9; top: calc(100% + 8px); right: 0; width: max-content; max-width: calc(var(--u) * 230); padding: 6px; border-radius: 14px; background: #2a1b0d; border: 1px solid var(--line-strong); box-shadow: 0 calc(var(--u) * 16) calc(var(--u) * 36) rgba(10, 5, 0, .5); font-size: max(12px, calc(var(--u) * 13)); font-weight: 400; line-height: 1.45; text-align: left; white-space: normal; animation: pop .18s var(--ease); }
.panel.up { top: auto; bottom: calc(100% + 8px); }
.panel > p { padding: 6px 8px; }
.panel li + li { border-top: 1px solid var(--line); }
.panel li button { display: flex; align-items: center; justify-content: space-between; gap: 18px; width: 100%; padding: 9px 10px; border-radius: 9px; white-space: nowrap; }
.panel li button:hover { background: rgba(255, 232, 200, .1); }
.panel li svg { width: 14px; height: 14px; color: var(--accent); }
.bellpop .panel { max-width: 270px; width: 270px; }
.bellpop .panel h2 { padding: 8px 8px 2px; font-size: 15px; }
.bellpop .panel li { padding: 9px 8px; }

.harvest { left: calc(var(--u) * 27); top: calc(var(--u) * 86); width: calc(var(--u) * 470); height: calc(var(--u) * 352); padding: calc(var(--u) * 12) calc(var(--u) * 16) calc(var(--u) * 12); }
.head { display: flex; align-items: center; justify-content: space-between; gap: calc(var(--u) * 10); }
.harvest .head { padding: 0 calc(var(--u) * 7); }
.tiles { display: grid; grid-template-columns: 1fr 1fr; gap: calc(var(--u) * 11) calc(var(--u) * 13); margin-top: calc(var(--u) * 6); }
.tile { display: flex; flex-direction: column; height: calc(var(--u) * 136); padding: calc(var(--u) * 10) calc(var(--u) * 14); border-radius: calc(var(--u) * 14); background: var(--tile); border: 1px solid rgba(255, 226, 190, .07); min-width: 0; }
.tile .label { display: flex; align-items: center; justify-content: space-between; font-size: max(12px, calc(var(--u) * 13.5)); color: rgba(246, 234, 216, .84); white-space: nowrap; }
.i { display: grid; place-items: center; width: calc(var(--u) * 18); height: calc(var(--u) * 18); border-radius: 50%; background: rgba(255, 232, 200, .12); font-size: max(12px, calc(var(--u) * 11)); font-weight: 600; line-height: 1; }
.i:hover { background: rgba(255, 232, 200, .26); }
.value { display: flex; align-items: center; justify-content: space-between; margin-top: calc(var(--u) * 1); }
.value b { white-space: nowrap; font-size: calc(var(--u) * 26); font-weight: 500; line-height: 1.16; font-variant-numeric: tabular-nums; }
.value small { margin-left: calc(var(--u) * 4); font-size: calc(var(--u) * 16); font-weight: 400; }
.months small { font-size: inherit; }
.tile .plot { animation: wipe .8s .55s var(--ease) backwards; margin-top: auto; width: 100%; height: calc(var(--u) * 48); overflow: visible; }
.limit { display: flex; align-items: center; margin: calc(var(--u) * 5) 0 calc(var(--u) * -9); }
.limit .chip { height: calc(var(--u) * 17); background: var(--text); font-size: max(12px, calc(var(--u) * 11)); }
.limit::after { content: ""; flex: 1; border-top: 1px dashed rgba(246, 234, 216, .35); }
.gauge { position: relative; flex: 1; display: grid; grid-template-columns: minmax(0, 1fr); justify-items: center; align-items: end; }
.gauge svg { width: min(100%, calc(var(--u) * 176)); aspect-ratio: 182 / 86; }
.gauge line { animation: fade .3s calc(.55s + var(--n) * 18ms) backwards; }
.gauge b { position: absolute; bottom: calc(var(--u) * 6); font-size: calc(var(--u) * 25); font-weight: 500; font-variant-numeric: tabular-nums; }

.job { left: calc(var(--u) * 27); top: calc(var(--u) * 450); width: calc(var(--u) * 470); height: calc(var(--u) * 150); padding: calc(var(--u) * 17) calc(var(--u) * 24); }
.job .head { align-items: flex-start; }
.job .code { font-size: max(12px, calc(var(--u) * 13.5)); color: rgba(246, 234, 216, .8); }
.job h2 { margin-top: calc(var(--u) * 2); font-size: max(14px, calc(var(--u) * 17.5)); }
.lead { display: flex; align-items: center; gap: calc(var(--u) * 10); font-size: max(12px, calc(var(--u) * 12.5)); color: rgba(246, 234, 216, .8); white-space: nowrap; }
.lead b { display: block; font-size: max(12px, calc(var(--u) * 13.5)); font-weight: 500; color: var(--text); }
.lead .face { width: calc(var(--u) * 34); height: calc(var(--u) * 34); }
.lead .icon { width: calc(var(--u) * 34); height: calc(var(--u) * 34); font-size: max(13px, calc(var(--u) * 14)); font-weight: 600; }
.lead .pop { margin-left: calc(var(--u) * 14); }
.steps { display: flex; justify-content: space-between; margin-top: calc(var(--u) * 20); font-size: max(12px, calc(var(--u) * 12.5)); font-variant-numeric: tabular-nums; }
.segments { display: grid; grid-template-columns: repeat(4, 1fr); gap: calc(var(--u) * 7); margin-top: calc(var(--u) * 9); }
.segments i { height: calc(var(--u) * 27); border-radius: calc(var(--u) * 6); background: linear-gradient(160deg, #f8c574, #e9a043) no-repeat 0 0 / 0 100%, rgba(255, 232, 200, .1); transition: background-size .5s var(--ease); }
.segments i.full { background-size: 100% 100%, auto; }

.messages { left: calc(var(--u) * 27); top: calc(var(--u) * 612); bottom: calc(var(--u) * 36); width: calc(var(--u) * 470); padding: calc(var(--u) * 17) calc(var(--u) * 24) calc(var(--u) * 8); display: flex; flex-direction: column; }
.link { font-size: max(12px, calc(var(--u) * 13)); white-space: nowrap; }
.link:hover { color: var(--accent); }
.feed { flex: 1; display: flex; flex-direction: column; margin-top: calc(var(--u) * 4); }
.feed li { flex: 1; display: flex; align-items: center; gap: calc(var(--u) * 14); min-height: calc(var(--u) * 60); }
.feed li + li { border-top: 1px solid var(--line); }
.card .fresh { animation: rise .45s var(--ease); }
.feed div { flex: 1; min-width: 0; }
.feed b { font-size: max(13px, calc(var(--u) * 14.5)); font-weight: 500; }
.feed p { margin-top: calc(var(--u) * 2); font-size: max(12px, calc(var(--u) * 13)); line-height: 1.35; color: rgba(246, 234, 216, .8); text-wrap: balance; }
.feed time { align-self: flex-start; margin-top: calc(var(--u) * 11); font-size: max(12px, calc(var(--u) * 12.5)); color: var(--muted); white-space: nowrap; }

.planted { left: calc(var(--u) * 512); bottom: calc(var(--u) * 36); width: calc(var(--u) * 340); height: calc(var(--u) * 278); padding: calc(var(--u) * 17) calc(var(--u) * 23); }
.share { display: flex; align-items: center; gap: calc(var(--u) * 14); margin-top: calc(var(--u) * 12); }
.ring { position: relative; flex: none; width: calc(var(--u) * 184); height: calc(var(--u) * 184); display: grid; place-content: center; text-align: center; }
.ring svg { position: absolute; inset: 0; width: 100%; height: 100%; }
.ring b { font-size: calc(var(--u) * 24); font-weight: 500; line-height: 1.2; font-variant-numeric: tabular-nums; }
.ring small { font-size: max(12px, calc(var(--u) * 12.5)); }
.arc { transition: opacity .25s; animation: sweep .8s .7s var(--ease) backwards; }
.legend { display: grid; gap: calc(var(--u) * 13); }
.legend button { text-align: left; font-size: max(12px, calc(var(--u) * 13.5)); white-space: nowrap; transition: opacity .25s; }
.legend i { display: inline-block; width: calc(var(--u) * 8); height: calc(var(--u) * 8); margin-right: calc(var(--u) * 8); border-radius: 50%; background: var(--c); }
.legend b { display: block; font-size: max(17px, calc(var(--u) * 21)); font-weight: 500; line-height: 1.2; }
.legend button:hover { color: var(--accent); }
.legend .off { opacity: .62; }

.orders { left: calc(var(--u) * 867); right: calc(var(--u) * 23); bottom: calc(var(--u) * 36); height: calc(var(--u) * 278); padding: calc(var(--u) * 17) calc(var(--u) * 22); display: flex; flex-direction: column; }
.orders .head { align-items: flex-start; }
.tools { display: flex; gap: calc(var(--u) * 10); }
.range { width: auto; display: flex; align-items: center; gap: calc(var(--u) * 10); padding: 0 calc(var(--u) * 14); font-size: max(12px, calc(var(--u) * 13.5)); white-space: nowrap; }
.range svg { width: calc(var(--u) * 14); height: calc(var(--u) * 14); }
.icon.set { background: var(--accent); color: var(--ink); }
.chart { flex: 1; display: grid; grid-template: 1fr auto / calc(var(--u) * 42) minmax(0, 1fr); margin-top: calc(var(--u) * 18); }
.axis { display: flex; flex-direction: column; justify-content: space-between; margin: calc(var(--u) * -7) 0; font-size: max(12px, calc(var(--u) * 11.5)); color: rgba(246, 234, 216, .84); font-variant-numeric: tabular-nums; }
.bars { position: relative; display: flex; gap: calc(var(--u) * 11); padding: 0 calc(var(--u) * 6); }
.bars button { position: relative; flex: 1; height: 100%; }
.bars button i { position: absolute; left: 0; right: 0; bottom: 0; height: var(--h); border-radius: calc(var(--u) * 4) calc(var(--u) * 4) calc(var(--u) * 2) calc(var(--u) * 2); background: linear-gradient(rgba(214, 160, 92, .95), rgba(150, 100, 48, .75)); transform-origin: 50% 100%; transition: height .5s var(--ease); animation: grow .6s calc(.7s + var(--n) * 30ms) var(--ease) backwards; }
.bars button.on i { background: linear-gradient(#ffd089, #f0a545); box-shadow: 0 0 calc(var(--u) * 18) rgba(242, 178, 92, .35); }
.bars button.on i::after { content: ""; position: absolute; left: 50%; top: calc(var(--u) * -6); width: calc(var(--u) * 12); height: calc(var(--u) * 12); margin-left: calc(var(--u) * -6); border-radius: 50%; background: #fff; }
.tip { position: absolute; z-index: 1; left: var(--x); bottom: calc(var(--y) + calc(var(--u) * 14)); transform: translateX(-50%); padding: calc(var(--u) * 5) calc(var(--u) * 11); border-radius: calc(var(--u) * 14); background: rgba(58, 38, 18, .95); border: 1px solid rgba(242, 178, 92, .35); font-size: max(12px, calc(var(--u) * 13)); font-weight: 500; white-space: nowrap; pointer-events: none; transition: left .25s var(--ease), bottom .25s var(--ease); animation: fade .3s 1.35s backwards; }
.months { grid-column: 2; display: flex; gap: calc(var(--u) * 11); padding: calc(var(--u) * 7) calc(var(--u) * 6) 0; font-size: max(12px, calc(var(--u) * 12)); }
.months span { flex: 1; min-width: 0; display: flex; justify-content: center; white-space: nowrap; }

dialog { width: min(520px, calc(100vw - 32px)); max-height: calc(100vh - 48px); margin: auto; padding: 22px 24px; border-radius: 20px; border: 1px solid var(--line-strong); background: #24170b; color: var(--text); overflow: auto; }
dialog[open] { animation: pop .25s var(--ease); }
dialog::backdrop { background: rgba(20, 10, 3, .62); }
dialog .head { margin-bottom: 10px; }
dialog h2 { font-size: 21px; }
dialog .x { position: static; width: 34px; height: 34px; background: rgba(255, 232, 200, .1); }
dialog table { width: 100%; border-collapse: collapse; font-size: 14px; font-variant-numeric: tabular-nums; }
dialog th { font-weight: 400; font-size: 13px; color: var(--muted); }
dialog th, dialog td { padding: 12px 0; text-align: right; border-bottom: 1px solid var(--line); }
dialog tr > :first-child { text-align: left; }
dialog tbody tr:last-child td { border: 0; }

@keyframes rise { from { opacity: 0; transform: translateY(calc(var(--u) * 14)); filter: blur(6px); } }
@keyframes slide { from { opacity: 0; translate: calc(var(--u) * 14) 0; } }
@keyframes arrive { from { opacity: 0; transform: scale(1.03); } }
@keyframes pop { from { opacity: 0; scale: .96; } }
@keyframes fade { from { opacity: 0; } }
@keyframes trace { from { stroke-dashoffset: 1; opacity: 0; } }
@keyframes wipe { from { clip-path: inset(-10px 100% -10px -10px); } to { clip-path: inset(-10px); } }
@keyframes sweep { from { stroke-dasharray: 0 200; opacity: 0; } }
@keyframes grow { from { transform: scaleY(0); } }
@keyframes pulse { from { transform: scale(.6); opacity: 1; } to { transform: scale(1.35); opacity: 0; } }
@keyframes drift { from { translate: -6% -3%; } to { translate: 9% 5%; } }

@media (max-width: 1100px), (max-aspect-ratio: 11/10) {
  :root { --u: calc(min(100vw, 520px) / 430); }
  .farm { display: grid; grid-template-columns: minmax(0, 1fr); align-content: start; gap: 12px; padding: 0 12px 24px; }
  .map { position: relative; inset: auto; height: 490px; margin: 0 -12px; border-radius: 0 0 20px 20px; }
  .world { left: 50%; width: max(100cqw, calc(125cqh * 1800 / 1134)); translate: -44.2% 0; }
  .card, .away .card { position: relative; inset: auto; width: auto; height: auto; opacity: 1; visibility: visible; transform: none; }
  .brand { left: 12px; top: 15px; }
  .search { display: none; }
  .side { right: 12px; top: 13px; gap: 8px; }
  .side .bell { width: 42px; height: 42px; }
  .bell .dot { left: 23px; top: 9px; }
  .me { height: auto; padding: 0; background: none; border: 0; backdrop-filter: none; }
  .me .face { width: 40px; height: 40px; }
  .me > span:last-child { display: none; }
  .rail, .rail:hover, .rail:has(:focus-visible) { position: absolute; top: auto; bottom: 14px; right: 50%; translate: 50% 0; width: auto; padding: 5px; animation: none; }
  .rail ul { display: flex; }
  .rail button { width: 46px; height: 46px; padding: 0; justify-content: center; }
  .rail .thumb { right: auto; width: 46px; height: 46px; transform: translateX(calc(var(--at) * 100%)); }
  .rail button span { display: none; }
  .layers { left: 12px; top: auto; bottom: 84px; flex-direction: row; }
  .pin.far, .pin.wide { display: none; }
  .map > .sheet { z-index: 9; left: 50%; bottom: 12px; margin-left: calc(min(300px, 86vw) / -2); width: min(300px, 86vw); }
  .harvest, .job, .planted, .orders { padding: 16px 20px; }
  .harvest { padding: 14px; }
  .tile { height: calc(var(--u) * 146); padding: calc(var(--u) * 10) calc(var(--u) * 12); }
  .value b { font-size: calc(var(--u) * 24); }
  .value small { font-size: calc(var(--u) * 14); margin-left: calc(var(--u) * 3); }
  .value .chip { padding: 0 calc(var(--u) * 7); }
  .job .head { flex-wrap: wrap; }
  .job .title { width: 100%; }
  .lead { width: 100%; }
  .lead .pop { margin-left: auto; }
  .steps { margin-top: 16px; }
  .share { justify-content: center; gap: calc(var(--u) * 24); }
  .ring { width: calc(var(--u) * 216); height: calc(var(--u) * 216); margin-bottom: calc(var(--u) * -20); }
  .orders { min-height: 298px; }
  .orders .tools .pop:not(.rangepop) { display: none; }
  .bars, .months { gap: calc(var(--u) * 6); }
  .months small { display: none; }
  .map:has(> .sheet) :is(.layers, .rail, .pin.open .tag) { visibility: hidden; }
  .messages { padding: 16px 22px 10px; }
  .feed li { min-height: 62px; }
  .tile:nth-child(odd) .panel { right: calc(var(--u) * -70); }
}
@media (min-width: 620px) and (max-width: 1100px), (min-width: 620px) and (max-aspect-ratio: 11/10) {
  :root { --u: calc(min(100vw, 1100px) / 1000); }
  .farm { grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 14px; padding: 0 20px 24px; }
  .map { grid-column: 1 / -1; height: max(460px, 46vh); margin: 0 -20px; }
  .world { width: max(100cqw, calc(112cqh * 1800 / 1134)); translate: -50% 0; }
  .brand { left: 20px; }
  .side { right: 20px; }
  .layers { left: 20px; bottom: 88px; }
  .harvest { grid-row: 2 / span 2; display: flex; flex-direction: column; }
  .tiles { flex: 1; }
  .tile { height: auto; min-height: 132px; padding: 10px 12px; }
  .tile .plot { height: 72px; }
  .value .chip { padding: 0 6px; }
  .orders { grid-column: 1 / -1; min-height: 320px; }
  .orders .tools .pop:not(.rangepop) { display: flex; }
  .messages { grid-column: 1 / -1; }
  .share { height: 190px; }
  .ring { width: 184px; height: 184px; margin: 0; }
  .months small { display: inline; }
  .logo { font-size: 28px; }
  .logo svg { width: 36px; height: 36px; }
  .value b, .gauge b { font-size: 21px; }
  .value small { font-size: 13px; margin-left: 3px; }
  .ring b { font-size: 22px; }
  .face { width: 40px; height: 40px; }
  .lead .face, .lead .icon { width: 34px; height: 34px; }
  .icon { width: 36px; height: 36px; border-radius: 10px; }
  .icon svg { width: 16px; height: 16px; }
  .range { width: auto; padding: 0 12px; }
  .i { width: 18px; height: 18px; }
  .tag { height: 32px; padding: 0 14px 0 12px; border-radius: 16px; }
  .layers button { height: 36px; padding: 0 15px 0 12px; border-radius: 18px; }
  .lang button { height: 30px; padding: 0 9px; }
}
@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after { animation: none !important; transition: none !important; }
}
`;

type Lang = "en" | "zh";
type Text = { en: string; zh: string };
type Hop = "cascade" | "fuggle" | "saaz";
type Status = "ready" | "cutting" | "growing" | "resting";
type Layer = "alpha" | "moisture";
type View = "overview" | "map" | "harvest" | "crews" | "messages" | "orders";
type Person = keyof typeof CONTENT.people;
type Yard = { id: number; hop: Hop; status: Status; area: number; rows: number; ripe: number; alpha: number; moisture: number };
type Message = { who: Person; text: Text; time: Text; fresh?: boolean };

const YARDS = CONTENT.yards as Yard[];
const MESSAGES = CONTENT.messages.list as Message[];
const HOPS: { id: Hop; color: string; radius: number }[] = [
  { id: "cascade", color: "#f2b25c", radius: 78 },
  { id: "fuggle", color: "#c98a3a", radius: 60 },
  { id: "saaz", color: "#f6ead8", radius: 42 },
];
const VIEWS: { id: View; icon: LucideIcon; card?: string }[] = [
  { id: "overview", icon: LayoutGrid },
  { id: "map", icon: MapIcon },
  { id: "harvest", icon: Wheat, card: "harvest" },
  { id: "crews", icon: Users, card: "job" },
  { id: "messages", icon: MessageCircle, card: "messages" },
  { id: "orders", icon: ChartNoAxesColumn, card: "orders" },
];
// Map positions in an 1800 x 1134 drawing over the photo. "sheet" is where the details open from the pin, in layout units.
const PLACES: Record<number, { pin: [number, number]; sheet: [number, number]; shape: number[][]; far?: boolean; wide?: boolean }> = {
  7: { pin: [833, 418], sheet: [92, -214], shape: [[693, 276], [813, 247], [973, 291], [1153, 343], [733, 567], [556, 484], [630, 372]] },
  3: { pin: [1190, 176], sheet: [-330, 30], shape: [[1010, 96], [1440, 62], [1800, 110], [1800, 520], [1500, 440], [1130, 318], [900, 232], [1080, 200], [1150, 160]], wide: true },
  5: { pin: [628, 204], sheet: [26, 24], shape: [[-20, -20], [60, 20], [450, 140], [735, 218], [560, 262], [173, 352], [-20, 402]] },
  1: { pin: [330, 440], sheet: [40, -150], shape: [[-20, 424], [173, 372], [560, 300], [470, 430], [330, 560], [-20, 676]], far: true },
  9: { pin: [1010, 690], sheet: [40, -260], shape: [[1175, 350], [1560, 470], [1800, 560], [1800, 1134], [330, 1134], [540, 500], [735, 590]], far: true },
};
// Rounds every corner with a short curve so the outlines read as field edges.
const soften = (shape: number[][]) => shape.flatMap((p, i) => {
  const cut = (q: number[]) => { const far = Math.hypot(q[0] - p[0], q[1] - p[1]); const k = Math.min(34, far * 0.4) / far; return [p[0] + (q[0] - p[0]) * k, p[1] + (q[1] - p[1]) * k]; };
  const a = cut(shape[(i + shape.length - 1) % shape.length]), b = cut(shape[(i + 1) % shape.length]);
  return [0, 0.25, 0.5, 0.75, 1].map((m) => [0, 1].map((n) => Math.round((1 - m) ** 2 * a[n] + 2 * m * (1 - m) * p[n] + m * m * b[n])));
});
const PARCEL = soften(PLACES[7].shape).map(([x, y]) => `${((x / 1800) * 100).toFixed(2)}% ${((y / 1134) * 100).toFixed(2)}%`).join(", ");

const LangContext = createContext<Lang>("en");
const pick = (text: Text, lang: Lang, values: Record<string, string | number> = {}) =>
  text[lang].replace(/\{(\w+)\}/g, (_, key: string) => String(values[key] ?? CONTENT.brand[lang]));
function useT() {
  const lang = useContext(LangContext);
  return useCallback((text: Text, values?: Record<string, string | number>) => pick(text, lang, values), [lang]);
}

const calm = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const STACKED = "(max-width: 1100px), (max-aspect-ratio: 11/10)";
function useStacked() {
  const [stacked, setStacked] = useState(() => window.matchMedia(STACKED).matches);
  useEffect(() => {
    const query = window.matchMedia(STACKED);
    const update = () => setStacked(query.matches);
    query.addEventListener("change", update);
    return () => query.removeEventListener("change", update);
  }, []);
  return stacked;
}

// Counts from the old figure to the new one. The first view shows final figures at once.
function useCount(target: number) {
  const [value, setValue] = useState(target);
  const shown = useRef(value);
  useEffect(() => {
    if (calm()) { shown.current = target; setValue(target); return; }
    const from = shown.current;
    if (from === target) return;
    const start = performance.now();
    let frame = 0;
    const step = (now: number) => {
      const p = Math.min(1, Math.max(0, (now - start) / 800));
      shown.current = from + (target - from) * (1 - (1 - p) ** 3);
      setValue(shown.current);
      if (p < 1) frame = requestAnimationFrame(step);
    };
    frame = requestAnimationFrame(step);
    return () => cancelAnimationFrame(frame);
  }, [target]);
  return value;
}

function Pop({ label, className = "icon", wrap = "", panel = "", face, children, onOpen }: { label: string; className?: string; wrap?: string; panel?: string; face: ReactNode; children: (close: () => void) => ReactNode; onOpen?: () => void }) {
  const [open, setOpen] = useState(false);
  const box = useRef<HTMLDivElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  const close = useCallback(() => { setOpen(false); trigger.current?.focus({ preventScroll: true }); }, []);
  useEffect(() => {
    if (!open) return;
    const outside = (e: Event) => { if (!box.current?.contains(e.target as Node)) setOpen(false); };
    const key = (e: KeyboardEvent) => { if (e.key === "Escape") close(); };
    document.addEventListener("pointerdown", outside);
    document.addEventListener("focusin", outside);
    document.addEventListener("keydown", key);
    return () => { document.removeEventListener("pointerdown", outside); document.removeEventListener("focusin", outside); document.removeEventListener("keydown", key); };
  }, [open, close]);
  return (
    <div className={`pop ${wrap}`} ref={box}>
      <button type="button" ref={trigger} className={className} aria-label={label} aria-expanded={open} onClick={() => { setOpen(!open); if (!open) onOpen?.(); }}>{face}</button>
      {open && <div className={`panel ${panel}`}>{children(close)}</div>}
    </div>
  );
}

function Info({ label, note, panel }: { label: string; note: Text; panel?: string }) {
  const t = useT();
  return <Pop label={label} className="i" panel={panel} face="i">{() => <p role="status">{t(note)}</p>}</Pop>;
}

function Modal({ title, onClose, children }: { title: string; onClose: () => void; children: ReactNode }) {
  const t = useT();
  const ref = useRef<HTMLDialogElement>(null);
  useEffect(() => { ref.current?.showModal(); }, []);
  return (
    <dialog ref={ref} aria-label={title} onClose={onClose} onClick={(e) => { if (e.target === ref.current) ref.current?.close(); }}>
      <div className="head"><h2>{title}</h2><button type="button" className="x" aria-label={t(CONTENT.yard.close)} onClick={() => ref.current?.close()}><X /></button></div>
      {children}
    </dialog>
  );
}

// "face" holds the centre of the face (0 to 1) and the zoom.
function Face({ who }: { who: Person }) {
  const [x, y, zoom] = CONTENT.people[who].face;
  const shift = (at: number) => `${Math.min(0, Math.max(100 - zoom * 100, 50 - at * zoom * 100))}%`;
  return <span className="face" style={{ "--x": shift(x), "--y": shift(y), "--zoom": `${zoom * 100}%` } as CSSProperties}><img src={CONTENT.people[who].photo} alt="" /></span>;
}

function Feed({ list }: { list: Message[] }) {
  const t = useT();
  return (
    <ul className="feed">
      {list.map((m) => (
        <li key={m.text.en} className={m.fresh ? "fresh" : undefined}>
          <Face who={m.who} />
          <div><b>{CONTENT.people[m.who].name}</b><p>{t(m.text)}</p></div>
          <time>{t(m.time)}</time>
        </li>
      ))}
    </ul>
  );
}

function Sheet({ yard, reminded, onStart, onRemind, onClose, style }: { yard: Yard; reminded: boolean; onStart: () => void; onRemind: () => void; onClose: () => void; style?: CSSProperties }) {
  const t = useT();
  const c = CONTENT.yard;
  const name = t(c.name, { n: yard.id });
  return (
    <div className="sheet" role="dialog" aria-label={name} style={style}>
      <div className="photo"><img src={CONTENT.images.cones} alt="" /><span className="chip">{t(CONTENT.status[yard.status])}</span><button type="button" className="x" aria-label={t(c.close)} onClick={onClose}><X /></button></div>
      <div className="body">
        <h3>{name} · {t(CONTENT.hops[yard.hop])}</h3>
        <p className="size">{t(c.size, { area: yard.area, rows: yard.rows })}</p>
        <p className="ripe"><b>{yard.ripe}%</b>{t(c.ripe)}</p>
        <div className="track"><i style={{ width: `${yard.ripe}%` }} /></div>
        <p className="facts"><span>{t(CONTENT.layers.alpha)} {yard.alpha}%</span><span>{t(CONTENT.layers.moisture)} {yard.moisture}%</span></p>
        {yard.status === "ready" && <button type="button" className="go" onClick={onStart}>{t(c.start)}</button>}
        {yard.status === "cutting" && <p className="go quiet"><Check />{t(c.started)}</p>}
        {yard.status === "resting" && <p className="go quiet"><Check />{t(c.done)}</p>}
        {yard.status === "growing" && <button type="button" className="go quiet" aria-pressed={reminded} onClick={onRemind}>{reminded && <Check />}{t(reminded ? c.reminded : c.remind)}</button>}
      </div>
    </div>
  );
}

function FarmMap({ yards, view, onView, open, setOpen, layer, setLayer, onStart }: { yards: Yard[]; view: View; onView: (v: View) => void; open: number | null; setOpen: (id: number | null) => void; layer: Layer | null; setLayer: (l: Layer | null) => void; onStart: () => void }) {
  const t = useT();
  const stacked = useStacked();
  const [reminders, setReminders] = useState<number[]>([]);
  const yard = yards.find((y) => y.id === open);
  useEffect(() => {
    if (open === null) return;
    const outside = (e: PointerEvent) => { if (!(e.target as Element).closest(".pin, .sheet")) setOpen(null); };
    const key = (e: KeyboardEvent) => { if (e.key === "Escape") setOpen(null); };
    document.addEventListener("pointerdown", outside);
    document.addEventListener("keydown", key);
    return () => { document.removeEventListener("pointerdown", outside); document.removeEventListener("keydown", key); };
  }, [open, setOpen]);
  const sheet = (style?: CSSProperties) => yard && (
    <Sheet yard={yard} style={style} reminded={reminders.includes(yard.id)} onStart={onStart} onClose={() => setOpen(null)}
      onRemind={() => setReminders((list) => (list.includes(yard.id) ? list.filter((id) => id !== yard.id) : [...list, yard.id]))} />
  );
  const strength = (y: Yard) => (layer === "moisture" ? (y.moisture - 70) / 18 : (y.alpha - 2.4) / 6);
  return (
    <section className="map" aria-label={t(CONTENT.views.map)}>
      <svg width="0" height="0" style={{ position: "absolute" }} aria-hidden="true">
        <filter id="dusk" colorInterpolationFilters="sRGB"><feColorMatrix values=".82 .46 -.16 0 -.12  .32 .42 -.02 0 -.115  .1 .12 .14 0 -.05  0 0 0 1 0" /></filter>
        <filter id="gold" colorInterpolationFilters="sRGB"><feColorMatrix values="1.15 1.05 .1 0 -.14  .55 .92 .05 0 -.15  .1 .26 .12 0 -.05  0 0 0 1 0" /></filter>
      </svg>
      <div className="world" style={{ "--parcel": PARCEL } as CSSProperties}>
        <img className="plate" src={CONTENT.images.farm} alt="" />
        <div className="lit"><img className="plate" src={CONTENT.images.farm} alt="" /></div>
        <svg className={`parcels ${layer ? "show" : ""}`} viewBox="0 0 1800 1134" aria-hidden="true">
          {yards.map((y) => <polygon key={y.id} className="tint" points={soften(PLACES[y.id].shape).join(" ")} fill={layer === "moisture" ? "#f6ead8" : "#f2b25c"} fillOpacity={0.06 + strength(y) * 0.5} />)}
          <polygon className="edge" points={soften(PLACES[7].shape).join(" ")} pathLength={1} />
        </svg>
        <div className="mist" aria-hidden="true"><i /><i /><i /></div>
        <div className="shade" />
        {yards.filter((y) => !PLACES[y.id].far || view === "map").map((y) => {
          const place = PLACES[y.id];
          const hot = y.status === "ready" || y.status === "cutting";
          return (
            <div key={y.id} className={`pin ${hot ? "hot" : ""} ${place.far ? "far" : place.wide ? "wide" : ""} ${open === y.id ? "open" : ""}`} style={{ left: `${(place.pin[0] / 1800) * 100}%`, top: `${(place.pin[1] / 1134) * 100}%` }}>
              {hot && <span className="pulse" />}
              <button type="button" className="tag" aria-expanded={open === y.id} onClick={() => setOpen(open === y.id ? null : y.id)}><i />{t(CONTENT.yard.name, { n: y.id })}<em>· {layer ? `${y[layer]}%` : t(CONTENT.status[y.status])}</em></button>
              {!stacked && open === y.id && sheet({ left: `calc(var(--u) * ${place.sheet[0]})`, top: `calc(var(--u) * ${place.sheet[1]})` })}
            </div>
          );
        })}
      </div>
      <div className="layers">
        {(["alpha", "moisture"] as const).map((id) => <button key={id} type="button" aria-pressed={layer === id} onClick={() => setLayer(layer === id ? null : id)}><Layers />{t(CONTENT.layers[id])}</button>)}
      </div>
      <nav className="rail" aria-label={t(CONTENT.views.label)}>
        <ul>
          <li className="thumb" aria-hidden="true" style={{ "--at": VIEWS.findIndex((v) => v.id === view) } as CSSProperties} />
          {VIEWS.map(({ id, icon: Icon }) => <li key={id}><button type="button" aria-label={t(CONTENT.views[id])} aria-pressed={view === id} onClick={() => onView(id)}><Icon /><span>{t(CONTENT.views[id])}</span></button></li>)}
        </ul>
      </nav>
      {stacked && sheet()}
    </section>
  );
}

function Search({ onYard, onHop, onPerson }: { onYard: (id: number) => void; onHop: (hop: Hop) => void; onPerson: () => void }) {
  const t = useT();
  const [query, setQuery] = useState("");
  const [active, setActive] = useState(false);
  const entries = [
    ...YARDS.map((y) => ({ name: t(CONTENT.yard.name, { n: y.id }), kind: t(CONTENT.hops[y.hop]), run: () => onYard(y.id) })),
    ...HOPS.map((h) => ({ name: t(CONTENT.hops[h.id]), kind: t(CONTENT.orders.title), run: () => onHop(h.id) })),
    ...(["abel", "signe", "tomas"] as const).map((p) => ({ name: CONTENT.people[p].name, kind: t(CONTENT.messages.title), run: onPerson })),
  ];
  const word = query.trim().toLowerCase();
  const hits = word ? entries.filter((e) => e.name.toLowerCase().includes(word)).slice(0, 5) : [];
  const run = (entry?: (typeof entries)[number]) => { if (entry) { setQuery(""); entry.run(); } };
  return (
    <form className="search" role="search" onFocus={() => setActive(true)} onBlur={(e) => { if (!e.currentTarget.contains(e.relatedTarget)) setActive(false); }} onSubmit={(e) => { e.preventDefault(); run(hits[0]); }} onKeyDown={(e) => { if (e.key === "Escape") setQuery(""); }}>
      <label><SearchIcon /><input value={query} onChange={(e) => setQuery(e.target.value)} placeholder={t(CONTENT.header.search)} aria-label={t(CONTENT.header.search)} /></label>
      {active && word && <ul className="hits" onPointerDown={(e) => e.preventDefault()}>{hits.map((h) => <li key={h.name}><button type="button" onClick={() => run(h)}>{h.name}<small>{h.kind}</small></button></li>)}{!hits.length && <li><p role="status">{t(CONTENT.header.noMatch)}</p></li>}</ul>}
    </form>
  );
}

const AREA = [0, 5, 7, 13, 14, 21, 25, 26, 33, 38, 40];
const LOADS = [0.3, 0.42, 0.38, 0.55, 0.62, 0.58, 0.72, 0.8, 0.86, 0.97, 1];
const TRAIL: [number, number][] = [[0, 34], [44, 27], [88, 23], [132, 14], [166, 6]];
const smooth = (list: number[], width: number) => list.map((v, i) => {
  const x = (i * width) / (list.length - 1);
  const mid = x - width / (list.length - 1) / 2;
  return i ? `C${mid} ${44 - list[i - 1]} ${mid} ${44 - v} ${x} ${44 - v}` : `M0 ${44 - v}`;
}).join(" ");

function Harvest({ started, onLog }: { started: boolean; onLog: () => void }) {
  const t = useT();
  const c = CONTENT.harvest;
  const bales = useCount(started ? 318 : 312);
  const cut = useCount(started ? 3090 : 2840);
  const grade = useCount(started ? 93 : 91);
  const run = useCount(started ? 182 : 158);
  const kilns = started ? 7 : 6;
  const about = (label: Text) => `${t(c.about)}: ${t(label)}`;
  return (
    <>
      <div className="head"><h2>{t(c.title)}</h2><button type="button" className="icon" aria-label={t(c.open)} onClick={onLog}><Maximize2 /></button></div>
      <div className="tiles">
        <div className="tile">
          <div className="label">{t(c.bales.label)}<Info label={about(c.bales.label)} note={c.bales.note} /></div>
          <div className="value"><b>{Math.round(bales)}</b><span className="chip">{t(c.bales.chip)}</span></div>
          <svg className="plot" viewBox="0 0 182 48" preserveAspectRatio="none" aria-hidden="true">
            <defs><linearGradient id="fill" x2="0" y2="1"><stop stopColor="#f2b25c" stopOpacity=".72" /><stop offset="1" stopColor="#c98a3a" stopOpacity=".2" /></linearGradient><clipPath id="wipe"><rect width={run} height="60" y="-6" /></clipPath></defs>
            <g clipPath="url(#wipe)"><path d={`${smooth(AREA, 182)} V48 H0 Z`} fill="url(#fill)" /><path d={smooth(AREA, 182)} fill="none" stroke="#f6c47a" strokeWidth="1.8" /></g>
          </svg>
        </div>
        <div className="tile">
          <div className="label">{t(c.kilns.label)}<Info label={about(c.kilns.label)} note={c.kilns.note} /></div>
          <div className="value"><b>{kilns}</b><span className="chip">{t(c.kilns.chip)}</span></div>
          <div className="limit"><span className="chip">{t(c.kilns.limit)}</span></div>
          <svg className="plot" viewBox="0 0 182 48" aria-hidden="true">
            {LOADS.slice(0, started ? 11 : 10).map((v, i) => <g key={i}><line x1={6 + i * 17} x2={6 + i * 17} y1="48" y2={48 - v * 38} stroke="rgba(246,234,216,.55)" strokeWidth="1.4" /><circle cx={6 + i * 17} cy={48 - v * 38} r="3.2" fill="#f6c47a" /></g>)}
          </svg>
        </div>
        <div className="tile">
          <div className="label">{t(c.today.label)}<Info label={about(c.today.label)} note={c.today.note} panel="up" /></div>
          <div className="value"><b>{Math.round(cut).toLocaleString("en-US")}<small>{t(c.today.unit)}</small></b><span className="chip">{t(c.today.chip)}</span></div>
          <svg className="plot" viewBox="0 0 182 48" aria-hidden="true">
            <g><path d={`M${TRAIL.map((p) => p.join(" ")).join(" L")} V44 H0 Z`} fill="url(#fill)" /><path d={`M${TRAIL.map((p) => p.join(" ")).join(" L")}`} fill="none" stroke="#f6c47a" strokeWidth="1.6" strokeDasharray="3 3" />{TRAIL.map(([x, y]) => <circle key={x} cx={x + (x ? 0 : 3)} cy={y} r="2.7" fill="#ffd9a0" />)}</g>
          </svg>
        </div>
        <div className="tile">
          <div className="label">{t(c.grade.label)}<Info label={about(c.grade.label)} note={c.grade.note} panel="up" /></div>
          <div className="gauge">
            <svg viewBox="0 0 182 86" aria-hidden="true">
              {Array.from({ length: 34 }, (_, i) => {
                const a = Math.PI * (1 - i / 33);
                return <line key={i} style={{ "--n": i } as CSSProperties} x1={91 + 60 * Math.cos(a)} y1={82 - 60 * Math.sin(a)} x2={91 + 76 * Math.cos(a)} y2={82 - 76 * Math.sin(a)} stroke={i < (grade / 100) * 34 ? `hsl(${30 + i / 4} 80% ${54 + i / 2}%)` : "rgba(246,234,216,.16)"} strokeWidth="4.2" strokeLinecap="round" />;
              })}
            </svg>
            <b>{Math.round(grade)}%</b>
          </div>
        </div>
      </div>
    </>
  );
}

function Job({ started }: { started: boolean }) {
  const t = useT();
  const c = CONTENT.job;
  const done = started ? 2 : 1;
  return (
    <>
      <div className="head">
        <div className="title"><p className="code">{t(c.code)}</p><h2>{t(c.title)}</h2></div>
        <div className="lead"><Face who="abel" /><span>{t(c.lead)}<b>{CONTENT.people.abel.name}</b></span><Pop label={t(c.about)} face="i">{() => <p role="status">{t(c.note)}</p>}</Pop></div>
      </div>
      <div className="steps"><span>{t(c.progress, { n: done * 25 })}</span><span>{t(c.steps, { n: done })}</span></div>
      <div className="segments" aria-hidden="true">{[0, 1, 2, 3].map((i) => <i key={i} className={i < done ? "full" : undefined} />)}</div>
    </>
  );
}

function Planted({ hop, setHop }: { hop: Hop | null; setHop: (hop: Hop | null) => void }) {
  const t = useT();
  const c = CONTENT.planted;
  const point = (r: number, deg: number) => `${92 + r * Math.cos((deg * Math.PI) / 180)} ${92 + r * Math.sin((deg * Math.PI) / 180)}`;
  return (
    <>
      <h2>{t(c.title)}</h2><p className="note">{t(c.note)}</p>
      <div className="share">
        <div className="ring">
          <svg viewBox="0 0 184 184" aria-hidden="true">
            {HOPS.map((h) => {
              const d = `M${point(h.radius, 135)} A${h.radius} ${h.radius} 0 1 1 ${point(h.radius, 405)}`;
              const length = c.share[h.id];
              return <g key={h.id} fill="none" strokeWidth="13" strokeLinecap="round"><path d={d} stroke="rgba(246,234,216,.09)" /><path className="arc" d={d} stroke={h.color} pathLength={100} strokeDasharray={`${length} 200`} opacity={hop && hop !== h.id ? 0.3 : 1} /></g>;
            })}
          </svg>
          <b>{c.total}</b><small>{t(c.unit)}</small>
        </div>
        <ul className="legend">
          {HOPS.map((h) => <li key={h.id}><button type="button" className={hop && hop !== h.id ? "off" : undefined} aria-pressed={hop === h.id} style={{ "--c": h.color } as CSSProperties} onClick={() => setHop(hop === h.id ? null : h.id)}><i />{t(CONTENT.hops[h.id])}<b>{c.share[h.id]}%</b></button></li>)}
        </ul>
      </div>
    </>
  );
}

function Orders({ hop, setHop }: { hop: Hop | null; setHop: (hop: Hop | null) => void }) {
  const t = useT();
  const c = CONTENT.orders;
  const [months, setMonths] = useState<6 | 12>(12);
  const [picked, setPicked] = useState<number | null>(null);
  const values = c.months.slice(0, months).map((_, i) => (hop ? c.data[hop][i] : HOPS.reduce((sum, h) => sum + c.data[h.id][i], 0)));
  const top = hop ? 2 : 4;
  const best = values.indexOf(Math.max(...values));
  const on = picked !== null && picked < months ? picked : best;
  const spot = (on + 0.5) / months;
  const choice = (key: string, label: Text, active: boolean, run: () => void, close: () => void) => <li key={key}><button type="button" aria-pressed={active} onClick={() => { run(); close(); }}>{t(label)}{active && <Check />}</button></li>;
  return (
    <>
      <div className="head">
        <div><h2>{t(c.title)}</h2><p className="note">{hop ? `${t(CONTENT.hops[hop])} · ` : ""}{t(c.note)}</p></div>
        <div className="tools">
          <Pop label={t(months === 12 ? c.range12 : c.range6)} wrap="rangepop" className="icon range" face={<>{t(months === 12 ? c.range12 : c.range6)}<ChevronDown /></>}>{(close) => <ul>{choice("12", c.range12, months === 12, () => setMonths(12), close)}{choice("6", c.range6, months === 6, () => setMonths(6), close)}</ul>}</Pop>
          <Pop label={t(c.filter)} className={`icon ${hop ? "set" : ""}`} face={<SlidersHorizontal />}>{(close) => <ul>{choice("all", c.all, !hop, () => setHop(null), close)}{HOPS.map((h) => choice(h.id, CONTENT.hops[h.id], hop === h.id, () => setHop(h.id), close))}</ul>}</Pop>
          <Pop label={t(c.about)} face={<b>i</b>}>{() => <p role="status">{t(c.info)}</p>}</Pop>
        </div>
      </div>
      <div className="chart">
        <div className="axis" aria-hidden="true">{Array.from({ length: 9 }, (_, i) => <span key={i}>{i === 8 ? "0" : `${(top - (top / 8) * i).toFixed(hop ? 2 : 1)}k`}</span>)}</div>
        <div className="bars" onPointerLeave={() => setPicked(null)}>
          {values.map((v, i) => <button key={i} type="button" className={i === on ? "on" : undefined} aria-label={t(c.tip, { month: t(c.months[i]), n: v.toFixed(1) })} style={{ "--h": `${(v / top) * 100}%`, "--n": i } as CSSProperties} onPointerEnter={() => setPicked(i)} onFocus={() => setPicked(i)} onClick={() => setPicked(i)}><i /></button>)}
          <span className="tip" aria-hidden="true" style={{ "--x": `clamp(calc(var(--u) * 58), ${spot * 100}%, calc(100% - var(--u) * 58))`, "--y": `${(values[on] / top) * 100}%` } as CSSProperties}>{t(c.tip, { month: t(c.months[on]), n: values[on].toFixed(1) })}</span>
        </div>
        <div className="months" aria-hidden="true">{values.map((_, i) => { const name = t(c.months[i]); const short = name.replace(/月$|(?<=^[A-Z]).+/, ""); return <span key={i}>{short}<small>{name.slice(short.length)}</small></span>; })}</div>
      </div>
    </>
  );
}

function firstLang(): Lang {
  const asked = new URLSearchParams(window.location.search).get("lang");
  if (asked === "en" || asked === "zh") return asked;
  try { const saved = window.localStorage.getItem("lang"); if (saved === "en" || saved === "zh") return saved; } catch { /* storage is blocked in a sandbox */ }
  return CONTENT.defaultLang as Lang;
}

export default function App() {
  const [lang, setLang] = useState<Lang>(firstLang);
  const [view, setView] = useState<View>("overview");
  const [open, setOpen] = useState<number | null>(null);
  const [layer, setLayer] = useState<Layer | null>(null);
  const [hop, setHop] = useState<Hop | null>(null);
  const [started, setStarted] = useState(false);
  const [unread, setUnread] = useState(true);
  const [modal, setModal] = useState<"log" | "messages" | null>(null);
  const t = (text: Text, values?: Record<string, string | number>) => pick(text, lang, values);

  useEffect(() => {
    document.documentElement.lang = lang === "zh" ? "zh-CN" : "en";
    document.title = pick(CONTENT.pageTitle, lang);
  }, [lang]);
  const speak = (next: Lang) => { setLang(next); try { window.localStorage.setItem("lang", next); } catch { /* storage is blocked in a sandbox */ } };

  const show = (next: View) => {
    setView(next);
    setOpen(null);
    if (!window.matchMedia(STACKED).matches) return;
    const card = VIEWS.find((v) => v.id === next)?.card;
    if (card) document.querySelector(`.${card}`)?.scrollIntoView({ block: "start", behavior: calm() ? "auto" : "smooth" });
  };
  const yards = YARDS.map((y) => (started && y.id === 7 ? { ...y, status: "cutting" as const } : y));
  const messages: Message[] = started ? [{ who: "abel", text: CONTENT.messages.started, time: CONTENT.messages.now, fresh: true }, ...MESSAGES] : MESSAGES;
  const focus = VIEWS.find((v) => v.id === view)?.card;
  const card = (name: string, side: string, delay: number, children: ReactNode) => <section className={`card ${name} ${side} ${focus === name ? "focus" : ""}`} style={{ "--d": `${delay}ms` } as CSSProperties}>{children}</section>;

  return (
    <LangContext.Provider value={lang}>
      <style>{CSS}</style>
      <main className={`farm ${view === "map" ? "away" : ""}`}>
        <FarmMap yards={yards} view={view} onView={show} open={open} setOpen={setOpen} layer={layer} setLayer={setLayer} onStart={() => setStarted(true)} />
        <header className="top">
          <div className="brand">
            <h1 className="logo"><svg viewBox="0 0 38 38" aria-hidden="true"><rect width="38" height="38" rx="10" fill="#f2b25c" /><path d="M19 7v4M19 11c-4 0-7 2.6-7 6 2.7 1.3 5 1 7-1 2 2 4.3 2.3 7 1 0-3.4-3-6-7-6ZM12.5 19c0 3 1 5 3 6.5 1.7-.7 2.9-2 3.5-4 .6 2 1.8 3.3 3.5 4 2-1.5 3-3.5 3-6.5-2.5.8-4.7.4-6.5-1.3-1.8 1.7-4 2.1-6.5 1.300ZM16.3 26.500c.5 2.3 1.4 3.8 2.7 5 1.3-1.2 2.2-2.7 2.7-5-1.1-.3-2-.9-2.7-1.9-.7 1-1.6 1.6-2.7 1.900Z" fill="#2b1a06" /></svg>{t(CONTENT.brand)}</h1>
            <Search onYard={(id) => { if (PLACES[id].far) setView("map"); else if (view === "map") setView("overview"); setOpen(id); }} onHop={(h) => { setHop(h); show("orders"); }} onPerson={() => { show("messages"); setModal("messages"); }} />
          </div>
          <div className="side">
            <div className="lang" role="group" aria-label={t(CONTENT.header.language)}>{(["en", "zh"] as const).map((l) => <button key={l} type="button" data-lang={l} aria-pressed={lang === l} onClick={() => speak(l)}>{l === "en" ? "EN" : "中文"}</button>)}</div>
            <Pop label={t(CONTENT.header.alerts)} className="bell" wrap="bellpop" onOpen={() => setUnread(false)} face={<><Bell />{unread && <i className="dot" />}</>}>{() => <><h2>{t(CONTENT.header.alerts)}</h2><ul>{CONTENT.header.alertList.map((a) => <li key={a.en}>{t(a)}</li>)}</ul></>}</Pop>
            <div className="me"><Face who="nora" /><span><b>{CONTENT.people.nora.name}</b><small>{t(CONTENT.header.role)}</small></span></div>
          </div>
        </header>
        {card("harvest", "left", 120, <Harvest started={started} onLog={() => setModal("log")} />)}
        {card("job", "left", 230, <Job started={started} />)}
        {card("planted", "low", 250, <Planted hop={hop} setHop={setHop} />)}
        {card("orders", "low", 290, <Orders hop={hop} setHop={setHop} />)}
        {card("messages", "left", 270, <><div className="head"><h2>{t(CONTENT.messages.title)}</h2><button type="button" className="link" onClick={() => setModal("messages")}>{t(CONTENT.messages.all)}</button></div><Feed list={messages.slice(0, 3)} /></>)}
      </main>
      {modal === "messages" && <Modal title={t(CONTENT.messages.title)} onClose={() => setModal(null)}><Feed list={messages} /></Modal>}
      {modal === "log" && <Modal title={t(CONTENT.log.title)} onClose={() => setModal(null)}>
        <table><thead><tr>{CONTENT.log.head.map((h) => <th key={h.en} scope="col">{t(h)}</th>)}</tr></thead>
          <tbody>{CONTENT.log.days.map((d) => <tr key={d.day.en}><td>{t(d.day)}</td><td>{d.cut.toLocaleString("en-US")} {t(CONTENT.harvest.today.unit)}</td><td>{d.bales}</td><td>{d.grade}%</td></tr>)}</tbody></table>
      </Modal>}
    </LangContext.Provider>
  );
}

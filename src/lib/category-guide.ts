// 分类页的说明文字。只在服务端用(文字多,别让客户端组件导入)。
// 只写适合谁、怎么选,不写具体模板名、数量和「都有」「每个」这类会过时的话;
// 数量和共同特点由 categoryFacts() 从模板数据现算
import { categoryLabel, itemText, type Locale } from "./i18n.ts";
import { addedAt } from "./publish.ts";
import type { CategoryRef, INDUSTRIES, INNER_TYPES, ItemSummary, SECTION_TYPES } from "./types.ts";

/** title 是页面标题;lead 是开头一句,也用作搜索结果里的描述 */
export type Guide = { title: string; lead: string; fit: string; choose: string };
type Bilingual = Record<Locale, Guide>;

const GUIDES = {
  site: {
    电商: {
      zh: {
        title: "电商网站模板",
        lead: "给网店和品牌商品站用的整页模板:首屏大图、商品卡片、专题区块和页脚排在同一页里。",
        fit: "适合自己卖货的品牌:服饰、香氛、首饰、户外装备、手作和小批量商品。只卖一两件商品,也可以用单品页的排法。",
        choose: "先看你有多少商品。商品少,选把一件商品讲透的单品页;商品多,选有商品网格或分类入口的店铺首页。再看照片:满版大图的模板靠好照片撑起来,照片不够时选色块和大字为主的。模板只有前端页面,收款和库存要另外接。",
      },
      en: {
        title: "E-commerce website templates",
        lead: "Full-page templates for online shops and product brands, with a hero, product cards, story sections and a footer on one page.",
        fit: "They suit brands that sell their own goods, such as clothing, fragrance, jewellery, outdoor gear, and handmade or small-batch products. A shop with only one or two products can use a single-product layout.",
        choose: "Start with the size of your catalogue. For a few products, pick a page that explains one item in depth. For more, pick a storefront with a product grid or category tiles. Then check your photos. Full-bleed layouts depend on strong photography, so choose colour blocks and large type if you have few pictures. These are front-end pages, so you connect payments and stock yourself.",
      },
    },
    AI: {
      zh: {
        title: "AI 产品网站模板",
        lead: "给 AI 产品和 AI 公司用的官网模板,用来说清产品做什么、怎么工作、怎么开始用。",
        fit: "适合 AI 助手、智能体、语音和安全类产品的官网,也适合刚上线、需要一页讲明白的新产品。",
        choose: "先想访客要看到什么才会信:能演示的产品,选首屏就有界面或动画演示的;原理难懂的,选有流程图和分步说明的。暗色终端风格偏技术读者,面向大众时要留意正文够不够亮、够不够大。",
      },
      en: {
        title: "AI website templates",
        lead: "Website templates for AI products and companies, built to explain what the product does, how it works and how to start.",
        fit: "They suit AI assistants, agents, voice tools and security products, and new launches that need one page to explain themselves.",
        choose: "Decide what a visitor has to see before they believe you. If the product demos well, pick a hero with an interface or an animated demonstration. If the idea is hard to grasp, pick a page with diagrams and step-by-step sections. Dark terminal styles speak to technical readers, so check text size and contrast if your audience is broader.",
      },
    },
    SaaS: {
      zh: {
        title: "SaaS 官网模板",
        lead: "给软件服务用的官网模板,把功能、产品界面和注册入口放在一条清楚的浏览路线上。",
        fit: "适合按月订阅的软件:客户管理、预约提醒、数据同步、设计和创作工具,以及需要官网配合试用注册的团队。",
        choose: "看你能展示什么。界面好看,选有大块产品界面的;界面还没定稿,选用插画、三维图形或大标题撑首屏的。要同时做登录后的页面时,可以再配一个内页模板。",
      },
      en: {
        title: "SaaS website templates",
        lead: "Website templates for software services that lead visitors through features, product screens and a sign-up in a clear order.",
        fit: "They suit subscription software such as CRM, booking and reminders, data sync, and design or creator tools, and teams whose website has to feed a trial sign-up.",
        choose: "Look at what you can show. If your interface looks good, pick a page with large product screens. If it is still changing, pick one where illustration, 3D graphics or a large headline fills the hero. If you also need the screens behind the login, pair the site with an inner page template.",
      },
    },
    金融科技: {
      zh: {
        title: "金融科技网站模板",
        lead: "给银行、理财和财务产品用的官网模板,重点是把数字讲清楚、让人放心。",
        fit: "适合企业账户、理财规划、资产管理和财务工具的官网。",
        choose: "先定语气:面向企业和高净值客户,衬线标题和克制的配色更稳;面向年轻用户,可以选深色和动效更多的。再看有没有放数字和图表的位置。模板里的数字都是示例,上线前要换成你自己的,并补上当地要求的风险提示。",
      },
      en: {
        title: "Fintech website templates",
        lead: "Website templates for banking, wealth and finance products, built to make numbers clear and earn trust.",
        fit: "They suit business accounts, financial planning, wealth management and finance tools.",
        choose: "Set the tone first. Serif headlines and restrained colour feel steadier for companies and private clients, while dark pages with more motion suit a younger audience. Then check that the page has room for figures and charts. The numbers in a template are placeholders, so replace them with your own and add the risk notices your country requires.",
      },
    },
    作品集: {
      zh: {
        title: "作品集网站模板",
        lead: "给设计师、摄影师、开发者、导演和工作室用的个人站与作品集模板。",
        fit: "适合要靠作品说话的人:自由职业者、创意工作室、影像团队,也适合求职时用的个人主页。",
        choose: "按作品的形式选。照片和海报多,选大图网格或整屏画廊;案例需要讲过程,选有案例卡片和文字段落的;作品不多,选单屏的个人页。三维和滚动动效强的模板记忆点高,但要在手机上试一遍,确认作品本身没有被抢走注意力。",
      },
      en: {
        title: "Portfolio website templates",
        lead: "Personal site and portfolio templates for designers, photographers, developers, directors and studios.",
        fit: "They suit people whose work does the talking, such as freelancers, creative studios and film teams, and anyone who needs a personal page for job applications.",
        choose: "Choose by the form of your work. For photos and posters, pick a large image grid or a full-screen gallery. If your projects need explaining, pick a page with case-study cards and text. If you have only a few pieces, pick a single-screen page. Templates with strong 3D or scroll effects are memorable, but try them on a phone and make sure the effect does not upstage the work.",
      },
    },
    教育: {
      zh: {
        title: "教育网站模板",
        lead: "给学校、课程、学习品牌和教育内容用的网站模板。",
        fit: "适合幼儿园和学校、在线课程、科普品牌,以及面向孩子的内容项目。",
        choose: "先分清谁来看。给家长看的,选照片真实、信息好找的;给学生和孩子看的,可以选插画、动画和互动更多的。要招生或报名,就挑有清楚按钮和步骤说明的,再把日期、地点和费用补进去。",
      },
      en: {
        title: "Education website templates",
        lead: "Website templates for schools, courses, learning brands and educational content.",
        fit: "They suit kindergartens and schools, online courses, science and learning brands, and projects made for children.",
        choose: "Decide who is reading. For parents, pick real photos and information that is easy to find. For students and children, illustration, animation and interaction can carry more of the page. If you take enrolments, pick a template with a clear button and steps, then add your dates, places and fees.",
      },
    },
    医疗健康: {
      zh: {
        title: "医疗健康网站模板",
        lead: "给诊所、健康应用、心理咨询和养护品牌用的网站模板。",
        fit: "适合健康应用、数字疗法、心理咨询、美容养护和健康饮品,以及要让人安心预约的服务。",
        choose: "预约类服务优先看预约入口和服务列表是否一眼能找到;产品类看有没有放成分、数据和说明的位置。配色越安静,越适合咨询和诊疗。模板里的疗效说法和数字只是示例,换成你能证明的内容再上线。",
      },
      en: {
        title: "Healthcare website templates",
        lead: "Website templates for clinics, health apps, counselling and wellness brands.",
        fit: "They suit health apps, digital therapeutics, counselling, beauty and spa services and wellness drinks, and any service where people need to feel at ease before they book.",
        choose: "For a service, check that the booking button and list of services are easy to spot. For a product, check for room to show ingredients, data and explanations. Quieter colours fit counselling and care. Health claims and figures in a template are placeholders, so publish only what you can support.",
      },
    },
    旅行: {
      zh: {
        title: "旅行网站模板",
        lead: "给目的地、民宿、营地和旅行品牌用的网站模板,用大图和滚动叙事把地方讲出来。",
        fit: "适合地区旅游站、度假营地、特色住宿、野外导览和旅行租赁品牌。",
        choose: "目的地多、信息多,选有导航栏和分区的;只推一个地方或一趟行程,选一页到底的滚动故事。这类页面很吃照片,先数一数手里有几张能铺满屏幕的横图,再决定用哪一个。",
      },
      en: {
        title: "Travel website templates",
        lead: "Website templates for destinations, stays, retreats and travel brands that use large photos and scrolling to describe a place.",
        fit: "They suit regional tourism sites, retreats, unusual places to stay, wildlife guides and travel rental brands.",
        choose: "If you cover many places, pick a site with a full menu and separate sections. If you promote one place or one trip, pick a single scrolling story. These pages rely on photography, so count how many landscape photos you have that can fill a screen before you decide.",
      },
    },
    餐饮: {
      zh: {
        title: "餐饮网站模板",
        lead: "给餐厅、咖啡店、烘焙店和食品饮料品牌用的网站模板。",
        fit: "适合要展示菜单、门店和营业信息的餐厅与小店,也适合卖酱料、酒水、农产品的食品品牌。",
        choose: "开店的,先看菜单、地址和营业时间放在哪里;卖货的,先看商品卡片和介绍区。照片拍得好,选满版大图的;照片少,选靠色块、大字和图形撑起来的。",
      },
      en: {
        title: "Restaurant, café and food brand website templates",
        lead: "Website templates for restaurants, cafés, bakeries, and food and drink brands.",
        fit: "They suit restaurants and small shops that need to show a menu, a location and opening hours, and food brands that sell sauces, wine or produce.",
        choose: "If you run a venue, check where the menu, address and opening hours go. If you sell products, check the product cards and the story section. With good food photography, pick a full-bleed layout. Without it, pick one built on colour blocks, large type and graphics.",
      },
    },
    房地产: {
      zh: {
        title: "房地产网站模板",
        lead: "给楼盘、开发商、建筑和室内设计工作室用的网站模板。",
        fit: "适合推一个楼盘或一批房源的开发商,也适合建筑、室内设计、定制家具和庭院工作室展示项目。",
        choose: "卖房源,选有项目卡片、户型和预约看房入口的;展示设计能力,选有项目网格和大图的。只推一栋楼时,一页到底的滚动叙事比多栏目更集中。面积、价格和交付时间请按真实情况填写。",
      },
      en: {
        title: "Real estate website templates",
        lead: "Website templates for property developments, home builders, architects and interior studios.",
        fit: "They suit developers promoting one building or a set of homes, and architecture, interior, cabinetry and garden studios that show finished projects.",
        choose: "To sell homes, pick a page with project cards, floor plans and a way to book a viewing. To show design work, pick a project grid with large photos. For a single building, one scrolling story is more focused than a site with many sections. Fill in areas, prices and handover dates from your real listing.",
      },
    },
    游戏: {
      zh: {
        title: "游戏网站模板",
        lead: "给游戏、玩家社区和复古数字文化项目用的网站模板。",
        fit: "适合游戏发布页、玩家社区和活动页,也适合想要强烈氛围的数字创作项目。",
        choose: "先看首屏放什么:有预告片,选视频首屏的;只有截图和原画,选靠文字和动效撑氛围的。再确认加入社区或下载的按钮在手机上够显眼。",
      },
      en: {
        title: "Gaming website templates",
        lead: "Website templates for games, player communities and retro digital culture projects.",
        fit: "They suit game launch pages, player communities and events, and digital projects that need a strong mood.",
        choose: "Start with what fills the hero. With a trailer, pick a video hero. With only screenshots and concept art, pick a page that builds its mood from type and motion. Then check that the join or download button stands out on a phone.",
      },
    },
    Web3: {
      zh: {
        title: "Web3 网站模板",
        lead: "给区块链网络、链上基础设施、研究团队和加速器用的网站模板。",
        fit: "适合底层网络、开发者工具、机构服务、研究实验室和投资加速项目。",
        choose: "面向开发者,选有代码窗口和文档入口的;面向机构和合作方,选有合作方列表、流程图和团队介绍的。模板里的数据和合作方都是虚构示例,上线前换成真实内容。",
      },
      en: {
        title: "Web3 website templates",
        lead: "Website templates for blockchain networks, on-chain infrastructure, research teams and accelerators.",
        fit: "They suit base networks, developer tools, institutional services, research labs and accelerator programmes.",
        choose: "For developers, pick a page with a code window and a route to your docs. For institutions and partners, pick one with a partner list, process diagrams and a team section. Figures and partners in a template are fictional, so replace them before you publish.",
      },
    },
    其他: {
      zh: {
        title: "其他行业网站模板",
        lead: "不归入上面几个行业的整站模板:公益、活动、俱乐部、字体、物流和更多。",
        fit: "适合公益组织、节庆活动、会员俱乐部、字体厂牌、运输公司,以及找不到对应行业的项目。",
        choose: "按页面要完成的事来选,不要按行业名来选。招募会员或志愿者,看有没有清楚的加入按钮;办活动,看日期和日程放在哪里;展示一件东西,看首屏给它留了多大位置。换掉文字和图片后,别的行业也能用。",
      },
      en: {
        title: "Website templates for other industries",
        lead: "Full-page templates outside the main industries: charities, events, clubs, type foundries, logistics and more.",
        fit: "They suit nonprofits, festivals, membership clubs, type foundries, haulage companies and projects that do not match a listed industry.",
        choose: "Choose by the job the page has to do, not by its industry. To recruit members or volunteers, look for a clear join button. For an event, check where the date and programme go. To present one thing, check how much of the hero it gets. With new text and images, a template can serve a different industry.",
      },
    },
  } satisfies Record<(typeof INDUSTRIES)[number], Bilingual>,
  section: {
    导航栏: {
      zh: {
        title: "网站导航栏模板",
        lead: "单独拆出来的网站顶部导航栏,可以直接换到你现有的页面上。",
        fit: "适合页面主体已经做好、只想换顶栏的人,也适合从零拼页面时先定下导航。",
        choose: "先数菜单项:三到六个用胶囊或单行导航就够;还要放电话、语言和搜索,选两层的。再看滚动时要不要一直留在顶部,以及手机上菜单怎么展开。",
      },
      en: {
        title: "Navbar templates",
        lead: "Website navigation bars as separate sections, ready to drop onto a page you already have.",
        fit: "They suit people whose page is finished except for the header, and anyone who builds a page from parts and wants to settle the navigation first.",
        choose: "Count your menu items. Three to six fit a pill or single-row bar. If you also need a phone number, languages and search, pick a two-tier header. Then decide whether it should stay on screen while scrolling, and check how the menu opens on a phone.",
      },
    },
    "Hero 首屏": {
      zh: {
        title: "网站首屏(Hero)模板",
        lead: "网站打开后的第一屏:标题、主视觉和主按钮,单独拆成可以替换的区块。",
        fit: "适合想换掉平淡首屏的现有网站,也适合只需要一屏的发布页、活动页和个人页。",
        choose: "先定主视觉。有好照片或视频,选图片和视频首屏;没有素材,选用文字、图形或代码动画做主角的。动效强的首屏要留意标题是否一眼能读完,以及手机上是否流畅。",
      },
      en: {
        title: "Hero section templates",
        lead: "The first screen of a website, with its headline, main visual and button, as a section you can swap in.",
        fit: "They suit an existing site with a flat opening, and launch, event or personal pages that need only one screen.",
        choose: "Decide on the main visual first. With good photos or footage, pick an image or video hero. Without them, pick one led by type, shapes or code-drawn animation. For heroes with heavy motion, check that the headline reads at a glance and that it runs smoothly on a phone.",
      },
    },
    功能介绍: {
      zh: {
        title: "功能介绍区块模板",
        lead: "用来介绍功能、服务或理念的页面区块,放在首屏下面最常见。",
        fit: "适合要把几项功能或服务并排讲清楚的产品页和公司官网。",
        choose: "三到六项内容差不多长,选卡片;内容有主次,选图文分栏;只想说一句理念,选大字宣言。需要点击才能看全的排法,记得把最重要的一项默认展开。",
      },
      en: {
        title: "Feature section templates",
        lead: "Page sections that present features, services or an idea, most often placed right under the hero.",
        fit: "They suit product pages and company sites that need to explain several features or services side by side.",
        choose: "For three to six points of similar length, pick cards. If one point matters more, pick a split layout with text and a visual. To state a single idea, pick a large-type manifesto. If a layout hides content behind a click, open the most important item by default.",
      },
    },
    "产品/作品网格": {
      zh: {
        title: "产品与作品网格模板",
        lead: "把商品、案例或作品排成一组的页面区块:网格、横滑卡片和可拖动的画廊。",
        fit: "适合店铺首页、案例列表、作品展示和视频合集。",
        choose: "看你的图片比例。竖图和短视频用竖版卡片,横图用宽卡片,尺寸不一的作品用错落排列。数量会一直增加时选网格,只想推几件时选横滑或画廊。",
      },
      en: {
        title: "Product grid and portfolio grid templates",
        lead: "Sections that arrange products, case studies or work as a set, in grids, sliding card rows and draggable galleries.",
        fit: "They suit storefronts, case study lists, portfolios and video collections.",
        choose: "Go by the shape of your images. Use tall cards for portrait photos and short videos, wide cards for landscape images, and staggered layouts for mixed sizes. Pick a grid if the list will keep growing, and a sliding row or gallery if you want to feature only a few.",
      },
    },
    数据展示: {
      zh: {
        title: "数据展示区块模板",
        lead: "用大数字和简短说明展示成果的页面区块。",
        fit: "适合要用数字证明成果的官网、年度报告、公益项目和融资介绍。",
        choose: "只有三四个数字,选大字卡片;条目多、还要写来源和说明,选台账式的分行排法。每个数字旁边都留一句它怎么来的,模板里的数字只是示例。",
      },
      en: {
        title: "Stats section templates",
        lead: "Page sections that show results with large numbers and short notes.",
        fit: "They suit company sites, annual reports, nonprofits and investor pages that use figures as proof.",
        choose: "With three or four figures, pick large-number cards. With more entries, or with sources and notes to show, pick a ledger-style list. Leave a line beside each number that says where it comes from. The figures in a template are only examples.",
      },
    },
    用户评价: {
      zh: {
        title: "用户评价区块模板",
        lead: "展示客户评价和引语的页面区块:卡片、轮播和错落排列。",
        fit: "适合已经有真实评价的产品、服务和工作室。",
        choose: "评价短而多,选卡片墙;只有几条但分量重,选一次显示一条的轮播。轮播要能手动切换。模板里的人名和评价是虚构的,换成你征得同意的真实评价再上线。",
      },
      en: {
        title: "Testimonial section templates",
        lead: "Page sections that show customer quotes as cards, carousels and staggered layouts.",
        fit: "They suit products, services and studios that already have real feedback.",
        choose: "For many short quotes, pick a wall of cards. For a few strong ones, pick a carousel that shows one at a time, and make sure visitors can move it themselves. Names and quotes in a template are fictional, so replace them with real ones you have permission to use.",
      },
    },
    价格表: {
      zh: {
        title: "价格表模板",
        lead: "展示套餐、单价或报价方式的页面区块。",
        fit: "适合订阅产品、按项目报价的工作室,以及单价明确的商品。",
        choose: "套餐两到四档,选并排卡片;每档包含的内容很长,选分行的价目表;价格随用量变化,选能拖动计算的。把推荐的一档标出来,并写清是否含税、按月还是按年。",
      },
      en: {
        title: "Pricing section templates",
        lead: "Page sections that present plans, unit prices or the way you quote.",
        fit: "They suit subscription products, studios that quote per project, and goods with fixed prices.",
        choose: "For two to four plans, pick side-by-side cards. If each plan has a long list of contents, pick a price list in rows. If the price depends on usage, pick one with an interactive calculator. Mark the plan you recommend, and state whether tax is included and whether you bill monthly or yearly.",
      },
    },
    FAQ: {
      zh: {
        title: "常见问题(FAQ)区块模板",
        lead: "把常见问题和回答收进一个区块,多数用点开展开的列表。",
        fit: "适合访客下单、报名或联系之前总会问同样几件事的网站。",
        choose: "问题在四到八个之间,用折叠列表最好读。先放影响决定的问题:价格、退换、时间。回答写完整的一句话,搜索引擎和 AI 才容易引用。",
      },
      en: {
        title: "FAQ section templates",
        lead: "Sections that collect common questions and answers, usually as a list that opens on click.",
        fit: "They suit sites where visitors ask the same few things before they order, sign up or get in touch.",
        choose: "Four to eight questions read well as an accordion. Put the ones that affect the decision first, such as price, returns and timing. Write each answer as a full sentence, which makes it easier for search engines and AI tools to quote.",
      },
    },
    "CTA 横幅": {
      zh: {
        title: "行动号召(CTA)区块模板",
        lead: "放在页面中段或结尾、请访客做下一步的区块:一句话加一个按钮。",
        fit: "适合页面内容已经够多、缺一个明确收尾的官网和落地页。",
        choose: "一个区块只推一个动作。要让人联系你,选带人像和联系方式的;要让人购买或试用,选大标题加单个按钮的。底色最好和上下区块拉开。",
      },
      en: {
        title: "CTA section templates",
        lead: "Sections for the middle or end of a page that ask the visitor to take the next step, with one line and one button.",
        fit: "They suit websites and landing pages that have enough content but no clear ending.",
        choose: "Ask for one action per section. If you want people to contact you, pick one with portraits and contact details. If you want a purchase or a trial, pick a large headline with a single button. Use a background that differs from the sections above and below.",
      },
    },
    "表单/登录": {
      zh: {
        title: "表单与登录区块模板",
        lead: "邮件订阅、报名和登录用的表单区块。",
        fit: "适合要收集邮箱、预约或注册信息的页面。",
        choose: "只要邮箱,选一行式的;还要姓名和需求,选两栏的。字段越少填的人越多。模板只有界面,提交后的数据要接到你自己的服务,并写明用途。",
      },
      en: {
        title: "Form and login templates",
        lead: "Form sections for newsletters, sign-ups and logins.",
        fit: "They suit pages that collect email addresses, bookings or registrations.",
        choose: "If you need only an email address, pick a single-row form. If you also need a name and a message, pick a two-panel layout. Ask for as little as you can. The template is only the interface, so connect it to your own service and say what you use the data for.",
      },
    },
    页脚: {
      zh: {
        title: "网站页脚模板",
        lead: "网站最底部的区块:链接分栏、订阅框、联系方式和版权信息。",
        fit: "适合想让页面有个像样结尾的网站,也适合要把条款、隐私和联系方式归到一处的网站。",
        choose: "链接多,选分栏的;链接少,选把品牌名放大当主角的。要收邮箱,选带订阅框的。检查条款、隐私和联系方式都有位置。",
      },
      en: {
        title: "Footer templates",
        lead: "The last section of a website, with link columns, a newsletter field, contact details and legal lines.",
        fit: "They suit sites that need a proper ending, and sites that want terms, privacy and contact details in one place.",
        choose: "With many links, pick a footer with columns. With few, pick one that turns the brand name into the main visual. To collect email addresses, pick one with a newsletter field. Check that terms, privacy and contact details all have a place.",
      },
    },
  } satisfies Record<(typeof SECTION_TYPES)[number], Bilingual>,
  inner: {
    "AI 对话": {
      zh: {
        title: "AI 对话界面模板",
        lead: "登录后的 AI 聊天页面:输入框、消息列表和对话记录。",
        fit: "适合给自己的模型或智能体做聊天界面的团队。",
        choose: "先看状态是否齐全:空白页、思考中、逐字输出、停止和出错重试。要长期使用的产品,选带历史记录侧栏的;只做一次性问答,选单屏的。模板里的回答是写好的示例,真实回答要接你自己的模型。",
      },
      en: {
        title: "AI chat interface templates",
        lead: "AI chat screens for signed-in users, with a message box, a thread and past conversations.",
        fit: "They suit teams that build a chat interface for their own model or agent.",
        choose: "Check the states first: empty, thinking, streaming, stopped, and error with retry. For a product people return to, pick one with a history sidebar. For one-off questions, a single screen is enough. Replies in a template are pre-written, so connect your own model for real answers.",
      },
    },
    仪表盘: {
      zh: {
        title: "仪表盘与管理后台模板",
        lead: "登录后的数据总览页面:指标卡片、图表、列表和常用操作。",
        fit: "适合要做后台、经营看板或账户总览的产品。",
        choose: "列出用户每天第一眼要看的三个数字,选能把它们放在最上面的。操作多,选带侧栏和表格的;盯现场情况,选地图或大图为主的。模板用的是示例数据,要接上你自己的接口。",
      },
      en: {
        title: "Dashboard and admin templates",
        lead: "Overview screens for signed-in users, with key figures, charts, lists and common actions.",
        fit: "They suit products that need an admin area, an operations board or an account overview.",
        choose: "Write down the three numbers your users check first each day, and pick a layout that puts them at the top. For many actions, pick one with a sidebar and tables. To watch a site or a place, pick one led by a map or a large image. Templates use sample data, so connect your own.",
      },
    },
    "数据表格/列表": {
      zh: {
        title: "数据表格页面模板",
        lead: "登录后用来查找、筛选和处理多条记录的列表页面。",
        fit: "适合订单、客户、库存和工单这类记录很多的产品。",
        choose: "看搜索、筛选、排序和批量操作是否够用,再看手机上表格怎么变。",
      },
      en: {
        title: "Data table page templates",
        lead: "List screens for signed-in users who search, filter and work through many records.",
        fit: "They suit products with many orders, customers, stock items or tickets.",
        choose: "Check that search, filters, sorting and bulk actions cover your needs, then check how the table changes on a phone.",
      },
    },
    详情页: {
      zh: {
        title: "产品内详情页模板",
        lead: "登录后查看一条记录全部信息的页面。",
        fit: "适合订单详情、客户资料、任务和文件这类页面。",
        choose: "看主要信息和操作按钮是否在第一屏,再看历史记录和附件有没有位置。",
      },
      en: {
        title: "Detail page templates",
        lead: "Screens for signed-in users that show everything about one record.",
        fit: "They suit order details, customer profiles, tasks and files.",
        choose: "Check that the key facts and actions sit on the first screen, then look for room for history and attachments.",
      },
    },
    "编辑器/画布": {
      zh: {
        title: "编辑器与画布界面模板",
        lead: "登录后进行创作和编辑的界面:编辑区、工具和设置面板。",
        fit: "适合写作、配音、设计和流程搭建类工具。",
        choose: "先看编辑区够不够大,再看工具栏和设置面板能不能收起。历史版本和撤销也要有位置。",
      },
      en: {
        title: "Editor and canvas templates",
        lead: "Screens where signed-in users create and edit, with a work area, tools and a settings panel.",
        fit: "They suit writing, voice, design and workflow tools.",
        choose: "Check the size of the work area first, then whether toolbars and panels can be hidden. Look for a place for versions and undo.",
      },
    },
    设置与账号: {
      zh: {
        title: "设置与账号页面模板",
        lead: "登录后修改资料、密码、通知和订阅的页面。",
        fit: "适合任何有用户账号的产品。",
        choose: "设置项多,选带分组导航的;少,选单页的。看保存、出错和删除账号的提示是否写清楚。",
      },
      en: {
        title: "Settings and account page templates",
        lead: "Screens where signed-in users change their profile, password, notifications and plan.",
        fit: "They suit any product with user accounts.",
        choose: "For many settings, pick a layout with grouped navigation. For a few, one page is enough. Check that saving, errors and account deletion are explained clearly.",
      },
    },
    "消息/收件箱": {
      zh: {
        title: "消息与收件箱界面模板",
        lead: "登录后收发和处理消息的界面。",
        fit: "适合客服、团队沟通和邮件类产品。",
        choose: "看会话列表和正文能不能同时显示,再看未读、搜索和手机上的切换方式。",
      },
      en: {
        title: "Inbox and messaging templates",
        lead: "Screens where signed-in users read, send and sort messages.",
        fit: "They suit support desks, team chat and email products.",
        choose: "Check whether the list and the open message show side by side, then look at unread states, search and how the two switch on a phone.",
      },
    },
    个人主页: {
      zh: {
        title: "用户个人主页模板",
        lead: "产品里展示一位用户资料和内容的页面。",
        fit: "适合社区、创作者平台和团队目录。",
        choose: "看头像、简介和内容列表的主次,再看本人和访客看到的按钮是否不同。",
      },
      en: {
        title: "User profile page templates",
        lead: "Screens inside a product that show one user's details and content.",
        fit: "They suit communities, creator platforms and team directories.",
        choose: "Look at the balance of photo, bio and content list, then check that the owner and a visitor get different buttons.",
      },
    },
    "购物车/结账": {
      zh: {
        title: "购物车与结账页面模板",
        lead: "从购物车到填写地址和付款的页面。",
        fit: "适合网店和卖票、卖课的网站。",
        choose: "看总价、运费和错误提示是否一直看得到。步骤越少越好。模板只有界面,付款要接支付服务。",
      },
      en: {
        title: "Cart and checkout templates",
        lead: "Screens that take a buyer from the cart to an address and payment.",
        fit: "They suit online shops and sites that sell tickets or courses.",
        choose: "Check that the total, shipping and error messages stay visible, and prefer fewer steps. The template is only the interface, so connect a payment service.",
      },
    },
    "文档/阅读": {
      zh: {
        title: "文档与阅读页面模板",
        lead: "用来阅读长内容的页面:目录、正文和搜索。",
        fit: "适合帮助中心、开发文档和知识库。",
        choose: "看正文行宽和字号是否好读,再看目录、搜索和代码块的样式。",
      },
      en: {
        title: "Docs and reading page templates",
        lead: "Screens for long content, with a table of contents, body text and search.",
        fit: "They suit help centres, developer docs and knowledge bases.",
        choose: "Check line length and text size first, then the contents list, search and code blocks.",
      },
    },
    其他: {
      zh: {
        title: "其他产品内页模板",
        lead: "不归入其他内页分类的产品界面。",
        fit: "适合需要特殊界面、又想从现成排法改起的产品。",
        choose: "按用户在这一屏要完成的事来选,再看空白、加载和出错时的样子。",
      },
      en: {
        title: "Other inner page templates",
        lead: "Product screens that do not fit the other inner page categories.",
        fit: "They suit products that need an unusual screen and want an existing layout to start from.",
        choose: "Choose by what the user has to finish on this screen, then check the empty, loading and error states.",
      },
    },
  } satisfies Record<(typeof INNER_TYPES)[number], Bilingual>,
};

export function categoryGuide({ scope, category }: CategoryRef, locale: Locale): Guide {
  return (GUIDES[scope] as Record<string, Bilingual>)[category][locale];
}

/** 几乎每个模板都带的标签 */
const LANGUAGE_TAG = /^(bilingual en\/zh|中英双语)$/i;
/** 说明不了这一类有什么特点的标签:双语,以及分类名本身(页脚模板的「页脚」) */
const saysNothing = (tag: string, category: string, locale: Locale) => LANGUAGE_TAG.test(tag) || categoryLabel(category, locale).toLowerCase().includes(tag);

export type CategoryFacts = { count: number; withPrompt: number; withSource: number; newest?: string; traits: { label: string; count: number }[] };

/** 这一类模板的实际情况,全部从公开字段现算;traits 是至少两个模板都写了的标签 */
export function categoryFacts(items: ItemSummary[], locale: Locale): CategoryFacts {
  const traits = new Map<string, { label: string; count: number }>();
  for (const item of items) {
    const tags = new Map(itemText(item, locale).tags.map((tag) => [tag.trim().toLowerCase(), tag.trim()]));
    for (const [key, label] of tags) {
      if (saysNothing(key, item.category, locale)) continue;
      const seen = traits.get(key);
      if (seen) seen.count++;
      else traits.set(key, { label, count: 1 });
    }
  }
  return {
    count: items.length,
    withPrompt: items.filter((i) => i.hasPrompt).length,
    withSource: items.filter((i) => i.hasSource).length,
    newest: items.map(addedAt).sort().at(-1)?.slice(0, 10),
    traits: [...traits.values()].filter((t) => t.count > 1).sort((a, b) => b.count - a.count).slice(0, 8),
  };
}

/** 简介的第一句,给分类页的文字列表用 */
export function firstSentence(text: string) {
  return /^.*?(?:[。！？]|[.!?](?=\s+["“(]?[A-Z0-9])|$)/s.exec(text)?.[0].trim() ?? "";
}

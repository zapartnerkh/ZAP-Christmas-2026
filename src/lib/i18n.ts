export type Language = "en" | "ja" | "zh";

export interface Greeting {
  id: string;
  name: string;
  department?: string;
  message: string;
  language: Language;
  createdAt: number;
}

export interface NavItem {
  id: string;
  labelKey:
    | "navWelcome"
    | "navTree"
    | "navSurprise"
    | "navWishes"
    | "navWall"
    | "navGallery"
    | "navNewYear"
    | "navAbout";
}

export const NAV_ITEMS: NavItem[] = [
  { id: "welcome", labelKey: "navWelcome" },
  { id: "special-surprise", labelKey: "navSurprise" },
  { id: "christmas-wishes", labelKey: "navWishes" },
  { id: "greeting-wall", labelKey: "navWall" },
  { id: "memories-gallery", labelKey: "navGallery" },
  { id: "new-year-2027", labelKey: "navNewYear" }
];

export const INITIAL_GREETINGS: Greeting[] = [
  {
    id: "sample-1",
    name: "ZAP Team",
    department: "All Departments",
    message: "Merry Christmas! Wishing everyone a joyful holiday and a successful 2027. 🎄",
    language: "en",
    createdAt: 1
  },
  {
    id: "sample-2",
    name: "ZAPチーム",
    department: "ZAP一同",
    message: "皆さん、メリークリスマス！来年も一緒に頑張りましょう！",
    language: "ja",
    createdAt: 2
  },
  {
    id: "sample-3",
    name: "ZAP 团队",
    department: "ZAP 全体成员",
    message: "祝大家圣诞快乐！愿 2027 年我们携手同行、再创辉煌！🎄",
    language: "zh",
    createdAt: 3
  }
];

export const COPY = {
  en: {
    // Nav (exact requested order)
    navWelcome: "WELCOME",
    navTree: "CHRISTMAS TREE",
    navSurprise: "SPECIAL SURPRISE",
    navWishes: "CHRISTMAS WISHES",
    navWall: "GREETING WALL",
    navGallery: "MEMORIES & GALLERY",
    navNewYear: "NEW YEAR 2027",
    navAbout: "ABOUT ZAP",

    // Welcome
    welcomeBadge: "ZAP ANNUAL HOLIDAY CELEBRATION",
    welcomeTitle: "Merry Christmas 2026!",
    welcomeSubtitle: "Celebrating Together as One ZAP Family.",
    welcomeIntro:
      "As the year comes to a close, we gather in gratitude and warmth to celebrate every milestone, friendship, and shared dream across ZAP.",
    startCelebration: "START CELEBRATION",
    welcomeNote: "SIEM REAP, CAMBODIA · SEASON OF JOY 2026",
    welcomeCardCaption: "Official ZAP Holiday 2026",

    // Christmas Tree
    treeKicker: "02 — ILLUMINATING OUR SPIRIT",
    treeTitle: "The Golden ZAP Christmas Tree",
    treeSubtitle:
      "Crowned with a shining star and glowing golden ZAP lights — symbolizing our unity, warmth, and bright path ahead.",
    treeModeTwinkle: "Twinkle Lights",
    treeModeWarm: "Warm Gold Glow",
    treeModeFestive: "Festive Sparkle",
    treeBadge: "GLOWING WITH PRIDE · 2026",

    // Special Surprise for Our Boss
    surpriseKicker: "02 — SPECIAL SURPRISE FOR OUR BOSS",
    surpriseSectionTitle: "A Special Gift for Our Boss",
    surpriseSectionHint: "A heartfelt holiday surprise prepared with gratitude by the entire ZAP team.",
    openSurpriseBtn: "OPEN YOUR SURPRISE",
    closeSurpriseBtn: "WRAP GIFT AGAIN",
    bossThankYouTitle: "Thank You for Guiding Our ZAP Family",
    bossThankYouBody:
      "Thank you for your inspiring vision, steady leadership, and the genuine care you show every member of our team throughout the year. Your trust gives us the confidence to grow, innovate, and succeed together.",
    bossFunnyHeading: "Dear Boss…",
    bossFunnyBody:
      "We waited for our Christmas gifts… We checked under the tree, on our desks, and even our bank accounts! 😂 No gifts appeared. But then we realised: working together as one team is already a wonderful gift. Thank you for your leadership, support, and trust.",
    bossSignature: "With Love, Your ZAP Team ❤️",
    bossVipTag: "VIP GIFT · FOR OUR BOSS",
    bossOpeningText: "Unwrapping your surprise…",
    bossSealTop: "BEST BOSS",
    bossSealYear: "ZAP 2026",
    bossMiniGiftsHeading: "Tap each golden seal to open 3 special wishes from our team",
    bossMiniGifts: [
      {
        badge: "GIFT 01",
        title: "Gratitude & Respect",
        body: "Thank you for every lesson, kind guidance, and opportunity you shared with us throughout 2026."
      },
      {
        badge: "GIFT 02",
        title: "Dedication & Unity",
        body: "Our promise to stand together as One ZAP — dreaming bigger and achieving even greater milestones in 2027."
      },
      {
        badge: "GIFT 03",
        title: "Health & Happiness",
        body: "Wishing you and your loved ones endless joy, peace, good health, and unforgettable holiday moments."
      }
    ],
    bossCelebrateBtn: "Celebrate Again!",
    bossTapToReveal: "Tap to reveal",

    // Christmas Wishes (3 languages + rotating team showcase)
    wishesKicker: "03 — CHRISTMAS WISHES",
    wishesTitle: "Season's Greetings Around ZAP",
    wishesSubtitle:
      "Warm Christmas wishes in English, Japanese, and Simplified Chinese — plus live wishes shared by our colleagues.",
    switchToLang: "View site in",
    activeLangBadge: "Active Language",
    wishFeedKicker: "LIVE TEAM WISHES & LETTERS",
    wishTitlePrefix: "A Wish from",
    wishSignPrefix: "Warm Christmas wishes from",
    autoPlaying: "Auto-playing",
    pausedLabel: "Paused",
    nextUp: "Next",
    addYourWish: "Write your wish",

    // Greeting Wall
    wallKicker: "04 — GREETING WALL",
    wallTitle: "Our Christmas Greeting Wall",
    wallText:
      "Write a warm Christmas message for your colleagues — watch your postcard letter auto-fill live and join the ZAP celebration wall.",
    nameLabel: "Your Name",
    departmentLabel: "Department (Optional)",
    messageLabel: "Your Christmas Message",
    placeholderName: "Enter your name",
    placeholderDepartment: "e.g., Engineering, Design, Operations",
    placeholderMessage: "Write a kind Christmas wish…",
    submitWish: "Post Greeting",
    postedToast: "Your Christmas wish has been added to the wall! 🎄",
    previewLabel: "Live Christmas Postcard Preview",
    previewHint: "Type your name and wish — your letter auto-fills here in real time.",
    viewPostcard: "View Letter",
    emptyWall: "No greetings yet. Be the first to share one!",
    countLabel: "greetings shared",
    nameRequired: "Please enter your name and a message.",
    limitMsg: "Please keep your message under 300 characters.",
    localNote: "Demo mode: greetings are saved in this browser only.",

    // Memories & Gallery
    galleryKicker: "05 — MEMORIES & GALLERY",
    galleryTitle: "Cherished ZAP Moments",
    gallerySubtitle:
      "Celebrating the smiles, teamwork, and festive warmth that made 2026 unforgettable. Click any photo to view full size.",
    galleryViewPhoto: "View Photo",
    galleryClose: "Close lightbox",
    galleryPhotos: [
      {
        title: "One ZAP Family Together",
        tag: "TEAM SPIRIT",
        caption: "Smiling side by side at the ZAP office — proud of everything we achieved together."
      },
      {
        title: "ZAP Christmas Tree 2026",
        tag: "HOLIDAY ARTWORK",
        caption: "Our glowing golden ZAP Christmas tree lighting up the 2026 holiday season."
      },
      {
        title: "Season of Joy Memories",
        tag: "FESTIVE MOMENTS",
        caption: "Warm lights, shared laughter, and holiday memories we carry into the new year."
      }
    ],

    // New Year 2027
    nyKicker: "06 — COUNTDOWN TO 2027",
    nyTitle: "Happy New Year 2027",
    nySubtitle:
      "Counting down the moments to a radiant new chapter filled with health, growth, and remarkable success for every member of ZAP.",
    nyDays: "DAYS",
    nyHours: "HOURS",
    nyMinutes: "MINUTES",
    nySeconds: "SECONDS",
    nyArrivedTitle: "Welcome, 2027! ✨",
    nyArrivedBody: "Happy New Year to the entire ZAP family around Asia!",
    nyWishHeading: "Our Company Wishes for 2027",
    nyWishes: [
      "May 2027 bring new breakthroughs, proud achievements, and inspiring projects.",
      "May every ZAP member enjoy good health, happiness, and precious moments with loved ones.",
      "Together as one united team, let us turn our boldest aspirations into reality."
    ],
    nyFireworksBtn: "Launch Fireworks",

    // About ZAP
    aboutKicker: "07 — ABOUT ZAP",
    aboutCompanyName: "ZAP ZEAL ASPIRATION PARTNER ASIA CO., LTD.",
    aboutSlogan: "One Team. One Dream. One ZAP.",
    aboutIntro:
      "At ZAP ZEAL ASPIRATION PARTNER ASIA CO., LTD., we believe extraordinary work begins with passionate people who support and uplift one another. Driven by zeal, guided by shared aspiration, and united as true partners, we create meaningful impact for our clients and our community.",
    aboutAppreciation:
      "To every employee, leader, and partner: thank you for your dedication, creativity, and heart throughout 2026. We are proud to walk into 2027 together.",
    aboutPillars: [
      {
        letter: "Z",
        title: "Zeal",
        desc: "Bringing genuine passion, craftsmanship, and positive energy to everything we build."
      },
      {
        letter: "A",
        title: "Aspiration",
        desc: "Dreaming boldly, learning continuously, and striving for excellence every single day."
      },
      {
        letter: "P",
        title: "Partner",
        desc: "Standing together in trust, respect, and mutual support as one united ZAP family."
      }
    ],

    // Footer
    footerMerry: "Merry Christmas 2026",
    footerNewYear: "Happy New Year 2027",
    footerBody: "Wishing the ZAP family joy, peace, and success in 2027.",
    footerLove: "Made with love by the ZAP team"
  },

  ja: {
    navWelcome: "ようこそ",
    navTree: "クリスマスツリー",
    navSurprise: "特別なサプライズ",
    navWishes: "クリスマスウィッシュ",
    navWall: "メッセージボード",
    navGallery: "思い出＆ギャラリー",
    navNewYear: "ニューイヤー2027",
    navAbout: "ZAPについて",

    welcomeBadge: "ZAP クリスマスセレブレーション",
    welcomeTitle: "メリークリスマス 2026！",
    welcomeSubtitle: "一つのZAPファミリーとして、共に祝うクリスマス。",
    welcomeIntro:
      "一年の締めくくりに、ZAPの仲間と築いてきたすべての歩み・絆・夢に感謝を込めて、心温まるクリスマスをお届けします。",
    startCelebration: "お祝いを始める",
    welcomeNote: "シェムリアップ・カンボジア · SEASON OF JOY 2026",
    welcomeCardCaption: "ZAP ホリデー 2026 公式ビジュアル",

    treeKicker: "02 — 私たちの輝き",
    treeTitle: "黄金のZAPクリスマスツリー",
    treeSubtitle:
      "頂上に輝く星と中央で光る黄金の「ZAP」の文字——チームの結束と明るい未来を照らします。",
    treeModeTwinkle: "きらめきライト",
    treeModeWarm: "ウォームゴールド",
    treeModeFestive: "フェスティブ",
    treeBadge: "誇りある輝き · 2026",

    surpriseKicker: "02 — 社長への特別なサプライズ",
    surpriseSectionTitle: "社長への特別な贈り物",
    surpriseSectionHint: "ZAP社員一同から、日頃の感謝を込めて用意した心温まるサプライズです。",
    openSurpriseBtn: "サプライズを開ける",
    closeSurpriseBtn: "プレゼントを閉じる",
    bossThankYouTitle: "いつもZAPファミリーを導いてくださり感謝いたします",
    bossThankYouBody:
      "一年を通して温かいご指導、揺るぎないリーダーシップ、そして一人ひとりを大切にしてくださるお心遣いに心より感謝申し上げます。社長の信頼が、私たちが成長し挑戦し続ける原動力です。",
    bossFunnyHeading: "社長へ…",
    bossFunnyBody:
      "クリスマスプレゼントを楽しみに待っていました……ツリーの下も、デスクの上も、銀行口座まで確認しました！😂 でもプレゼントは見つかりませんでした。それでも、みんなで一緒に働けることが、すでに素敵な贈り物だと気づきました。いつもご指導とサポートをありがとうございます。",
    bossSignature: "愛を込めて、ZAPチーム一同 ❤️",
    bossVipTag: "VIPギフト · 社長へ",
    bossOpeningText: "サプライズを開けています…",
    bossSealTop: "BEST BOSS",
    bossSealYear: "ZAP 2026",
    bossMiniGiftsHeading: "3つの黄金のギフトをタップして、チームからの特別な想いを開けてください",
    bossMiniGifts: [
      {
        badge: "GIFT 01",
        title: "感謝と敬意",
        body: "2026年を通して与えてくださった学び、温かいご指導、そして数々の機会に心より感謝いたします。"
      },
      {
        badge: "GIFT 02",
        title: "団結と挑戦",
        body: "2027年も「One ZAP」として一丸となり、さらに大きな夢と成果を実現していくことをお約束します。"
      },
      {
        badge: "GIFT 03",
        title: "健康と幸福",
        body: "社長とご家族の皆様に、尽きない笑顔と安らぎ、そして健やかなホリデーシーズンが訪れますように。"
      }
    ],
    bossCelebrateBtn: "もう一度お祝いする！",
    bossTapToReveal: "タップして開く",

    wishesKicker: "03 — クリスマスウィッシュ",
    wishesTitle: "3か国語でお届けするクリスマスの挨拶",
    wishesSubtitle: "英語・日本語・中国語のグリーティングカードと、仲間から届いた温かいメッセージをご覧ください。",
    switchToLang: "言語を切り替える：",
    activeLangBadge: "表示中の言語",
    wishFeedKicker: "チームからの最新メッセージ",
    wishTitlePrefix: "メッセージ：",
    wishSignPrefix: "心を込めて、",
    autoPlaying: "自動再生中",
    pausedLabel: "一時停止",
    nextUp: "次へ",
    addYourWish: "メッセージを書く",

    wallKicker: "04 — メッセージボード",
    wallTitle: "クリスマスメッセージボード",
    wallText:
      "ZAPの仲間へ温かいメッセージを送りましょう。入力するとハガキにリアルタイムで反映され、ボードに掲載されます。",
    nameLabel: "お名前",
    departmentLabel: "部署（任意）",
    messageLabel: "クリスマスメッセージ",
    placeholderName: "お名前を入力してください",
    placeholderDepartment: "例：開発部、デザイン、運営",
    placeholderMessage: "温かいメッセージを書いてください…",
    submitWish: "投稿する",
    postedToast: "クリスマスメッセージをボードに投稿しました！🎄",
    previewLabel: "クリスマスカード リアルタイムプレビュー",
    previewHint: "お名前とメッセージを入力すると、ハガキに自動で反映されます。",
    viewPostcard: "カードを見る",
    emptyWall: "まだメッセージはありません。最初のメッセージを投稿しましょう！",
    countLabel: "件のメッセージ",
    nameRequired: "名前とメッセージを入力してください。",
    limitMsg: "メッセージは300文字以内で入力してください。",
    localNote: "デモ版：メッセージはこのブラウザ内にのみ保存されます。",

    galleryKicker: "05 — 思い出＆ギャラリー",
    galleryTitle: "ZAPの大切な思い出",
    gallerySubtitle:
      "2026年を彩った笑顔とチームワークの瞬間を振り返ります。写真をクリックすると拡大表示されます。",
    galleryViewPhoto: "拡大表示",
    galleryClose: "閉じる",
    galleryPhotos: [
      {
        title: "One ZAP ファミリー集合",
        tag: "チームスピリット",
        caption: "オフィスで笑顔あふれるZAPメンバー。2026年のすべての挑戦を共に歩みました。"
      },
      {
        title: "ZAP クリスマスツリー 2026",
        tag: "ホリデーアート",
        caption: "黄金のZAPロゴが輝く、2026年クリスマス特別ビジュアル。"
      },
      {
        title: "温かなホリデーの思い出",
        tag: "季節の風景",
        caption: "優しい光と笑顔に包まれたホリデーシーズン。素敵な記憶を2027年へ。"
      }
    ],

    nyKicker: "06 — 2027年へのカウントダウン",
    nyTitle: "ハッピーニューイヤー 2027",
    nySubtitle: "ZAPの皆さんにとって健康・成長・飛躍に満ちた輝かしい2027年へのカウントダウン。",
    nyDays: "日",
    nyHours: "時間",
    nyMinutes: "分",
    nySeconds: "秒",
    nyArrivedTitle: "2027年へようこそ！✨",
    nyArrivedBody: "ZAPファミリーの皆様、明けましておめでとうございます！",
    nyWishHeading: "2027年に向けた願い",
    nyWishes: [
      "2027年が新たな挑戦と素晴らしい成果に満ちた一年となりますように。",
      "ZAPメンバーとご家族の皆様が健康で笑顔あふれる毎日を過ごせますように。",
      "一つのチームとして、さらなる夢と志を共に叶えていきましょう。"
    ],
    nyFireworksBtn: "花火を打ち上げる",

    aboutKicker: "07 — ZAPについて",
    aboutCompanyName: "ZAP ZEAL ASPIRATION PARTNER ASIA CO., LTD.",
    aboutSlogan: "One Team. One Dream. One ZAP.",
    aboutIntro:
      "ZAP ZEAL ASPIRATION PARTNER ASIA CO., LTD.は、情熱（Zeal）・大志（Aspiration）・信頼のパートナーシップ（Partner）を大切に、仲間と支え合いながら価値ある仕事を届けるチームです。",
    aboutAppreciation:
      "2026年を支えてくださったすべての社員・リーダー・パートナーの皆様に心より感謝申し上げます。2027年も一つのZAPとして共に前進しましょう。",
    aboutPillars: [
      {
        letter: "Z",
        title: "Zeal（情熱）",
        desc: "すべての仕事に誠実な情熱と前向きなエネルギーを注ぎます。"
      },
      {
        letter: "A",
        title: "Aspiration（大志）",
        desc: "大きな夢を描き、学び続け、毎日さらなる高みを目指します。"
      },
      {
        letter: "P",
        title: "Partner（信頼の絆）",
        desc: "互いを尊重し支え合う、一つのZAPファミリーとして歩みます。"
      }
    ],

    footerMerry: "メリークリスマス 2026",
    footerNewYear: "ハッピーニューイヤー 2027",
    footerBody: "2027年がZAPの皆さんに喜びと平和、そして成功をもたらしますように。",
    footerLove: "ZAPチームが愛を込めて制作しました"
  },

  zh: {
    navWelcome: "欢迎首页",
    navTree: "圣诞树",
    navSurprise: "特别惊喜",
    navWishes: "圣诞祝福",
    navWall: "祝福墙",
    navGallery: "回忆相册",
    navNewYear: "2027 新年",
    navAbout: "关于 ZAP",

    welcomeBadge: "ZAP 2026 年度圣诞庆典",
    welcomeTitle: "圣诞快乐 2026！",
    welcomeSubtitle: "作为 ZAP 大家庭，共同欢庆温馨时刻。",
    welcomeIntro:
      "岁末将至，我们怀着感恩与喜悦齐聚一堂，共同庆祝 ZAP 在这一年里的每一次突破、每一份情谊与共同梦想。",
    startCelebration: "开启圣诞庆典",
    welcomeNote: "柬埔寨暹粒 · 2026 欢乐佳节",
    welcomeCardCaption: "ZAP 2026 圣诞官方主题画作",

    treeKicker: "02 — 点亮团队之光",
    treeTitle: "璀璨金色 ZAP 圣诞树",
    treeSubtitle:
      "顶端金星闪耀，树身中央亮起金色「ZAP」光辉——象征着我们的团结、温暖与光明未来。",
    treeModeTwinkle: "星光闪烁",
    treeModeWarm: "典雅暖金",
    treeModeFestive: "欢庆流光",
    treeBadge: "荣耀闪耀 · 2026",

    surpriseKicker: "02 — 献给老板的特别惊喜",
    surpriseSectionTitle: "送给老板的专属圣诞礼盒",
    surpriseSectionHint: "由 ZAP 全体员工满怀感激精心准备的节日惊喜。",
    openSurpriseBtn: "打开您的惊喜",
    closeSurpriseBtn: "重新包好礼盒",
    bossThankYouTitle: "感谢您一路引领 ZAP 大家庭",
    bossThankYouBody:
      "衷心感谢您这一年来的卓越远见、稳健领导以及对每一位团队成员的真诚关怀。您的信任让我们充满信心，一起成长、创新并收获成功。",
    bossFunnyHeading: "亲爱的老板…",
    bossFunnyBody:
      "我们一直在等圣诞礼物……我们找了圣诞树下、办公桌上，甚至还查了银行账户！😂 结果什么礼物也没出现。但随后我们明白了：能够作为一个团队并肩工作，本身就是最棒的礼物。感谢您的领导、支持与信任。",
    bossSignature: "满怀爱与感激，您的 ZAP 团队 ❤️",
    bossVipTag: "VIP 专属礼盒 · 致敬老板",
    bossOpeningText: "正在为您开启专属惊喜…",
    bossSealTop: "BEST BOSS",
    bossSealYear: "ZAP 2026",
    bossMiniGiftsHeading: "轻点以下三枚金色礼封，开启团队送上的三份特别祝福",
    bossMiniGifts: [
      {
        badge: "礼盒 01",
        title: "感恩与敬意",
        body: "感谢您在 2026 年给予我们的每一次悉心指导、信任鼓励与成长机会。"
      },
      {
        badge: "礼盒 02",
        title: "团结与承诺",
        body: "我们承诺在 2027 年继续作为 One ZAP 并肩同行，勇敢追梦、共创佳绩。"
      },
      {
        badge: "礼盒 03",
        title: "健康与喜乐",
        body: "衷心祝愿您与家人圣诞快乐、身体健康、平安顺遂，拥有最温暖难忘的节日时光。"
      }
    ],
    bossCelebrateBtn: "再次绽放礼花！",
    bossTapToReveal: "点击开启",

    wishesKicker: "03 — 圣诞祝福",
    wishesTitle: "三语圣诞贺词",
    wishesSubtitle: "以英文、日文和简体中文呈现的节日祝福卡片，以及来自 ZAP 同事的实时祝福轮播。",
    switchToLang: "切换为",
    activeLangBadge: "当前语言",
    wishFeedKicker: "团队实时圣诞祝福",
    wishTitlePrefix: "来自",
    wishSignPrefix: "送上温暖祝福，",
    autoPlaying: "自动播放中",
    pausedLabel: "已暂停",
    nextUp: "下一条",
    addYourWish: "写下您的祝福",

    wallKicker: "04 — 祝福墙",
    wallTitle: "我们的圣诞祝福墙",
    wallText: "写下一份温暖的圣诞祝福——您的文字将实时填充到圣诞贺卡中，并张贴到 ZAP 祝福墙。",
    nameLabel: "您的姓名",
    departmentLabel: "部门（选填）",
    messageLabel: "您的圣诞祝福",
    placeholderName: "请输入您的姓名",
    placeholderDepartment: "例如：技术部、设计部、运营部",
    placeholderMessage: "写下一段温暖的圣诞祝福…",
    submitWish: "发布祝福",
    postedToast: "您的圣诞祝福已成功添加到祝福墙！🎄",
    previewLabel: "圣诞贺卡实时预览",
    previewHint: "输入姓名和祝福语，贺卡文字将在这里实时自动填充。",
    viewPostcard: "查看贺卡",
    emptyWall: "暂时还没有祝福，快来成为第一个分享的人吧！",
    countLabel: "条圣诞祝福",
    nameRequired: "请输入您的姓名和祝福内容。",
    limitMsg: "祝福内容请控制在 300 字以内。",
    localNote: "演示模式：祝福仅保存在当前浏览器中。",

    galleryKicker: "05 — 回忆相册",
    galleryTitle: "珍贵的 ZAP 记忆",
    gallerySubtitle: "回望 2026 年的灿烂笑容、默契协作与温馨节日瞬间。点击任意照片即可查看大图。",
    galleryViewPhoto: "查看大图",
    galleryClose: "关闭预览",
    galleryPhotos: [
      {
        title: "ZAP 大家庭合影",
        tag: "团队风采",
        caption: "在 ZAP 办公室齐聚欢笑——为我们 2026 年共同取得的每一份成绩感到骄傲。"
      },
      {
        title: "ZAP 2026 金色圣诞树",
        tag: "节日视觉",
        caption: "闪耀金色 ZAP 字样的 2026 圣诞主题画作，点亮温暖佳节。"
      },
      {
        title: "温馨圣诞记忆",
        tag: "佳节瞬间",
        caption: "温暖灯光、真挚笑声与难忘回忆，伴随我们共同迈向新的一年。"
      }
    ],

    nyKicker: "06 — 2027 新年倒计时",
    nyTitle: "2027 新年快乐",
    nySubtitle: "共同倒数迎接充满健康、成长与辉煌成就的全新 2027 年。",
    nyDays: "天",
    nyHours: "时",
    nyMinutes: "分",
    nySeconds: "秒",
    nyArrivedTitle: "你好，2027！✨",
    nyArrivedBody: "祝愿 ZAP 大家庭新年快乐、万事顺遂！",
    nyWishHeading: "公司 2027 新年寄语",
    nyWishes: [
      "愿 2027 年带来更多突破、精彩项目与值得骄傲的成就。",
      "愿每一位 ZAP 成员身心安康、阖家幸福、笑口常开。",
      "让我们继续团结一心，把宏伟愿景化为美好现实。"
    ],
    nyFireworksBtn: "绽放新年烟花",

    aboutKicker: "07 — 关于 ZAP",
    aboutCompanyName: "ZAP ZEAL ASPIRATION PARTNER ASIA CO., LTD.",
    aboutSlogan: "One Team. One Dream. One ZAP.",
    aboutIntro:
      "在 ZAP ZEAL ASPIRATION PARTNER ASIA CO., LTD.，我们深信卓越源于充满热忱、彼此成就的团队。秉持热忱（Zeal）、怀抱愿景（Aspiration）、携手共赢（Partner），我们持续为客户与社会创造长远价值。",
    aboutAppreciation:
      "衷心感谢每一位员工、领导与伙伴在 2026 年的辛勤付出与创意贡献。让我们携手迈入更加精彩的 2027 年！",
    aboutPillars: [
      {
        letter: "Z",
        title: "Zeal（热忱）",
        desc: "以真挚热情、匠心精神与积极能量投入每一项事业。"
      },
      {
        letter: "A",
        title: "Aspiration（愿景）",
        desc: "勇于追梦、持续精进，每天都向更高的卓越标准迈进。"
      },
      {
        letter: "P",
        title: "Partner（伙伴）",
        desc: "彼此信任、尊重与扶持，共同组成团结温暖的 ZAP 大家庭。"
      }
    ],

    footerMerry: "2026 圣诞快乐",
    footerNewYear: "2027 新年快乐",
    footerBody: "祝愿 ZAP 大家庭在 2027 年充满喜悦、平安与成功。",
    footerLove: "ZAP 团队用爱制作"
  }
} as const;

export const TRILINGUAL_WISH_CARDS: {
  code: Language;
  languageName: string;
  greetingTitle: string;
  message: string;
  closing: string;
}[] = [
  {
    code: "en",
    languageName: "English",
    greetingTitle: "Merry Christmas 2026!",
    message:
      "Wishing every member of our ZAP family a season filled with peace, laughter, and warmth. Thank you for making 2026 extraordinary through your dedication and teamwork.",
    closing: "One Team. One Dream. One ZAP."
  },
  {
    code: "ja",
    languageName: "日本語",
    greetingTitle: "メリークリスマス 2026！",
    message:
      "ZAPファミリーの皆様へ、笑顔と温もりに満ちた素敵なクリスマスをお祈り申し上げます。2026年の素晴らしいチームワークと努力に心から感謝いたします。",
    closing: "一つのチーム。一つの夢。一つのZAP。"
  },
  {
    code: "zh",
    languageName: "简体中文",
    greetingTitle: "圣诞快乐 2026！",
    message:
      "祝愿 ZAP 大家庭的每一位成员圣诞快乐、平安喜乐、温暖相伴。感谢大家在 2026 年的倾心付出与默契协作，让这一年格外闪耀。",
    closing: "一个团队，一个梦想，一个 ZAP。"
  }
];

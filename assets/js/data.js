/* =========================================================
   BOBI STUDIO 網站資料
   ---------------------------------------------------------
   之後新增作品，只要改這個檔案就好：
   - 影片只要貼 YouTube 連結，標題和縮圖會自動抓。
   - 想自訂標題，就加上 title: "你的標題"。
   - 想加類型標籤，就加上 type: "訪談"（影音作品頁會自動出現篩選按鈕）。
   ========================================================= */

const SITE = {
  name: "BOBI STUDIO",
  tagline: "影音製作｜品牌經營",
  email: "bobibear1269@gmail.com",

  // 首頁最上面的代表作
  reel: {
    url: "https://youtu.be/4HPt08E-BpI",
    title: "阿兜仔出任務 EP2｜跟著斯坦爬上桃機第三航廈屋頂",
    channel: "upmedia",
    // 右側資訊欄：items 是條列，rows 是「標題：內容」，stats 是大數字
    info: [
      { title: "製作內容", items: ["後製：字卡特效、色彩調整"] },
      { title: "影片資訊", rows: [["製作日期", "2025 年 06 月 13 日"], ["合作方", "世代傳媒"]] },
      { title: "數據成果", stats: [["觀看次數", "6.1 萬", "次"], ["頻道訂閱", "3.9 萬", "人"]], note: "觀看次數約為頻道訂閱數的 1.6 倍" },
    ],
  },

  // 首頁「精選作品」：貼 YouTube 連結，建議 6～9 支
  featured: [
    "https://youtu.be/ujQ5r3k5bbo",
    "https://youtu.be/yE_KjjnoYt8",
    "https://youtu.be/c4wGKh3pV_A",
    "https://youtu.be/ozCBmJSqsoY",
    "https://youtu.be/MEFhI-7j4SM",
    "https://youtu.be/qh6vVx5r21w",
  ],

  // 首頁「短影音精選」：貼短影音連結（要先出現在下方 SHORT_GROUPS 裡）
  featuredShorts: [
    "https://www.instagram.com/reel/DWlwiffTjya/",
    "https://youtube.com/shorts/3oRB_kAN58k",
    "https://www.instagram.com/reel/DfHcBFUktIm/",
    "https://youtube.com/shorts/nZezhUZRqAs",
  ],
};

// 合作頻道／單位：影音作品頁的卡片、各頻道專屬頁都從這裡產生
// 單一頻道寫 url；一個單位底下有多個頻道就寫 links（見世代傳媒）
// 排列順序＝網站上的顯示順序（目前依合作時間由新到舊）
const CHANNELS = [
  {
    id: "upmedia",
    name: "世代傳媒",
    avatar: "https://yt3.googleusercontent.com/yZwton7TcO02fs8quM0VomXCLYvC47zXiRTXoN0hEuNFQJQtNg1lS-8RnexTDEAFPFOupK6cfQ=s240-c-k-c0x00ffffff-no-rj",
    desc: "旗下頻道：上報360、上報遊戲",
    // 合作資訊：會顯示在影音作品頁與頻道頁（不需要的欄位可以刪掉）
    info: {
      content: ["電競", "時事", "商案"],
      period: "2024.05 – 2026.05",
    },
    // 一個分類底下有多個頻道時，用 links 列出（頻道頁會出現多個連結按鈕）
    links: [
      { name: "上報360", url: "https://www.youtube.com/channel/UCb6qOvESe_0MpH4W0VnvoLQ" },
      { name: "上報遊戲", url: "https://www.youtube.com/@themajorsix/featured" },
    ],
    sortByDate: true, // 頻道頁各分段依上傳日期排序（新到舊）
    // 頻道頁的分段：影片的 group 對應這裡的 name（沒有分段的頻道不用寫）
    groups: [
      { name: "電競", desc: "《六都電競News》、《六都特派員》與 Free Fire 台灣代表隊 FFRS 系列" },
      { name: "時事訪談", desc: "《人生逍姚遊》、《大健康世代》政治、城市、健康議題訪談節目" },
      { name: "商案企劃", desc: "政府機關廣編企劃、品牌合作與活動紀錄" },
      { name: "參與製作", desc: "參與部分製作的作品" },
    ],
    // from：影片實際上傳的頻道，會顯示在卡片上
    // 前三支會出現在影音作品頁的世代傳媒區塊
    videos: [
      { url: "https://youtu.be/4HPt08E-BpI", title: "阿兜仔出任務 EP2｜跟著斯坦爬上桃機第三航廈屋頂", from: "上報360", date: "2025-06-13", group: "商案企劃" },
      { url: "https://youtu.be/yE_KjjnoYt8", from: "上報遊戲", date: "2024-07-01", group: "電競" },
      { url: "https://youtu.be/ozCBmJSqsoY", from: "上報360", date: "2025-01-22", group: "時事訪談" },
      { url: "https://youtu.be/c4wGKh3pV_A", from: "柏比熊", date: "2025-09-04", group: "商案企劃" },
      { url: "https://youtu.be/MEFhI-7j4SM", from: "Garena Free Fire TW", date: "2025-07-18", group: "電競" },
      { url: "https://youtu.be/qh6vVx5r21w", from: "上報 UP MEDIA", date: "2024-11-19", group: "商案企劃" },

      // 電競
      { url: "https://youtu.be/2psfSBRBZ9M", from: "上報遊戲", date: "2024-09-20", group: "電競" },
      { url: "https://youtu.be/1WT9cA6Po-c", from: "上報遊戲", date: "2024-09-19", group: "電競" },
      { url: "https://youtu.be/L3mtGI3SGbA", from: "Garena Free Fire TW", date: "2025-07-15", group: "電競" },
      { url: "https://youtu.be/Thd_YKbj40E", from: "Garena Free Fire TW", date: "2025-07-17", group: "電競" },
      { url: "https://youtu.be/USZT8n4feqM", from: "Garena Free Fire TW", date: "2025-07-20", group: "電競" },

      // 時事訪談
      { url: "https://youtu.be/NVjFefwH-0w", from: "上報360", date: "2025-04-09", group: "時事訪談" },
      { url: "https://youtu.be/4scnwvGbuH4", from: "上報360", date: "2024-12-09", group: "時事訪談" },
      { url: "https://youtu.be/xMFNmVFtU00", from: "上報360", date: "2024-10-09", group: "時事訪談" },
      { url: "https://youtu.be/3tuFepE9f_0", from: "上報360", date: "2024-08-28", group: "時事訪談" },
      { url: "https://youtu.be/QItGZOwTSW8", from: "上報360", date: "2024-08-09", group: "時事訪談" },
      { url: "https://youtu.be/clmUn25pe0g", from: "上報360", date: "2024-07-03", group: "時事訪談" },
      { url: "https://youtu.be/Rxh_uU7UeQY", from: "上報360", date: "2025-04-10", group: "時事訪談" },

      // 商案企劃
      { url: "https://youtu.be/EhznTIFtK3U", from: "上報 UP MEDIA", date: "2024-11-26", group: "商案企劃" },
      { url: "https://youtu.be/PND-87vchIA", from: "青年有事YOUTHings", date: "2025-11-06", group: "商案企劃" },

      // 新增（2026.12）
      { url: "https://youtu.be/gZPx7wae81A", from: "上報 UP MEDIA", date: "2025-12-15", group: "時事訪談" },
      { url: "https://youtu.be/qQu-OkaQgoQ", from: "上報 UP MEDIA", date: "2025-11-13", group: "時事訪談" },
      { url: "https://youtu.be/zSqdG--oZrY", from: "ROG Taiwan", date: "2025-12-25", group: "商案企劃" },

      { url: "https://youtu.be/1GR6xXUG1jQ", from: "上報 UP MEDIA", date: "2026-03-05", group: "時事訪談" },

      // 參與製作
      { url: "https://youtu.be/rvlJhfQp59E", from: "上報 UP MEDIA", date: "2026-03-27", group: "參與製作" },
      { url: "https://youtu.be/3CCGwGKOTOE", from: "上報 UP MEDIA", date: "2025-12-29", group: "參與製作" },
      { url: "https://youtu.be/3zjNPOLAQVM", from: "上報 UP MEDIA", date: "2025-02-18", group: "參與製作" },
      { url: "https://youtu.be/ai43vB831EE", from: "青年有事YOUTHings", date: "2024-10-23", group: "參與製作" },
      { url: "https://youtu.be/6XQnQIp8J9s", from: "上報遊戲", date: "2025-08-16", group: "參與製作" },
      { url: "https://youtu.be/y20KOgny0oA", from: "上報遊戲", date: "2024-09-19", group: "參與製作" },
      { url: "https://youtu.be/6WJasB3QW9Q", from: "上報遊戲", date: "2024-09-18", group: "參與製作" },
      { url: "https://youtu.be/3qm4_DWpSGI", from: "上報遊戲", date: "2024-09-07", group: "參與製作" },
      { url: "https://youtu.be/J0IUM5UCAlg", from: "上報遊戲", date: "2024-08-30", group: "參與製作" },
      { url: "https://youtu.be/sHMoWGflxFk", from: "上報遊戲", date: "2024-08-12", group: "參與製作" },
    ],
  },
  {
    id: "snowei",
    name: "雪薇英文",
    url: "https://www.youtube.com/@snoweienglish",
    avatar: "https://yt3.googleusercontent.com/5qd8czpq7mE4oaOhJhtLDq1GuhXj9D4kG5UduQffUqd-IzRqSjcpAc7N97eA6Bco7T4djOMnrQ=s240-c-k-c0x00ffffff-no-rj",
    desc: "",
    info: {
      subs: "25.1 萬",
      content: ["課程宣傳片", "案例分享"],
      period: "2023.10 – 2026.01",
    },
    groups: [
      { name: "課程宣傳片", desc: "多益聽力、多益閱讀、公職英文與單字課程介紹" },
      { name: "學員案例分享", desc: "多益、公職考試學員的真實上榜與進步故事" },
    ],
    // 前三支會出現在影音作品頁的區塊
    videos: [
      { url: "https://youtu.be/dAUdyEmGm0Q", group: "課程宣傳片" },
      { url: "https://youtu.be/_t70f9gRoBY", group: "學員案例分享" },
      { url: "https://youtu.be/w70I8CID4oQ", group: "課程宣傳片" },

      // 課程宣傳片
      { url: "https://youtu.be/npyfwOcFB4A", group: "課程宣傳片" },
      { url: "https://youtu.be/CGLJ4ck3inA", group: "課程宣傳片" },

      // 學員案例分享
      { url: "https://youtu.be/fn_E9sOsjcE", group: "學員案例分享" },
      { url: "https://youtu.be/ShIZ2Nh7a0s", group: "學員案例分享" },
      { url: "https://youtu.be/BJKELj39Zw4", group: "學員案例分享" },
      { url: "https://youtu.be/zTy1EmuKi8c", group: "學員案例分享" },
      { url: "https://youtu.be/rYhOXT40M0U", group: "學員案例分享" },
      { url: "https://youtu.be/_jfCaut1y9o", group: "學員案例分享" },
      { url: "https://youtu.be/xqK3hqPSgEw", group: "學員案例分享" },
    ],
  },
  {
    id: "chienchien",
    name: "茜茜與人夫謙 Chien&Chien",
    url: "https://www.youtube.com/@ChienChien99",
    avatar: "https://yt3.googleusercontent.com/B5Nxq_FBRKIjc5x4P6BnLDnxFYuftI38hBeOGzLnLn-0-U1mHFZZ5B2Rx-DXOKBiFbe7PIpbIQ=s240-c-k-c0x00ffffff-no-rj",
    desc: "",
    info: {
      subs: "9.24 萬",
      content: ["育兒生活", "好物分享", "裝潢設計"],
      period: "2023.05 – 2024.03",
    },
    // roles：這一類作品的負責項目，會列在頻道頁的分段標題下
    groups: [
      {
        name: "剪輯為主",
        roles: ["影片拍攝", "燈光架設", "影片後期製作：剪輯、調色、字卡特效", "影片封面製作：標題設計、封面設計"],
      },
      {
        name: "企劃為主",
        roles: ["腳本發想與撰寫", "影音拍攝與燈光架設", "影片封面製作：標題設計、封面設計"],
      },
    ],
    // 前三支會出現在影音作品頁的區塊
    videos: [
      { url: "https://youtu.be/jJ1k6GTq3Bw", group: "剪輯為主" },
      { url: "https://youtu.be/cdsTbis6thg", group: "企劃為主" },
      { url: "https://youtu.be/Q68GwlnVGf8", group: "剪輯為主" },

      // 剪輯為主
      { url: "https://youtu.be/B4ePP__J-HI", group: "剪輯為主" },
      { url: "https://youtu.be/HdIm5VBJlec", group: "剪輯為主" },
      { url: "https://youtu.be/wdzZUpBhN7c", group: "剪輯為主" },
      { url: "https://youtu.be/DDeEP6FgKIU", group: "剪輯為主" },
      { url: "https://youtu.be/6xzFJovvkEA", group: "剪輯為主" },

      // 企劃為主
      { url: "https://youtu.be/HzuEtKcTLdQ", group: "企劃為主" },
      { url: "https://youtu.be/ynRUkyoCJC0", group: "企劃為主" },
      { url: "https://youtu.be/am-5oag-Qp0", group: "企劃為主" },
      { url: "https://youtu.be/JAci2t5ttH8", group: "企劃為主" },
      { url: "https://youtu.be/ptrBATvRzs4", group: "企劃為主" },
      { url: "https://youtu.be/09fhZny0E1A", group: "企劃為主" },
      { url: "https://youtu.be/zKfZZM4Vank", group: "企劃為主" },
      { url: "https://youtu.be/6jQ8o2WoC3o", group: "企劃為主" },
      { url: "https://youtu.be/8kRjHMMtsug", group: "企劃為主" },
      { url: "https://youtu.be/DPnhgT6OVDg", group: "企劃為主" },

    ],
  },
  {
    id: "mefa",
    name: "MEFA 蒙特梭利教育發展學會",
    url: "https://www.youtube.com/@mefa",
    avatar: "https://yt3.googleusercontent.com/CGNCxRDToIkUQcJU4sA5_rc-W2VA0tBV7s8x3F0b5tHd4glId1UsCDwZFKPblQSNZaiw_oLNxw=s240-c-k-c0x00ffffff-no-rj",
    desc: "",
    info: {
      subs: "2,690",
      content: ["育兒教育", "線上課程製作"],
      period: "2021.02 – 2023.05",
    },
    groups: [
      { name: "品牌／產品推廣", desc: "品牌形象片、《MEFA X 小黑啤》文化寶盒、名師聯名合作、《哈囉！時間的魔法師》嘖嘖集資" },
      { name: "知識性節目", desc: "《迷思思密達》蒙特梭利教育迷思破解系列" },
      { name: "特別企劃", desc: "《Hello Kiddo MEFA 到你家》家庭拜訪、MEFA 街訪、《有種來尬聊》" },
      { name: "課程推廣", desc: "《MEFA試試看》、《蒙特梭利美語大解密》課程介紹與教具示範" },
    ],
    // 前三支會出現在影音作品頁的區塊
    videos: [
      { url: "https://youtu.be/WGO6SQtx3Xc", group: "品牌／產品推廣" },
      { url: "https://youtu.be/38ZnYQnaxf0", group: "品牌／產品推廣" },
      { url: "https://youtu.be/SgrkSmxbV0w", group: "課程推廣" },

      // 品牌／產品推廣
      { url: "https://youtu.be/XIohH0pwYkw", group: "品牌／產品推廣" },
      { url: "https://youtu.be/JL4r_GHGVcA", group: "品牌／產品推廣" },
      { url: "https://youtu.be/yecixM-_WZw", group: "品牌／產品推廣" },
      { url: "https://youtu.be/4XfU4OCSjqk", group: "品牌／產品推廣" },
      { url: "https://youtu.be/fU1wDLpTwf4", group: "品牌／產品推廣" },
      { url: "https://youtu.be/a1eDT2USJzU", group: "品牌／產品推廣" },
      { url: "https://youtu.be/7qjEPAYci1c", group: "品牌／產品推廣" },
      { url: "https://youtu.be/ToRmnX8GfLU", group: "品牌／產品推廣" },
      { url: "https://youtu.be/0Elfn8Lq0_g", group: "品牌／產品推廣" },
      { url: "https://youtu.be/YhVL_J9Bx8U", group: "品牌／產品推廣" },

      // 知識性節目
      { url: "https://youtu.be/nftmHGYPkgY", group: "知識性節目" },
      { url: "https://youtu.be/hC31zMbkfxQ", group: "知識性節目" },
      { url: "https://youtu.be/wymOIboOnkM", group: "知識性節目" },
      { url: "https://youtu.be/G02O5RguOPI", group: "知識性節目" },
      { url: "https://youtu.be/1zZsWkwjH2M", group: "知識性節目" },
      { url: "https://youtu.be/h-LwmlB48no", group: "知識性節目" },
      { url: "https://youtu.be/edMpW32Tz1o", group: "知識性節目" },
      { url: "https://youtu.be/ch1eIhXwTUk", group: "知識性節目" },
      { url: "https://youtu.be/2kgUs3eTx4s", group: "知識性節目" },
      { url: "https://youtu.be/WBWTl2fTZqc", group: "知識性節目" },
      { url: "https://youtu.be/0lp_sKeNLcI", group: "知識性節目" },
      { url: "https://youtu.be/iuv8yPAWXt0", group: "知識性節目" },

      // 特別企劃
      { url: "https://youtu.be/934HqXWimO4", group: "特別企劃" },
      { url: "https://youtu.be/xMAXwkqqsdM", group: "特別企劃" },
      { url: "https://youtu.be/-_-BnSz_8KI", group: "特別企劃" },
      { url: "https://youtu.be/EwnL0hLkZCY", group: "特別企劃" },
      { url: "https://youtu.be/vY3G_XZTtZQ", group: "特別企劃" },
      { url: "https://youtu.be/fOg068IJtxg", group: "特別企劃" },
      { url: "https://youtu.be/_o__5pym1vo", group: "特別企劃" },

      // 課程推廣
      { url: "https://youtu.be/aVQuSoLvFOc", group: "課程推廣" },
      { url: "https://youtu.be/wbGQRWRPBBA", group: "課程推廣" },
      { url: "https://youtu.be/fuFCBjVr4Go", group: "課程推廣" },
      { url: "https://youtu.be/CQrbwhM_69U", group: "課程推廣" },
      { url: "https://youtu.be/8Zhv2JpOzi8", group: "課程推廣" },
      { url: "https://youtu.be/HUW1DA0cyrU", group: "課程推廣" },
      { url: "https://youtu.be/ER_UKm--3xk", group: "課程推廣" },
      { url: "https://youtu.be/rfUskm9TiRs", group: "課程推廣" },
      { url: "https://youtu.be/Qw1juZ4mwMk", group: "課程推廣" },
      { url: "https://youtu.be/WRFrViW8cqc", group: "課程推廣" },
      { url: "https://youtu.be/56X3Hu9iMSM", group: "課程推廣" },
      { url: "https://youtu.be/0EyB85jpAiY", group: "課程推廣" },
      { url: "https://youtu.be/UgTYYn6P-VI", group: "課程推廣" },
    ],
  },
  {
    id: "others",
    name: "其他合作作品",
    avatar: "",
    desc: "包含 #冰蹦拉 icebonla、19again、資訊種子與個人創作",
    // 每個頻道可以各自附上 info，會顯示在這個分類的頁面上
    links: [
      {
        name: "#冰蹦拉 icebonla",
        url: "https://www.youtube.com/@icebonla",
        avatar: "https://yt3.googleusercontent.com/ytc/AIdro_lLza63TCKfnK5kf9-xElDbd83W-YhveC-h6iIFXbrtTcA=s240-c-k-c0x00ffffff-no-rj",
        info: {
          subs: "19.3 萬",
          content: ["旅遊紀錄", "好物分享", "生活理財", "房間裝潢"],
          period: "2020.06 – 2021.02",
        },
      },
      {
        name: "19again",
        url: "https://www.youtube.com/@19again",
        avatar: "https://yt3.googleusercontent.com/UBvNn4Lwua_6uFRa4fX3vSDodcK0vIyL9OOk7bXYgSJ6K5pMvohIcaksh-d_mJ1XPwm4WdO5lQ=s240-c-k-c0x00ffffff-no-rj",
      },
    ],
    // 頻道頁的分段
    groups: [
      { name: "旅遊生活", desc: "飯店開箱、手作體驗、淨海活動與生活紀錄" },
      { name: "房屋裝潢", desc: "驗屋、客變、廚具與石材挑選、裝潢預算，以及張金鶚老師的買房觀念" },
      { name: "產品分享", desc: "家電開箱、好市多回購清單、潛水裝備收納等好物分享" },
      { name: "理財", desc: "信用卡帳單與消費習慣檢討" },
      { name: "19again", desc: "品牌合作影片：HR 經理與營運長的團隊人事對談" },
      { name: "資訊種子", desc: "資訊種子培訓計畫的招生影片、海外參訪回顧與校友會活動紀錄" },
      { name: "個人創作", desc: "訪問紀錄片與個人企劃影片" },
    ],
    // 前三支會出現在影音作品頁的區塊
    videos: [
      { url: "https://youtu.be/o4a-KDRd7HQ", from: "#冰蹦拉 icebonla", group: "房屋裝潢" },
      { url: "https://youtu.be/CUctq9rjE6M", from: "#冰蹦拉 icebonla", group: "產品分享" },
      { url: "https://youtu.be/HFwZx1FSvbw", from: "#冰蹦拉 icebonla", group: "旅遊生活" },

      // 旅遊生活
      { url: "https://youtu.be/bv0yeT-o27o", from: "#冰蹦拉 icebonla", group: "旅遊生活" },
      { url: "https://youtu.be/aGzkwwlOURw", from: "#冰蹦拉 icebonla", group: "旅遊生活" },
      { url: "https://youtu.be/3J1Pc1GYKwM", from: "#冰蹦拉 icebonla", group: "旅遊生活" },
      { url: "https://youtu.be/tiQF5oFBQYE", from: "#冰蹦拉 icebonla", group: "旅遊生活" },
      { url: "https://youtu.be/SKlSS7hlhx4", from: "#冰蹦拉 icebonla", group: "旅遊生活" },
      { url: "https://youtu.be/CdfnMFpqhr0", from: "#冰蹦拉 icebonla", group: "旅遊生活" },

      // 房屋裝潢
      { url: "https://youtu.be/zLjLcQS8WSA", from: "#冰蹦拉 icebonla", group: "房屋裝潢" },
      { url: "https://youtu.be/qHhUvLlJeP4", from: "#冰蹦拉 icebonla", group: "房屋裝潢" },
      { url: "https://youtu.be/-aflDFqIbBc", from: "#冰蹦拉 icebonla", group: "房屋裝潢" },
      { url: "https://youtu.be/1gHDMtzRlvA", from: "#冰蹦拉 icebonla", group: "房屋裝潢" },
      { url: "https://youtu.be/NU_iWLJSz_M", from: "#冰蹦拉 icebonla", group: "房屋裝潢" },
      { url: "https://youtu.be/OcFzVWp1cJA", from: "#冰蹦拉 icebonla", group: "房屋裝潢" },
      { url: "https://youtu.be/PGL-td5H83c", from: "#冰蹦拉 icebonla", group: "房屋裝潢" },
      { url: "https://youtu.be/kSfRX1IlY8o", from: "#冰蹦拉 icebonla", group: "房屋裝潢" },
      { url: "https://youtu.be/4AuhyU99WAE", from: "#冰蹦拉 icebonla", group: "房屋裝潢" },
      { url: "https://youtu.be/noGYmjaOQ9c", from: "#冰蹦拉 icebonla", group: "房屋裝潢" },
      { url: "https://youtu.be/_S79LxjwQVU", from: "#冰蹦拉 icebonla", group: "房屋裝潢" },

      // 產品分享
      { url: "https://youtu.be/jt2EwzgzI8Y", from: "#冰蹦拉 icebonla", group: "產品分享" },
      { url: "https://youtu.be/2hGzMH_GqY4", from: "#冰蹦拉 icebonla", group: "產品分享" },
      { url: "https://youtu.be/tjkSAQ9gfpw", from: "#冰蹦拉 icebonla", group: "產品分享" },
      { url: "https://youtu.be/gUJSrCGWHvg", from: "#冰蹦拉 icebonla", group: "產品分享" },

      // 理財
      { url: "https://youtu.be/SouLEwrALEk", from: "#冰蹦拉 icebonla", group: "理財" },

      // 19again
      { url: "https://youtu.be/ujQ5r3k5bbo", from: "19again", group: "19again" },

      // 資訊種子
      { url: "https://youtu.be/Y2AL_mUfqqw", from: "資訊種子14th", group: "資訊種子" },
      { url: "https://youtu.be/XcePqC0ChDw", from: "個人頻道", group: "資訊種子" },
      { url: "https://youtu.be/p86as4fQjwA", from: "資訊種子學苑校友會", group: "資訊種子" },
      { url: "https://youtu.be/35vZ5Ow2iGQ", from: "資訊種子學苑校友會", group: "資訊種子" },
      { url: "https://youtu.be/Wj7JegnPEoU", from: "資訊種子學苑校友會", group: "資訊種子" },
      { url: "https://youtu.be/sIWlmBjb1E8", from: "資訊種子學苑校友會", group: "資訊種子" },
      { url: "https://youtu.be/nPMxrfAMLhY", from: "資訊種子學苑校友會", group: "資訊種子" },

      // 個人創作
      { url: "https://youtu.be/wl4NTg7hj58", from: "個人頻道", group: "個人創作" },
      { url: "https://youtu.be/AlHfncDU0O8", from: "個人頻道", group: "個人創作" },
    ],
  },
];

// 短影音：依合作單位分組
// - YouTube Shorts：貼連結即可，標題與縮圖自動抓
// - IG Reels：貼連結即可（網址裡的 ?utm_source… 可以留著，不影響）
// - 想在影片下方加說明：寫成 { url: "連結", title: "說明" }
const SHORT_GROUPS = [
  {
    name: "隔壁早餐",
    url: "",      // 帳號連結（可留空）
    desc: "",
    // info: { content: ["…"], period: "…" },
    items: [
      "https://www.instagram.com/reel/DWlwiffTjya/",
      "https://www.instagram.com/reel/DfHcBFUktIm/",
      "https://www.instagram.com/reel/DdYzydcETMl/",
      "https://www.instagram.com/reel/DcqhH5MgQDF/",
      "https://www.instagram.com/reel/DcivVFaiaNJ/",
      "https://www.instagram.com/reel/DcDjW9Cpne9/",
      "https://www.instagram.com/reel/DbsqgDDltv6/",
      "https://www.instagram.com/reel/DaIS-qfzwfn/",
      "https://www.instagram.com/reel/DZKkW-FJEqC/",
      "https://www.instagram.com/reel/DYpAerhT0yE/",
      "https://www.instagram.com/reel/DXMRiFbzdrL/",
      "https://www.instagram.com/reel/DW6W81lTz1L/",
      "https://www.instagram.com/reel/DWOsV6-D0eY/",
      "https://www.instagram.com/reel/DV8HNtniT7K/",
    ],
  },
  {
    name: "VEGANWELL",
    url: "",
    desc: "",
    items: [
      "https://www.instagram.com/reel/DXeTAh-SdPC/",
      "https://www.instagram.com/reel/DXmE7KVSWaj/",
      "https://www.instagram.com/reel/DXrLEd6Sx5O/",
      "https://www.instagram.com/reel/DYCWLYty0yF/",
      "https://www.instagram.com/reel/DYWFpJwShOo/",
      "https://www.instagram.com/reel/DYmabTOyTiw/",
      "https://www.instagram.com/reel/DZH-LVGS-2B/",
      "https://www.instagram.com/reel/DaIS8tXhyNo/",
      "https://www.instagram.com/reel/Dakk2DChHDu/",
      "https://www.instagram.com/reel/Dbk3H-LykVz/",
      "https://www.instagram.com/reel/DbsraMSye3k/",
      "https://www.instagram.com/reel/Db0iLYeSQiU/",
    ],
  },
  {
    name: "世代傳媒",
    url: "",
    desc: "",
    items: [
      { url: "https://youtube.com/shorts/3oRB_kAN58k", from: "上報遊戲" },
      { url: "https://youtube.com/shorts/ElXy13UAw0g", from: "上報遊戲" },
      { url: "https://youtube.com/shorts/DEg4cPxEGXA", from: "柏比熊" },
      { url: "https://youtube.com/shorts/F9O9fo4cN6s", from: "青年有事YOUTHings" },
      { url: "https://youtube.com/shorts/1w2f6bLvnR0", from: "高雄市政府青年局" },
      { url: "https://youtube.com/shorts/nZezhUZRqAs", from: "高雄市政府青年局" },
      { url: "https://youtube.com/shorts/vQ0HSO1qPdU", from: "ROG Taiwan" },
      // 參與製作（卡片下方會標註 note）
      { url: "https://youtube.com/shorts/25y5ogx6nvo", from: "上報遊戲", note: "參與製作" },
      { url: "https://youtube.com/shorts/gBOWybT8MRA", from: "上報遊戲", note: "參與製作" },
      { url: "https://youtube.com/shorts/gLKMmd911Yc", from: "上報遊戲", note: "參與製作" },
      { url: "https://youtube.com/shorts/aT6UsESPK3c", from: "高雄市政府青年局", note: "參與製作" },
    ],
  },
  {
    name: "茜茜與人夫謙 Chien&Chien",
    url: "https://www.youtube.com/@ChienChien99",
    desc: "",
    items: [
      "https://youtube.com/shorts/maiH1i4BJZc",
      "https://youtube.com/shorts/c25B1JlDAms",
      "https://youtube.com/shorts/IThQPUVRAgs",
      "https://youtube.com/shorts/VYauWMWNrsY",
      "https://youtube.com/shorts/mSxFIvwWIC8",
      "https://youtube.com/shorts/wziXBw4y5iw",
      "https://youtube.com/shorts/UpJyJ9356xo",
      "https://youtube.com/shorts/33rG6DdswFE",
      "https://youtube.com/shorts/i4dnfyMLvjo",
      "https://youtube.com/shorts/gT0J6GAGAMQ",
      "https://youtube.com/shorts/CL1Lbrp4dRY",
      "https://youtube.com/shorts/nUeRJ-5qR-o",
    ],
  },
  {
    name: "MEFA 蒙特梭利教育發展學會",
    url: "https://www.youtube.com/@mefa",
    desc: "",
    items: [
      "https://youtube.com/shorts/1aACsbd_30Y",
      "https://youtube.com/shorts/ZMdBJwPPINo",
      "https://youtube.com/shorts/-1aA_eQrQ84",
      "https://youtube.com/shorts/r76bko0rD38",
    ],
  },
];

// 專屬作品集頁（selected.html）：首頁沒有連結，只有拿到網址的人看得到
// info 每一段可用：items（條列）、text（段落）、stats（數據卡：[名稱, 數字, 單位]）、note（小字補充）
const SPECIAL = {
  title: "精選作品",
  intro: "", // 標題下方的說明文字（留空就不顯示）
  works: [
    {
      url: "https://www.instagram.com/reel/DcDjW9Cpne9/",
      title: "芒果季，舒芙蕾你吃了嗎？",
      tag: "短影音 / 隔壁早餐",
      info: [
        { title: "負責的工作項目", items: ["企劃腳本", "燈光架設", "拍攝", "剪輯後製", "社群發布"] },
        { title: "製作目的及創作想法", text: "宣傳芒果季當紅品項。以慢動作畫面放大食物的質感與畫面感，再搭配口播，讓受眾快速理解產品內容。" },
        { title: "成效", stats: [["觀看次數", "7,464", "次"], ["新增粉絲", "83", "人"], ["收藏", "27", "次"], ["分享", "10", "次"]] },
      ],
    },
    {
      url: "https://www.instagram.com/reel/DWlwiffTjya/",
      title: "POV 收店時遇到這樣的員工",
      tag: "短影音 / 隔壁早餐",
      info: [
        { title: "負責的工作項目", items: ["企劃腳本", "拍攝", "剪輯後製", "社群發布"] },
        { title: "製作目的及創作想法", text: "參考國外短影音的形式，以有趣、反差大的內容吸引非粉絲觀看，讓更多人認識品牌。" },
        { title: "成效", stats: [["觀看次數", "15.5", "萬次"], ["新增粉絲", "85", "人"], ["收藏", "120", "次"], ["分享", "411", "次"]], note: "實際觀看 154,804 次" },
      ],
    },
    {
      url: "https://www.youtube.com/watch?v=qh6vVx5r21w",
      title: "《桃園天際線》｜桃園新創，躍上國際",
      tag: "形象影片 / 上報 UP MEDIA",
      info: [
        { title: "負責的工作項目", items: ["企劃腳本", "現場執導", "剪輯後製"] },
        { title: "製作目的及創作想法", text: "宣傳政府政策與相關設施。透過受訪者的真實經驗分享搭配畫面，讓受眾更容易理解政策內容。" },
        { title: "成效", stats: [["觀看次數", "6.4", "萬次"]], note: "實際觀看 64,397 次" },
      ],
    },
  ],
};

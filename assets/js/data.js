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
  },

  // 首頁「精選作品」：貼 YouTube 連結，建議 6～9 支
  featured: [
    "https://youtu.be/yE_KjjnoYt8",
    "https://youtu.be/c4wGKh3pV_A",
    "https://youtu.be/ozCBmJSqsoY",
    "https://youtu.be/MEFhI-7j4SM",
    "https://youtu.be/qh6vVx5r21w",
    "https://youtu.be/4HPt08E-BpI",
  ],
};

// 合作頻道／單位：影音作品頁的卡片、各頻道專屬頁都從這裡產生
// 單一頻道寫 url；一個單位底下有多個頻道就寫 links（見世代傳媒）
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
    // from：影片實際上傳的頻道，會顯示在卡片上
    videos: [
      { url: "https://youtu.be/4HPt08E-BpI", title: "阿兜仔出任務 EP2｜跟著斯坦爬上桃機第三航廈屋頂", from: "上報360" },
      { url: "https://youtu.be/yE_KjjnoYt8", from: "上報遊戲" },
      { url: "https://youtu.be/c4wGKh3pV_A", from: "柏比熊" },
      { url: "https://youtu.be/ozCBmJSqsoY", from: "上報360" },
      { url: "https://youtu.be/MEFhI-7j4SM", from: "Garena Free Fire TW" },
      { url: "https://youtu.be/qh6vVx5r21w", from: "上報 UP MEDIA" },
    ],
  },
  {
    id: "19again",
    name: "19again",
    url: "https://www.youtube.com/@19again",
    avatar: "https://yt3.googleusercontent.com/UBvNn4Lwua_6uFRa4fX3vSDodcK0vIyL9OOk7bXYgSJ6K5pMvohIcaksh-d_mJ1XPwm4WdO5lQ=s240-c-k-c0x00ffffff-no-rj",
    desc: "",
    videos: [],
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
    videos: [
      { url: "https://youtu.be/dAUdyEmGm0Q" },
      { url: "https://youtu.be/_t70f9gRoBY" },
      { url: "https://youtu.be/w70I8CID4oQ" },
    ],
  },
  {
    id: "mefa",
    name: "MEFA 蒙特梭利教育發展學會",
    url: "https://www.youtube.com/channel/UCdNbBTi1bF80JhwTzB7m6jg",
    avatar: "https://yt3.googleusercontent.com/CGNCxRDToIkUQcJU4sA5_rc-W2VA0tBV7s8x3F0b5tHd4glId1UsCDwZFKPblQSNZaiw_oLNxw=s240-c-k-c0x00ffffff-no-rj",
    desc: "",
    videos: [],
  },
  {
    id: "chienchien",
    name: "茜茜與人夫謙 Chien&Chien",
    url: "https://www.youtube.com/channel/UCJK_IYZyrQAf3UwYmvW0kHg",
    avatar: "https://yt3.googleusercontent.com/B5Nxq_FBRKIjc5x4P6BnLDnxFYuftI38hBeOGzLnLn-0-U1mHFZZ5B2Rx-DXOKBiFbe7PIpbIQ=s240-c-k-c0x00ffffff-no-rj",
    desc: "",
    videos: [],
  },
];

// 短影音：YouTube Shorts 貼連結即可；IG 的請寫 { url: "IG 連結", title: "標題", thumb: "縮圖路徑" }
const SHORTS = [];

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
    videos: [
      { url: "https://youtu.be/cdsTbis6thg" },
      { url: "https://youtu.be/6xzFJovvkEA" },
      { url: "https://youtu.be/jJ1k6GTq3Bw" },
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
    videos: [
      { url: "https://youtu.be/WGO6SQtx3Xc" },
      { url: "https://youtu.be/38ZnYQnaxf0" },
      { url: "https://youtu.be/SgrkSmxbV0w" },
    ],
  },
  {
    id: "others",
    name: "其他合作作品",
    avatar: "",
    desc: "包含 #冰蹦拉 icebonla、19again",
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
    videos: [
      { url: "https://youtu.be/o4a-KDRd7HQ", from: "#冰蹦拉 icebonla" },
      { url: "https://youtu.be/CUctq9rjE6M", from: "#冰蹦拉 icebonla" },
      { url: "https://youtu.be/-aflDFqIbBc", from: "#冰蹦拉 icebonla" },
    ],
  },
];

// 短影音：YouTube Shorts 貼連結即可；IG 的請寫 { url: "IG 連結", title: "標題", thumb: "縮圖路徑" }
const SHORTS = [];

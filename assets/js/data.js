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
    channel: "up360",
  },

  // 首頁「精選作品」：貼 YouTube 連結，建議 6～9 支
  featured: [
    "https://youtu.be/4HPt08E-BpI",
  ],
};

// 合作頻道：影音作品頁的卡片、各頻道專屬頁都從這裡產生
const CHANNELS = [
  {
    id: "up360",
    name: "上報360",
    url: "https://www.youtube.com/channel/UCb6qOvESe_0MpH4W0VnvoLQ",
    avatar: "https://yt3.googleusercontent.com/rjCugogAaT4nxAaCME2dNXX-Fvdp_0EFHjR6-OwcH1-oowrEFRQNOHubPoZ-ZHOpFrQUmJSy8Q=s240-c-k-c0x00ffffff-no-rj",
    desc: "",
    videos: [
      { url: "https://youtu.be/4HPt08E-BpI", title: "阿兜仔出任務 EP2｜跟著斯坦爬上桃機第三航廈屋頂" },
    ],
  },
  {
    id: "upgame",
    name: "上報遊戲",
    url: "https://www.youtube.com/@themajorsix/featured",
    avatar: "https://yt3.googleusercontent.com/alflpc3T_SB63IPnFaJ9hMgtHcQEMh1PX1Py_0FO2w966my_3vpgcX1HWu-MiNKFOe38Lv8bDt8=s240-c-k-c0x00ffffff-no-rj",
    desc: "",
    videos: [],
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
    videos: [],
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

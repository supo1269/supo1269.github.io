/* BOBI STUDIO — 共用程式（一般不需要修改，作品請改 data.js） */

/* ---------- 工具 ---------- */
const $ = (s, el = document) => el.querySelector(s);
const esc = (s) =>
  String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

// 從各種 YouTube 連結取出影片 ID
function ytId(url) {
  if (!url) return null;
  const m = String(url).match(/(?:youtu\.be\/|v=|\/shorts\/|\/embed\/|\/live\/)([\w-]{11})/);
  if (m) return m[1];
  return /^[\w-]{11}$/.test(url) ? url : null;
}
const isIG = (url) => /instagram\.com/.test(url || "");
// IG Reels 代碼：instagram.com/reel/XXXX
const igCode = (url) => (String(url).match(/instagram\.com\/(?:reels?|p)\/([\w-]+)/) || [])[1];

// 統一影片格式：可以是字串連結，也可以是 { url, title, type }
function norm(v, channel) {
  const o = typeof v === "string" ? { url: v } : { ...v };
  o.id = ytId(o.url);
  o.ig = isIG(o.url);
  o.channel = o.channel || channel?.id;
  o.thumb = o.thumb || (o.id ? `https://i.ytimg.com/vi/${o.id}/hqdefault.jpg` : "");
  return o;
}
const channelById = (id) => CHANNELS.find((c) => c.id === id);
// 頻道連結：單一頻道用 url，多頻道單位用 links
const chLinks = (c) =>
  c.links?.length ? c.links.map((l) => ({ label: `前往 ${l.name}`, url: l.url })) : c.url ? [{ label: "前往 YouTube 頻道", url: c.url }] : [];
const allVideos = () => CHANNELS.flatMap((c) => (c.videos || []).map((v) => norm(v, c)));

// 自動抓 YouTube 標題（有快取）
const titleCache = JSON.parse(sessionStorage.getItem("yt-titles") || "{}");
async function fetchTitle(id) {
  if (titleCache[id]) return titleCache[id];
  try {
    const r = await fetch(`https://www.youtube.com/oembed?url=https://www.youtube.com/watch?v=${id}&format=json`);
    if (!r.ok) throw 0;
    const t = (await r.json()).title;
    titleCache[id] = t;
    sessionStorage.setItem("yt-titles", JSON.stringify(titleCache));
    return t;
  } catch {
    return null;
  }
}
function fillTitles(root = document) {
  root.querySelectorAll("[data-title-for]").forEach(async (el) => {
    const t = await fetchTitle(el.dataset.titleFor);
    el.textContent = t || "觀看影片";
    el.classList.remove("loading");
    const card = el.closest("[data-video]");
    if (card && t) card.dataset.title = t;
  });
}

/* ---------- 產生 HTML ---------- */
function avatarHTML(c) {
  const initial = esc(c.name.trim()[0]);
  const img = (src) => `<img src="${esc(src)}" alt="" loading="lazy" referrerpolicy="no-referrer" onerror="this.style.visibility='hidden'">`;
  if (!c.avatar) {
    const subs = (c.links || []).filter((l) => l.avatar).slice(0, 2);
    if (subs.length > 1) return `<span class="avatar avatar-stack">${subs.map((l) => img(l.avatar)).join("")}</span>`;
    return `<span class="avatar">${initial}</span>`;
  }
  return `<span class="avatar">${img(c.avatar)}</span>`;
}

// 分類底下各頻道的資訊（頻道頁用）
function membersHTML(c) {
  const list = (c.links || []).filter((l) => l.info || l.avatar);
  if (!list.length) return "";
  return `<ul class="members">${list
    .map(
      (l) => `<li>${avatarHTML({ name: l.name, avatar: l.avatar })}<div>
        <a class="member-name" href="${esc(l.url)}" target="_blank" rel="noopener">${esc(l.name)} ↗</a>
        ${infoHTML(l)}</div></li>`
    )
    .join("")}</ul>`;
}

function cardHTML(v, { vertical = false, showChannel = true } = {}) {
  const c = channelById(v.channel);
  const label = [showChannel && c ? c.name : "", v.from || "", v.type || ""].filter(Boolean).join(" · ");
  const title = v.title
    ? `<span class="card-title">${esc(v.title)}</span>`
    : v.id
    ? `<span class="card-title loading" data-title-for="${v.id}">載入標題中…</span>`
    : `<span class="card-title">觀看影片</span>`;
  const attrs = v.ig
    ? `href="${esc(v.url)}" target="_blank" rel="noopener"`
    : `href="https://www.youtube.com/watch?v=${v.id}" data-video="${v.id}" data-title="${esc(v.title || "")}"${vertical ? " data-vertical" : ""}`;
  return `<a class="card reveal" ${attrs}>
    <div class="thumb">${v.thumb ? `<img src="${esc(v.thumb)}" alt="" loading="lazy">` : ""}</div>
    <div class="card-body">${label ? `<span class="mono">${esc(label)}</span>` : ""}${title}${v.note ? `<span class="card-note">${esc(v.note)}</span>` : ""}</div>
  </a>`;
}

// 合作資訊：訂閱人數／製作內容／合作期間
function infoHTML(c) {
  const i = c.info || {};
  const rows = [
    i.subs && ["頻道訂閱", esc(i.subs)],
    i.content?.length && ["製作內容", i.content.map((t) => `<span class="tag">${esc(t)}</span>`).join("")],
    i.period && ["合作期間", esc(i.period)],
  ].filter(Boolean);
  return rows.length ? `<dl class="info">${rows.map(([k, v]) => `<div><dt>${k}</dt><dd>${v}</dd></div>`).join("")}</dl>` : "";
}

// IG：官方嵌入播放器，裁掉上方帳號列與下方按讚區，只留影片畫面
function igCard(v) {
  const code = igCode(v.url);
  return `<div class="ig-card reveal">
    <div class="ig-frame"><iframe src="https://www.instagram.com/reel/${code}/embed/" loading="lazy" scrolling="no" title="Instagram Reels" allow="autoplay; encrypted-media; fullscreen; picture-in-picture"></iframe></div>
    <div class="card-body">${v.from ? `<span class="mono">${esc(v.from)}</span>` : ""}${v.title ? `<span class="card-title">${esc(v.title)}</span>` : ""}
    <a class="ig-link mono" href="https://www.instagram.com/reel/${code}/" target="_blank" rel="noopener">在 Instagram 觀看 ↗</a></div>
  </div>`;
}
// 短影音卡片：IG 用嵌入框，YouTube Shorts 用縮圖＋直式播放視窗
const shortHTML = (v) => (v.ig ? igCard(v) : cardHTML(v, { vertical: true, showChannel: false }));

// 資訊欄（首頁代表作、專屬作品頁共用）
function infoPanelHTML(info) {
  return (info || [])
    .map(
      (sec) => `<section class="ri-sec">
        <h3 class="mono">${esc(sec.title)}</h3>
        ${sec.items ? `<ul class="ri-list">${sec.items.map((t) => `<li>${esc(t)}</li>`).join("")}</ul>` : ""}
        ${sec.text ? `<p class="ri-text">${esc(sec.text)}</p>` : ""}
        ${sec.rows ? `<dl class="ri-rows">${sec.rows.map(([k, v]) => `<div><dt>${esc(k)}</dt><dd>${esc(v)}</dd></div>`).join("")}</dl>` : ""}
        ${sec.stats ? `<div class="ri-stats">${sec.stats.map(([k, n, u]) => `<div><strong>${esc(n)}<small>${esc(u || "")}</small></strong><span>${esc(k)}</span></div>`).join("")}</div>` : ""}
        ${sec.note ? `<p class="ri-note">${esc(sec.note)}</p>` : ""}
      </section>`
    )
    .join("");
}

const emptyHTML = (msg) => `<div class="empty reveal">${msg}</div>`;

/* ---------- 影片彈窗 ---------- */
function setupModal() {
  const modal = document.createElement("div");
  modal.className = "modal";
  modal.setAttribute("role", "dialog");
  modal.setAttribute("aria-modal", "true");
  modal.innerHTML = `<button class="modal-close" aria-label="關閉">✕</button>
    <div class="modal-box"><div class="modal-frame"></div>
    <div class="modal-bar"><strong class="modal-title"></strong><a target="_blank" rel="noopener">在 YouTube 觀看 ↗</a></div></div>`;
  document.body.appendChild(modal);
  const box = $(".modal-box", modal);
  const frame = $(".modal-frame", modal);
  let lastFocus;

  const close = () => {
    modal.classList.remove("open");
    frame.innerHTML = "";
    document.body.style.overflow = "";
    lastFocus?.focus();
  };
  document.addEventListener("click", (e) => {
    const a = e.target.closest("[data-video]");
    if (!a || e.metaKey || e.ctrlKey) return;
    e.preventDefault();
    lastFocus = a;
    const id = a.dataset.video;
    box.classList.toggle("vertical", a.hasAttribute("data-vertical"));
    frame.innerHTML = `<iframe src="https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen title="影片播放器"></iframe>`;
    $(".modal-title", modal).textContent = a.dataset.title || "";
    $(".modal-bar a", modal).href = `https://www.youtube.com/watch?v=${id}`;
    modal.classList.add("open");
    document.body.style.overflow = "hidden";
    $(".modal-close", modal).focus();
  });
  modal.addEventListener("click", (e) => {
    if (e.target === modal || e.target.closest(".modal-close")) close();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && modal.classList.contains("open")) close();
  });
}

/* ---------- 進場動畫 ---------- */
const io = new IntersectionObserver(
  (entries) =>
    entries.forEach((e) => {
      if (e.isIntersecting) {
        e.target.classList.add("in");
        io.unobserve(e.target);
      }
    }),
  { threshold: 0.1 }
);
function observe(root = document) {
  root.querySelectorAll(".reveal:not(.in)").forEach((el, i) => {
    el.style.transitionDelay = `${(i % 6) * 60}ms`;
    io.observe(el);
  });
}

/* ---------- 各頁面 ---------- */
const pages = {
  home() {
    // 代表作
    const reel = norm(SITE.reel);
    const player = $("#reelPlayer");
    player.style.backgroundImage = `url(https://i.ytimg.com/vi/${reel.id}/maxresdefault.jpg), url(https://i.ytimg.com/vi/${reel.id}/hqdefault.jpg)`;
    player.addEventListener("click", () => {
      player.innerHTML = `<iframe src="https://www.youtube-nocookie.com/embed/${reel.id}?autoplay=1&rel=0" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen title="代表作影片"></iframe>`;
    }, { once: true });
    $("#reelTitle").textContent = reel.title || "";
    // 代表作右側資訊欄
    const info = SITE.reel.info || [];
    if (info.length) {
      const box = $("#reelInfo");
      box.hidden = false;
      box.innerHTML = infoPanelHTML(info);
    }
    const rc = channelById(reel.channel);
    $("#reelChannel").textContent = rc ? rc.name : "";

    // 精選
    const pool = allVideos();
    const featured = (SITE.featured || []).map((u) => {
      const id = ytId(u);
      return pool.find((v) => v.id === id) || norm(u);
    });
    $("#featured").innerHTML = featured.length ? featured.map((v) => cardHTML(v)).join("") : emptyHTML("精選作品整理中");

    // 短影音精選：從 SHORT_GROUPS 找出對應影片，卡片上標合作單位
    const fsBox = $("#featuredShorts");
    if (fsBox) {
      const groups = typeof SHORT_GROUPS !== "undefined" ? SHORT_GROUPS : [];
      const key = (u) => ytId(u) || igCode(u);
      const picks = (SITE.featuredShorts || []).map((u) => {
        for (const g of groups)
          for (const it of g.items || []) {
            const v = norm(it);
            if (key(v.url) === key(u)) return { ...v, from: g.name };
          }
        return norm(u);
      });
      if (picks.length) fsBox.innerHTML = picks.map(shortHTML).join("");
      else fsBox.closest("section").hidden = true;
    }

    // 合作頻道
    $("#channelStrip").innerHTML = CHANNELS.map(
      (c) => `<a class="ch-pill" href="channel.html?c=${c.id}">${avatarHTML(c)}${esc(c.name)}</a>`
    ).join("");

    // 時間碼
    const tc = $("#timecode");
    const t0 = performance.now();
    const pad = (n) => String(n).padStart(2, "0");
    (function tick() {
      const ms = performance.now() - t0;
      const s = Math.floor(ms / 1000);
      tc.textContent = `${pad(Math.floor(s / 3600))}:${pad(Math.floor(s / 60) % 60)}:${pad(s % 60)}:${pad(Math.floor((ms % 1000) / 41.7))}`;
      requestAnimationFrame(tick);
    })();
  },

  works() {
    const total = allVideos().length;
    $("#count").textContent = `${CHANNELS.length} 個合作單位${total ? ` · ${total} 支作品` : ""}`;

    $("#channelCards").innerHTML = CHANNELS.map(
      (c) => `<a class="ch-card reveal" href="channel.html?c=${c.id}">
        ${avatarHTML(c)}
        <div><h3>${esc(c.name)}</h3><p class="mono ch-meta">${[c.info?.period, (c.videos || []).length ? `${c.videos.length} 支作品` : "作品整理中"].filter(Boolean).map((t) => `<span>${t}</span>`).join("")}</p></div>
        <span class="arrow">→</span>
      </a>`
    ).join("");

    // 手機版：可左右滑的小標籤，點了跳到下方該頻道的精選
    $("#channelChips").innerHTML = CHANNELS.filter((c) => (c.videos || []).length)
      .map((c) => `<a class="ch-chip" href="#ch-${c.id}">${avatarHTML(c)}<span>${esc(c.name)}</span></a>`)
      .join("");

    // 類型篩選（有填 type 才會出現）
    const types = [...new Set(allVideos().map((v) => v.type).filter(Boolean))];
    const filterBox = $("#filters");
    const sections = $("#sections");

    const renderSections = () => {
      sections.innerHTML = CHANNELS.filter((c) => (c.videos || []).length)
        .map((c) => {
          const vids = c.videos.slice(0, 3).map((v) => norm(v, c));
          return `<section class="ch-section sec" id="ch-${c.id}">
            <div class="sec-head reveal"><div class="ch-title">${avatarHTML(c)}<div><h2>${esc(c.name)}</h2>${infoHTML(c) || (c.desc ? `<p class="ch-desc">${esc(c.desc)}</p>` : "")}</div></div>
            <a class="more" href="channel.html?c=${c.id}">看全部 ${c.videos.length} 支 →</a></div>
            <div class="grid">${vids.map((v) => cardHTML(v, { showChannel: false })).join("")}</div>
          </section>`;
        })
        .join("");
    };
    const renderType = (t) => {
      const vids = allVideos().filter((v) => v.type === t);
      sections.innerHTML = `<section class="sec"><div class="grid">${vids.map((v) => cardHTML(v)).join("")}</div></section>`;
    };

    if (types.length) {
      filterBox.innerHTML = ["依頻道", ...types].map((t, i) => `<button class="filter${i ? "" : " active"}" data-t="${esc(t)}">${esc(t)}</button>`).join("");
      filterBox.addEventListener("click", (e) => {
        const b = e.target.closest(".filter");
        if (!b) return;
        filterBox.querySelectorAll(".filter").forEach((x) => x.classList.toggle("active", x === b));
        b.dataset.t === "依頻道" ? renderSections() : renderType(b.dataset.t);
        fillTitles(sections);
        observe(sections);
      });
    }
    renderSections();
  },

  channel() {
    const id = new URLSearchParams(location.search).get("c");
    const c = channelById(id);
    if (!c) {
      $("#chHead").innerHTML = `<h1>找不到這個頻道</h1><p><a class="more" href="works.html">回到影音作品</a></p>`;
      return;
    }
    document.title = `${c.name} — ${SITE.name}`;
    $("#chHead").innerHTML = `<div class="ch-hero">${avatarHTML(c)}<div>
        <span class="mono">${c.links?.length ? "合作單位" : "合作頻道"}</span><h1>${esc(c.name)}</h1>
        ${c.desc ? `<p>${esc(c.desc)}</p>` : ""}
        ${infoHTML(c)}
        ${membersHTML(c) || `<p class="ch-links">${chLinks(c).map((l) => `<a class="more" href="${esc(l.url)}" target="_blank" rel="noopener">${esc(l.label)} ↗</a>`).join("")}</p>`}
      </div></div>`;
    const vids = (c.videos || []).map((v) => norm(v, c));
    const grid = (list) => `<div class="grid">${list.map((v) => cardHTML(v, { showChannel: false })).join("")}</div>`;
    // 有設定分段就依分段顯示，沒有分到段的放最後
    const groupsHTML = () => {
      const names = c.groups.map((g) => g.name);
      const rest = vids.filter((v) => !names.includes(v.group));
      const byDate = (list) => (c.sortByDate ? [...list].sort((x, y) => (y.date || "").localeCompare(x.date || "")) : list);
      const parts = c.groups.map((g) => ({ ...g, list: byDate(vids.filter((v) => v.group === g.name)) }));
      if (rest.length) parts.push({ name: "其他", list: rest });
      const used = parts.filter((g) => g.list.length);
      const nav = `<nav class="group-nav reveal">${used
        .map((g, i) => `<a href="#g${i}">${esc(g.name)}<span>${g.list.length}</span></a>`)
        .join("")}</nav>`;
      return (
        nav +
        used
          .map(
            (g, i) => `<section class="vgroup" id="g${i}">
              <div class="vgroup-head reveal"><span class="mono">${String(i + 1).padStart(2, "0")}</span>
              <div><h2>${esc(g.name)} <small>${g.list.length} 支</small></h2>${g.desc ? `<p>${esc(g.desc)}</p>` : ""}
              ${g.roles?.length ? `<div class="roles"><span class="mono">負責項目</span><ul>${g.roles.map((r) => `<li>${esc(r)}</li>`).join("")}</ul></div>` : ""}</div></div>
              ${grid(g.list)}</section>`
          )
          .join("")
      );
    };
    $("#chVideos").innerHTML = vids.length
      ? c.groups?.length
        ? groupsHTML()
        : grid(vids)
      : emptyHTML(`這個頻道的作品正在整理中，可以先到 <a href="${esc(chLinks(c)[0]?.url || "#")}" target="_blank" rel="noopener">YouTube 頻道</a> 觀看。`);
  },

  shorts() {
    const item = (v) => shortHTML(v);
    const groups = (typeof SHORT_GROUPS !== "undefined" ? SHORT_GROUPS : []).filter((g) => (g.items || []).length);
    $("#shorts").innerHTML = groups.length
      ? groups
          .map((g, i) => {
            const vids = g.items.map((v) => norm(v));
            return `<section class="vgroup">
              <div class="vgroup-head reveal"><span class="mono">${String(i + 1).padStart(2, "0")}</span>
              <div><h2>${esc(g.name)} <small>${vids.length} 支</small></h2>
              ${g.desc ? `<p>${esc(g.desc)}</p>` : ""}${infoHTML(g)}
              ${g.url ? `<p class="ch-links"><a class="more" href="${esc(g.url)}" target="_blank" rel="noopener">前往頻道 ↗</a></p>` : ""}</div></div>
              <div class="grid grid-shorts">${vids.map(item).join("")}</div></section>`;
          })
          .join("")
      : emptyHTML("短影音作品整理中");
  },

  about() {},

  special() {
    if (typeof SPECIAL === "undefined") return;
    if (SPECIAL.title) $("#spTitle").textContent = SPECIAL.title;
    if (SPECIAL.intro) { $("#spIntro").textContent = SPECIAL.intro; $("#spIntro").hidden = false; }
    $("#spWorks").innerHTML = SPECIAL.works
      .map((w, i) => {
        const v = norm(w);
        const code = v.ig ? igCode(v.url) : "";
        const vertical = v.ig || w.vertical;
        const media = v.ig
          ? `<div class="ig-frame"><iframe src="https://www.instagram.com/reel/${code}/embed/" loading="lazy" scrolling="no" title="Instagram Reels" allow="autoplay; encrypted-media; fullscreen; picture-in-picture"></iframe></div>`
          : w.vertical
          ? `<div class="sp-vbox"><button class="player sp-player" data-id="${v.id}" aria-label="播放影片" style="background-image:url(https://i.ytimg.com/vi/${v.id}/hqdefault.jpg)"><span class="play"></span></button></div>`
          : `<div class="reel"><span class="c3"></span><span class="c4"></span>
              <button class="player sp-player" data-id="${v.id}" aria-label="播放影片" style="background-image:url(https://i.ytimg.com/vi/${v.id}/maxresdefault.jpg),url(https://i.ytimg.com/vi/${v.id}/hqdefault.jpg)"><span class="play"></span></button></div>`;
        const link = v.ig ? `https://www.instagram.com/reel/${code}/` : `https://www.youtube.com/watch?v=${v.id}`;
        return `<article class="sp-work${vertical ? " sp-vertical" : ""} reveal">
          <div class="sp-media">${media}
            <div class="sp-caption"><span class="mono">${String(i + 1).padStart(2, "0")} / ${esc(w.tag || "")}</span>
            <strong>${esc(w.title || "")}</strong>
            <a class="more" href="${link}" target="_blank" rel="noopener">在 ${v.ig ? "Instagram" : "YouTube"} 觀看 ↗</a></div>
          </div>
          <aside class="reel-info">${infoPanelHTML(w.info)}</aside>
        </article>`;
      })
      .join("");
    document.querySelectorAll(".sp-player").forEach((b) =>
      b.addEventListener("click", () => {
        b.innerHTML = `<iframe src="https://www.youtube-nocookie.com/embed/${b.dataset.id}?autoplay=1&rel=0" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen title="影片"></iframe>`;
      }, { once: true })
    );
  },
};

/* ---------- 啟動 ---------- */
function init() {
  // 手機選單
  const btn = $("#menuBtn");
  const links = $("#navLinks");
  btn?.addEventListener("click", () => {
    const open = links.classList.toggle("open");
    btn.setAttribute("aria-expanded", open);
  });

  // 共用文字
  document.querySelectorAll("[data-email]").forEach((a) => {
    a.href = `mailto:${SITE.email}`;
    if (!a.textContent.trim()) a.textContent = SITE.email;
  });
  const y = $("#year");
  if (y) y.textContent = new Date().getFullYear();

  pages[document.body.dataset.page]?.();
  setupModal();
  fillTitles();
  observe();
}
init();

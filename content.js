// 方格子深色模式 v1.29 (2026-12-21)
// v1.29: 留言傳送鍵真修。實查方格子留言區：傳送鍵沒有 aria-label，
//        內容只有一個圖示字元 U+E922，v1.27 猜 aria-label 所以沒套上。
//        改用圖示字元認人，再加留言編輯器最右邊圖示鍵當備援。
// v1.28: 乾淨版，只在方格子跑，移除誤加的其他網站網址與程式碼。
// v1.27: 方格子留言傳送鍵補藍底白圖示（未中，見 v1.29）。
// v1.25: 底部日期時間被裁。
// v1.24: 步驟藥丸只認步驟列。
// v1.22: 進階設定步驟誤判修正。
// v1.21: 藥丸只套最小文字元素。
// v1.20: 目前步驟藍底白字藥丸（太大）。
// v1.19: 用大標題認目前步驟（未認到）。
// v1.18: 步驟標籤去灰底（更糟，見 v1.19）。
// v1.17: 連結藍色被吃掉。
// v1.16: 頂部沙龍標誌墊淺底。
// v1.15: 頭像選單整塊補底（已驗證實心）。
// v1.14: 小圖示一律強制白色。
// v1.13: CSS 直接畫白勾（未中）。
// v1.12: aria 自製方塊也處理（未中）。
// v1.11: 核取方塊勾勾強制白色（未中）。
// v1.10: 頭像下拉選單透明疊字、沙龍標誌看不清。
// v1.9: 未勾核取方塊灰底像已勾、輸入框提示字被切。
// v1.8: 關鍵字建議下拉補實心底。
// v1.7: 自製單選鈕圓點直接點亮。
// v1.6: 修單選鈕選中看不出來（未中，見 v1.7）。
// v1.5: 一次掃全部浮動層補實心底，不再逐張截圖補洞。
// v1.4: 修插入區塊工具列半透明疊標題、提示字疊字、目錄灰底條。
// v1.3: 修編輯器浮動工具列（Tt 那排）透明疊在內文上看不清。
// v1.2: 修創作頁整片漸層亮底、探索下拉選單透明疊字、社群圖示黑壓黑。
// 做法：注入一層 CSS，把白底壓成深色、黑字改淺色；圖片不反轉，只略降亮度。
// Alt+D 開關，狀態記在 localStorage。

const CSS = `
:root { color-scheme: dark !important; }
html, body {
  background-color: #121212 !important;
  background-image: none !important;
  color: #e8e6e3 !important;
}
/* 所有元素的白底先拿掉，露出深色底 */
html body *:not(img):not(video):not(canvas):not(picture) {
  background-color: transparent !important;
  border-color: #333333 !important;
  box-shadow: none !important;
}
/* 文字一律淺色 */
body, body p, body span, body div, body li, body td, body th,
body h1, body h2, body h3, body h4, body h5, body h6,
body label, body small, body strong, body em, body blockquote {
  color: #e8e6e3 !important;
}
/* 連結用淺藍，跟內文分得出來 */
html body a, html body a * {
  color: #8ab4f8 !important;
  background-color: transparent !important;
  text-decoration: underline !important;
  text-underline-offset: 3px !important;
}
body a:hover { color: #aecbfa !important; }
/* 導覽列、側欄、彈窗、選單：深灰底，跟內文底分層 */
body header, body nav, body aside, body footer,
body dialog, body [role="dialog"], body [role="menu"],
body [role="listbox"], body [role="tooltip"], body [role="toolbar"] {
  background-color: #1c1c1c !important;
}
/* 輸入框、按鈕 */
body input, body textarea, body select {
  background-color: #1a1a1a !important;
  color: #e8e6e3 !important;
  border: 1px solid #444444 !important;
  box-sizing: border-box !important;
}
body input[type="text"], body input:not([type]), body textarea {
  padding-left: 12px !important;
}
body input::placeholder, body textarea::placeholder { color: #9a9a9a !important; }
/* 單選鈕／核取方塊：還原原生樣子，只換選中色，不然選了也看不出來 */
/* 勾選狀態直接畫白勾：不猜方塊結構，勾了就一定看得到 */
body label:has(input[type="checkbox"]:checked) { position: relative !important; }
body label:has(input[type="checkbox"]:checked)::before {
  content: "\\2713" !important;
  position: absolute !important;
  left: 0 !important;
  top: 50% !important;
  transform: translateY(-50%) !important;
  width: 20px !important;
  height: 20px !important;
  line-height: 20px !important;
  text-align: center !important;
  font-size: 15px !important;
  font-weight: 700 !important;
  color: #ffffff !important;
  background-color: #8ab4f8 !important;
  border-radius: 4px !important;
  z-index: 5 !important;
  pointer-events: none !important;
}
body [role="checkbox"][aria-checked="true"]::after {
  content: "\\2713" !important;
  color: #ffffff !important;
  font-weight: 700 !important;
}
body input[type="radio"], body input[type="checkbox"] {
  accent-color: #8ab4f8 !important;
  appearance: auto !important;
  -webkit-appearance: auto !important;
  background-color: transparent !important;
  border: none !important;
  width: 18px !important;
  height: 18px !important;
  vertical-align: middle !important;
}
body button, body [role="button"] {
  background-color: #262626 !important;
  color: #e8e6e3 !important;
}
body button:hover, body [role="button"]:hover {
  background-color: #333333 !important;
}
/* 被選中的分頁／開關狀態，給一個看得出來的底色 */
body [aria-selected="true"], body [aria-checked="true"],
body [aria-pressed="true"] {
  background-color: #3d3d3d !important;
  color: #ffffff !important;
}
/* 程式碼、引用、表格 */
body pre, body code { background-color: #1a1a1a !important; color: #d7d7d7 !important; }
body blockquote { border-left: 3px solid #555555 !important; }
body table, body th, body td { background-color: transparent !important; }
/* 螢光標記不要亮黃刺眼 */
body mark { background-color: #5c4d00 !important; color: #ffeeb0 !important; }
/* 圖片、影片不反轉，只降一點亮度免得白圖刺眼 */
body img, body video { filter: brightness(0.88) contrast(1.02) !important; }
/* SVG 圖示跟著文字色；社群圖示原本黑填色，強制改淺色免得黑壓黑 */
body svg { color: #e8e6e3 !important; }
body a svg path, body a svg circle, body a svg rect { fill: #e8e6e3 !important; }
/* 捲軸 */
::-webkit-scrollbar { width: 12px; height: 12px; }
::-webkit-scrollbar-track { background: #121212 !important; }
::-webkit-scrollbar-thumb { background: #3d3d3d !important; border-radius: 6px; }
::selection { background: #3d5a80 !important; color: #ffffff !important; }
/* 開關（toggle）：軌道被壓透明會看不見，補回來。開＝綠底，關＝灰底 */
body [role="switch"] {
  background-color: #3d3d3d !important;
  border: 1px solid #666666 !important;
  border-radius: 999px !important;
  min-width: 44px !important;
  min-height: 24px !important;
}
body [role="switch"][aria-checked="true"] {
  background-color: #2f6f4f !important;
}
body [role="switch"] * { background-color: transparent !important; }
/* Cloudflare 驗證框是跨站 iframe，改不了裡面，只能整框反轉壓暗 */
/* 目前步驟／選中標籤：藍字加底線，不用灰塊 */
html body [aria-current="step"], html body [aria-current="page"],
html body [aria-selected="true"] {
  color: #8ab4f8 !important;
  background-color: transparent !important;
  border-bottom: 2px solid #8ab4f8 !important;
}
/* 提示字（tooltip）補實心底，不跟底下文字疊 */
body [class*="tooltip" i], body [class*="tippy" i] {
  background-color: #2a2a2a !important;
  color: #e8e6e3 !important;
  border: 1px solid #444444 !important;
  border-radius: 6px !important;
}
/* 頂部沙龍標誌是深字透明圖，墊一塊淺底才看得清 */
body header img {
  background-color: #e8e6e3 !important;
  border-radius: 6px !important;
  padding: 2px 6px !important;
}
body iframe[src*="cloudflare"], body iframe[src*="challenges"],
body iframe[title*="Cloudflare" i] {
  filter: invert(0.92) hue-rotate(180deg) !important;
}
`;

// CSS 選不到的兩種，用 JS 掃描處理：
// 1) 大面積背景圖／漸層（登入頁插畫、創作頁整片粉藍漸層）
// 2) 下拉選單面板（探索選單那種，底色被壓透明會跟底下頁面疊字）
function cleanStepLabels() {
  if (!styleEl || !document.body) return;
  const labels = ["基本設定", "進階設定", "權限和狀態"];
  let currentLabel = null;
  for (const h of document.body.querySelectorAll("h1, h2, h3, div, span, p")) {
    const t = (h.textContent || "").trim();
    if (!labels.includes(t)) continue;
    const hr = h.getBoundingClientRect();
    if (parseFloat(getComputedStyle(h).fontSize) >= 22 || hr.top > 180) { currentLabel = t; break; }
  }
  // 每個標籤只取最小的那個元素，避免藥丸套到外層容器
  const best = {};
  for (const el of document.body.querySelectorAll("button, a, div, span, li")) {
    const t = (el.textContent || "").trim();
    if (!labels.includes(t)) continue;
    const r = el.getBoundingClientRect();
    if (r.width === 0 || r.width > 160 || r.height > 60) continue;
    if (r.top > 180) continue;
    if (parseFloat(getComputedStyle(el).fontSize) >= 22) continue;
    const area = r.width * r.height;
    if (!best[t] || area < best[t].area) best[t] = { el, area };
  }
  for (const t of labels) {
    if (!best[t]) continue;
    const el = best[t].el;
    const current = t === currentLabel;
    el.style.setProperty("background-color", current ? "#2b4c7e" : "transparent", "important");
    el.style.setProperty("background-image", "none", "important");
    el.style.setProperty("border", "none", "important");
    el.style.setProperty("border-radius", current ? "999px" : "0", "important");
    el.style.setProperty("padding", current ? "4px 14px" : "0", "important");
    el.style.setProperty("color", current ? "#ffffff" : "#9a9a9a", "important");
    el.style.setProperty("font-weight", current ? "700" : "400", "important");
  }
}

function lightenTopLogos() {
  if (!styleEl || !document.body) return;
  for (const img of document.body.querySelectorAll("img")) {
    const r = img.getBoundingClientRect();
    if (r.top > 90 || r.height === 0 || r.height > 70) continue;
    if (r.width < r.height * 1.4 || r.width > 300) continue;
    img.style.setProperty("background-color", "#e8e6e3", "important");
    img.style.setProperty("border-radius", "6px", "important");
    img.style.setProperty("padding", "2px 8px", "important");
    img.style.setProperty("filter", "none", "important");
    img.style.setProperty("opacity", "1", "important");
  }
}

function solidifyAccountMenu() {
  if (!styleEl || !document.body) return;
  let best = null, bestArea = Infinity;
  for (const el of document.body.querySelectorAll("*")) {
    const t = el.textContent || "";
    if (!t.includes("登出") || !t.includes("個人資料管理")) continue;
    const r = el.getBoundingClientRect();
    if (r.width < 200 || r.width > 700 || r.height < 150 || r.height > innerHeight * 0.98) continue;
    const area = r.width * r.height;
    if (area < bestArea) { bestArea = area; best = el; }
  }
  if (best) {
    let node = best;
    for (let i = 0; i < 3 && node && node !== document.body; i++) {
      node.style.setProperty("background-color", "#1a1a1a", "important");
      node.style.setProperty("background-image", "none", "important");
      node.style.setProperty("border", "1px solid #3d3d3d", "important");
      node.style.setProperty("border-radius", "12px", "important");
      node = node.parentElement;
    }
  }
}

function dimBackgroundImages() {
  if (!styleEl || !document.body) return;
  solidifyAccountMenu();
  lightenTopLogos();
  cleanStepLabels();
  const vw = window.innerWidth, vh = window.innerHeight;
  const els = document.body.querySelectorAll("*");
  for (const el of els) {
    const cs = getComputedStyle(el);
    const r = el.getBoundingClientRect();
    if (r.width === 0 || r.height === 0) continue;
    // 帳號下拉選單：面板本身可能不是定位元素，用內容認（登出／個人資料管理）
    if (!el.dataset.vocusDarkPanel &&
        r.width > 240 && r.width < 560 && r.height > 200 && r.height < vh * 0.95 &&
        el.querySelectorAll("a").length >= 4 &&
        /登出|個人資料管理/.test(el.textContent || "")) {
      el.dataset.vocusDarkPanel = "1";
      el.style.setProperty("background-color", "#1a1a1a", "important");
      el.style.setProperty("background-image", "none", "important");
      el.style.setProperty("border", "1px solid #3d3d3d", "important");
      el.style.setProperty("border-radius", "12px", "important");
      continue;
    }
    // 全部浮動層一次掃：只要是浮在內容上（absolute/fixed/sticky）、
    // 裡面有可點的東西、不是全螢幕遮罩，就補實心深底。
    // 涵蓋：編輯器工具列、插入工具列、探索下拉、發布設定固定底欄（取消／下一步那排）。
    if (!el.dataset.vocusDarkPanel &&
        (cs.position === "absolute" || cs.position === "fixed" || cs.position === "sticky") &&
        r.width > 140 && r.height >= 28 &&
        !(r.width > vw * 0.92 && r.height > vh * 0.92) &&
        (r.height <= 320 || el.querySelectorAll("a").length >= 3) &&
        (el.querySelectorAll("button, a, input, select").length >= 1 ||
         (r.width > 180 && (el.textContent || "").trim().length > 0))) {
      el.dataset.vocusDarkPanel = "1";
      el.style.setProperty("background-color", "#1a1a1a", "important");
      el.style.setProperty("background-image", "none", "important");
      el.style.setProperty("border-top", "1px solid #3d3d3d", "important");
      continue;
    }
    if (el.dataset.vocusDarkDimmed) continue;
    const bg = cs.backgroundImage;
    if (!bg || bg === "none") continue;
    if (bg.includes("gradient") && r.width > vw * 0.4 && r.height > vh * 0.3) {
      // 整片漸層亮底：直接拿掉漸層，換深色底（不用 filter，免得連字一起壓暗）
      el.dataset.vocusDarkDimmed = "1";
      el.style.setProperty("background-image", "none", "important");
      el.style.setProperty("background-color", "#121212", "important");
    } else if (bg.includes("url(") && r.width > 240 && r.height > 180) {
      el.dataset.vocusDarkDimmed = "1";
      el.style.setProperty("filter", "brightness(0.55) saturate(0.85)", "important");
    }
  }
}

// 自製單選鈕：選中的那顆圓點直接點亮，未選的圓圈補亮邊框
function markCheckedRadios() {
  if (!styleEl || !document.body) return;
  // 所有小圖示強制白色：勾勾不管藏在哪種結構，顏色先救回來
  for (const svg of document.body.querySelectorAll("svg")) {
    const r = svg.getBoundingClientRect();
    if (r.width === 0 || r.width > 28 || r.height > 28) continue;
    svg.style.setProperty("color", "#ffffff", "important");
    svg.style.setProperty("fill", "#ffffff", "important");
    svg.style.setProperty("stroke", "#ffffff", "important");
    svg.style.setProperty("opacity", "1", "important");
    for (const part of svg.querySelectorAll("*")) {
      part.style.setProperty("fill", "#ffffff", "important");
      part.style.setProperty("stroke", "#ffffff", "important");
      part.style.setProperty("color", "#ffffff", "important");
      part.style.setProperty("opacity", "1", "important");
    }
  }
  // aria 自製方塊／圓鈕（沒有真的 input）
  const ariaBoxes = document.body.querySelectorAll('[role="checkbox"], [role="radio"]');
  for (const box of ariaBoxes) {
    const r = box.getBoundingClientRect();
    if (r.width === 0 || r.width > 40 || r.height > 40) continue;
    const checked = box.getAttribute("aria-checked") === "true";
    box.style.setProperty("background-color", checked ? "#8ab4f8" : "transparent", "important");
    box.style.setProperty("border", checked ? "2px solid #8ab4f8" : "2px solid #999999", "important");
    box.style.setProperty("color", "#ffffff", "important");
    for (const svg of box.querySelectorAll("svg, svg *")) {
      svg.style.setProperty("fill", "#ffffff", "important");
      svg.style.setProperty("stroke", "#ffffff", "important");
      svg.style.setProperty("color", "#ffffff", "important");
      svg.style.setProperty("opacity", checked ? "1" : "0", "important");
    }
  }
  const inputs = document.body.querySelectorAll('input[type="radio"], input[type="checkbox"]');
  for (const input of inputs) {
    let wrap = input.closest("label") || input.parentElement;
    for (let i = 0; i < 3 && wrap && !wrap.querySelector("span, div, i, svg"); i++) {
      wrap = wrap.parentElement;
    }
    if (!wrap) continue;
    const dots = wrap.querySelectorAll("span, div, i");
    for (const d of dots) {
      const r = d.getBoundingClientRect();
      if (r.width === 0 || r.width > 26 || r.height > 26) continue;
      const radius = getComputedStyle(d).borderRadius;
      const isRound = radius.includes("50%") || radius.includes("999");
      if (input.type === "radio" && !isRound) continue;
      if (input.type === "checkbox" && isRound) continue;
      if (input.checked) {
        d.style.setProperty("background-color", "#8ab4f8", "important");
        d.style.setProperty("border", "2px solid #8ab4f8", "important");
        d.style.setProperty("box-shadow", input.type === "radio" ? "inset 0 0 0 3px #121212" : "none", "important");
        d.style.setProperty("color", "#ffffff", "important");
        for (const svg of d.querySelectorAll("svg, svg *")) {
          svg.style.setProperty("fill", "#ffffff", "important");
          svg.style.setProperty("stroke", "#ffffff", "important");
          svg.style.setProperty("color", "#ffffff", "important");
        }
      } else {
        d.style.setProperty("background-color", "transparent", "important");
        d.style.setProperty("border", "2px solid #999999", "important");
        d.style.setProperty("box-shadow", "none", "important");
      }
    }
  }
}


// 留言傳送鍵：實查（2026-12-21 未登入開留言區）傳送鍵無 aria-label、無 title，
// 內容只有圖示字元 U+E922 且預設 disabled。認法：
// 1) 按鈕文字正好是 U+E922；2) 備援：留言編輯器容器內最右邊的單圖示按鈕。
function markSendButtons() {
  if (!styleEl || !document.body) return;
  const paint = (btn) => {
    btn.dataset.vocusSend = "1";
    btn.style.setProperty("background-color", "#2b4c7e", "important");
    btn.style.setProperty("color", "#ffffff", "important");
    btn.style.setProperty("border", "1px solid #8ab4f8", "important");
    btn.style.setProperty("border-radius", "8px", "important");
    btn.style.setProperty("opacity", "1", "important");
    for (const part of btn.querySelectorAll("*")) {
      part.style.setProperty("color", "#ffffff", "important");
      part.style.setProperty("fill", "#ffffff", "important");
      part.style.setProperty("stroke", "#ffffff", "important");
      part.style.setProperty("opacity", "1", "important");
    }
  };
  const isIconOnly = (btn) => {
    const t = (btn.textContent || "").trim();
    return t.length === 1 && t.charCodeAt(0) >= 0xe000 && t.charCodeAt(0) <= 0xf8ff;
  };
  for (const btn of document.body.querySelectorAll('button, [role="button"]')) {
    if ((btn.textContent || "").trim() === "\ue922") paint(btn);
  }
  // 備援：找留言／討論輸入框，往上找容器，取容器內最右邊的單圖示按鈕
  const editors = document.body.querySelectorAll(
    'textarea, [contenteditable="true"], [role="textbox"]');
  for (const ed of editors) {
    const hint = (ed.getAttribute("placeholder") || "") + " " +
      (ed.getAttribute("aria-label") || "");
    let node = ed;
    for (let i = 0; i < 6 && node && node !== document.body; i++) {
      node = node.parentElement;
      if (!node) break;
      const nearText = hint + " " + (node.textContent || "").slice(0, 200);
      if (!/留言|討論|回覆/.test(nearText)) continue;
      const cands = [...node.querySelectorAll('button, [role="button"]')]
        .filter(isIconOnly)
        .filter((b) => { const r = b.getBoundingClientRect();
          return r.width > 0 && r.width <= 64 && r.height <= 64; });
      if (!cands.length) continue;
      cands.sort((a, b) =>
        b.getBoundingClientRect().right - a.getBoundingClientRect().right);
      paint(cands[0]);
      break;
    }
  }
}

// 底部日期時間大字被裁：行高與容器高度放寬
const DATE_CSS = `
[class*="date" i], [class*="time" i], [class*="clock" i] {
  line-height: 1.3 !important; overflow: visible !important; height: auto !important; min-height: 1.3em !important;
}
/* 留言傳送鍵：藍底白圖示 */
button[aria-label*="傳送"], button[aria-label*="送出"], button[aria-label*="留言"], button[aria-label*="回覆"],
button[type="submit"], [data-vocus-send="1"] {
  background-color: #2b4c7e !important; color: #ffffff !important;
  border: 1px solid #8ab4f8 !important; border-radius: 8px !important; opacity: 1 !important;
}
button[aria-label*="傳送"] svg, button[aria-label*="傳送"] svg *,
button[aria-label*="送出"] svg, button[aria-label*="送出"] svg *,
button[type="submit"] svg, button[type="submit"] svg * {
  fill: #ffffff !important; stroke: #ffffff !important; color: #ffffff !important; opacity: 1 !important;
}
`;
const KEY = "vocus-dark-mode-on";
let styleEl = null;

function apply(on) {
  if (on && !styleEl) {
    styleEl = document.createElement("style");
    styleEl.id = "vocus-dark-mode-style";
    styleEl.textContent = CSS + DATE_CSS;
    (document.head || document.documentElement).appendChild(styleEl);
  } else if (!on && styleEl) {
    styleEl.remove();
    styleEl = null;
  }
  try { localStorage.setItem(KEY, on ? "1" : "0"); } catch (e) {}
}

let on = true;
try { on = localStorage.getItem(KEY) !== "0"; } catch (e) {}
apply(on);

// document_start 時 head 可能還沒好，補一次確保樣式在
document.addEventListener("DOMContentLoaded", () => {
  apply(on);
  dimBackgroundImages();
  markCheckedRadios();
  markSendButtons();
  document.addEventListener("change", () => setTimeout(markCheckedRadios, 50));
  // 方格子是單頁應用，換頁不重載；內容變動時補掃背景圖（節流 800ms）
  let timer = null;
  const obs = new MutationObserver(() => {
    if (timer) return;
    timer = setTimeout(() => { timer = null; dimBackgroundImages(); markCheckedRadios(); markSendButtons(); }, 800);
  });
  obs.observe(document.body, { childList: true, subtree: true });
});

document.addEventListener("keydown", (e) => {
  if (e.altKey && (e.key === "d" || e.key === "D")) {
    on = !on;
    apply(on);
  }
});

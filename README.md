# 安根創新 AiGenValue 官方網站

安根創新 AiGenValue 的官方網站，靜態 HTML/CSS/JS，部署於 GitHub Pages。

網站定位：**以指令驅動的 AI 建置平台**。用一句話描述需求，即可建置四種企業服務：

1. **官網建置**：品牌官網、產品頁、活動頁，含 SEO 與表單。
2. **公司內部資料系統 AI 化**：客戶、訂單、庫存、報表與審核流程。
3. **Harness 超級助理與客服系統**：AI 客服前台對話介面，加上對話紀錄、工單與真人接手的後台管理系統。網站另有前後台架構圖。
4. **簽單與發票辨識**：信用卡簽單與發票照片的 VLM 欄位辨識，可用雲端模型或地端部署（地端為選配，資料不外流）。線上 Demo（invoice.teralion.ai）目前暫停，網站已移除試用連結，改為預約展示。

網站含「合作案例」區塊：合作夥伴遠雄、御督科技，以及證券業程式交易 API 智能客服 Agent 案例（依公司簡介簡報，客戶名稱不公開）。

網站含「為什麼選我們」區塊：好軟體靠迭代，我們以建置、驗證到部署的自動化 Pipeline 讓快速迭代真正可行。

網站含「資安承諾」區塊，說明每套系統交付前依 OWASP 標準進行白箱審查、自動化測試與紅隊測試並出具檢測報告。

合作廠商：遠雄、御督科技 https://www.yudutek.com/ （合作案例區與頁尾）。

## 中英雙語

- 中文頁：`index.html`（網址 `/`）；英文頁：`en/index.html`（網址 `/en/`）。兩頁區塊 id 相同，修改文案時兩邊都要更新。
- 兩頁 `<head>` 內有同一段語言自動導向腳本（修改時兩邊同步）：
  1. 訪客手動點過「EN / 中文」切換，就一律用該語言（存在 localStorage `aigv-lang`）。
  2. 否則向 Cloudflare 的 `/cdn-cgi/trace` 取得訪客國家，台灣（`loc=TW`）用中文，其他國家用英文。
  3. 取不到國家（本機預覽或逾時）時，時區為 Asia/Taipei 或瀏覽器語言為 zh-TW 則用中文，否則英文。
  4. 搜尋引擎爬蟲與站內連結點過來的訪客不會被導向，確保 Google 兩個語言版本都能收錄。
- `hreflang` 與 `sitemap.xml` 已標示兩個語言版本互為替代頁。
- `script.js` 依 `<html lang>` 切換提示文字與 Hero 指令示範（`STRINGS` 物件）。

## 項目結構

```
AiGenValueWeb/
├── index.html            # 中文首頁：產品、合作案例、運作方式、資安、指令範例、關於我們、聯絡我們
├── en/index.html         # 英文首頁（同結構）
├── styles.css            # 樣式（明亮簡潔主題，CSS 變數定義於 :root）
├── script.js             # 導航、語言切換、複製 Email、進場動畫、Hero 指令示範（中英共用）
├── aigenvalue-logo.png   # 完整標誌（含字樣，供 Open Graph 分享圖使用）
├── aigenvalue-mark.png   # 標誌圖示（去背，供導覽列與 favicon 使用）
├── favicon.ico / favicon-48.png / icon-192.png / icon-512.png / apple-touch-icon.png
│                         # 網站圖示（Google 搜尋結果 favicon 需 48 的倍數）
├── site.webmanifest      # Web App Manifest（名稱與圖示）
├── robots.txt / sitemap.xml  # 搜尋引擎索引
├── CNAME                 # GitHub Pages 自訂網域
└── README.md
```

## 本地預覽

任何靜態伺服器皆可，例如：

```bash
python3 -m http.server 8080
```

然後開啟 http://localhost:8080 。

## 部署到 GitHub Pages

推送到 `main` 分支後，GitHub Pages 會以倉庫根目錄自動部署。自訂網域由 `CNAME` 檔案決定。

目前主網域是 **ai-genvalue.com**（DNS 在 Cloudflare）。舊網域 teralion.ai 由 Cloudflare 轉址規則 301 導到 ai-genvalue.com 並保留路徑；teralion.ai 的郵件（MX）不受影響，聯絡信箱仍是 teralion.ai。

更換網域時需一併更新：

- `favicon.ico`、`favicon-48.png`、`icon-192.png`、`icon-512.png`、`apple-touch-icon.png`、`site.webmanifest`：網站圖示
- `robots.txt`、`sitemap.xml`：搜尋引擎索引
- `CNAME`
- `index.html` 與 `en/index.html` 中的 `canonical`、`hreflang`、`og:url`、`og:image`、`twitter:*` 與結構化資料的網址

## 修改內容

- **公司與產品文案**：直接編輯 `index.html`（中文）與 `en/index.html`（英文）。
- **指令示範文字**：`script.js` 中 `STRINGS` 的 `prompts`（中英各一組）。
- **指令範例卡片**：`index.html` 中 `.example-card` 的 `data-prompt` 屬性。
- **主題色**：`styles.css` 的 `:root` 變數：

```css
:root {
    --accent: #0f5c8c;      /* 主色 */
    --accent-2: #1f8fb8;    /* 輔色（漸層用） */
    --accent-soft: #e8f1f8; /* 淡色背景 */
}
```

## 響應式斷點

- 桌面：1025px 以上
- 平板：769px 到 1024px
- 手機：768px 以下

## 技術棧

- HTML5、CSS3（Grid、Flexbox、CSS 變數）
- 原生 JavaScript（無框架、無建置步驟）
- Font Awesome 6 圖示
- Google Fonts：Inter、Noto Sans TC

## 授權

© 2026 安根創新 AiGenValue. 版權所有.

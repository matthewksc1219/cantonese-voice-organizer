# 粵語聲記 Cantonese Voice Organizer（廣東話語音整理助手） v1.1.0

## 繁體中文
單檔離線 Web App（`index.html`），雙擊即開，唔使安裝、唔使開戶口。
- 第1步：錄音（MediaRecorder）／瀏覽器廣東話聽寫（zh-HK，視乎瀏覽器支援）／上載音檔播放／貼文字
- 第2步：揀用途——摘要（抽取關鍵句）、待辦（連日期）、會議紀錄（出席／決議／行動）、關鍵詞、完整整理；繁／簡／英輸出
- 第3步：朗讀、複製、分享、匯出 Markdown／TXT／CSV
- 進階：批量段落、範本庫、自訂詞彙、歷史搜尋、說話人標記、口語轉書面語
- 可選 AI Key（最多5個，免費優先推薦 Groq）：只存裝置、匯出剔除、費用自付；無 Key 本機功能照用
- 私隱：本機優先唔上傳；只有用戶主動撳 AI／測試連線先直連自己揀嘅供應商。一鍵清除全部本機資料。
- 加密備份／還原（v1.1.0）：歷史、自訂詞彙、設定以 AES-GCM-256＋PBKDF2-SHA256（600,000 次）加密成檔案換裝置還原；備份密碼最少 8 字元、永不儲存，AI Key 永不入備份；匯入自動辨認加密／舊明文，密碼唔啱唔改現有資料。CSV 匯出有公式注入防護。
- 誠實限制：瀏覽器聽寫準確度有限、部分 iPad Safari 唔支援；繁簡用常用字表；英文版無 Key 只轉標題唔扮翻譯；唔做分講者自動辨識（手動標記）。

## 简体中文
单档离线 Web App（`index.html`），双击即开，不用安装、不用开账户。
- 第1步：录音／浏览器广东话听写（zh-HK，视乎浏览器支援）／上传音档播放／贴文字
- 第2步：选用途——摘要、待办（连日期）、会议纪录、关键词、完整整理；繁／简／英输出
- 第3步：朗读、复制、分享、导出 Markdown／TXT／CSV
- 进阶：批量段落、范本库、自定义词汇、历史搜寻、说话人标记、口语转书面语
- 可选 AI Key（最多5个，免费优先）：只存装置、导出剔除、费用自付；无 Key 本机功能照用
- 隐私：本机优先不上传；一键清除。加密备份／还原（AES-GCM-256＋PBKDF2-SHA256 600,000 次，密码最少 8 字元永不储存，AI Key 永不入备份）；CSV 公式注入防护。诚实限制同繁体版。

## English
Single-file offline web app (`index.html`) — open it, no install, no account.
- Step 1: Record (MediaRecorder) / browser Cantonese dictation (zh-HK, browser-dependent) / upload audio / paste text
- Step 2: Summary (extractive), to-dos with dates, meeting minutes, keywords, full organize; Trad/Simp/English output
- Step 3: Read aloud, copy, share, export Markdown/TXT/CSV
- Advanced: batch paragraphs, templates, custom vocabulary, history search, speaker labels, colloquial→written
- Optional AI keys (max 5, free-first): device-only storage, excluded from exports, billed to you; local features work without a key
- Privacy: local-first, no upload; one-tap wipe. Encrypted backup/restore (AES-GCM-256 + PBKDF2-SHA256 600k, password min. 8 chars, never stored, AI keys never included); CSV formula-injection guard. Honest limits: dictation accuracy varies, some iPad Safari unsupported; English without a key converts headings only.

## 授權

MIT License 開源，冇廣告版、免費、任何人都可以用。見 [LICENSE](LICENSE)。

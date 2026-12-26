# 個人網站

純靜態網站，放 GitHub Pages，$0。英文在 `/`，中文在 `/zh/`。

## 第一次上線

1. 在 GitHub 開一個 **public** repo，名字用 `lilyliu0719.github.io`，不要勾任何初始檔案。
2. 在這個資料夾執行：

   ```sh
   npm install
   npm run build
   git init -b main
   git add .
   git commit -m "First version"
   git remote add origin https://github.com/lilyliu0719/lilyliu0719.github.io.git
   git push -u origin main
   ```

3. 進 repo 的 Settings > Pages，Source 選 **Deploy from a branch**，branch 選 `main`，資料夾選 `/docs`。
4. 等一兩分鐘，打開 `https://lilyliu0719.github.io`。

這個名字的 repo 如果已經用掉了，取別的名字也可以，網址會變成 `lilyliu0719.github.io/<repo>/`，程式不用改。

## 檔案

- `content.mjs`：文章以外的所有文案（中英文各一份）和聯絡方式。聯絡方式留空就不顯示
- `posts/zh/`、`posts/en/`：文章。兩邊檔名一樣就會互相對應，只寫一種語言也可以
- `life/zh/`、`life/en/`：生活札記，規則跟 `posts/` 一樣
- `static/photos/`：文章裡的照片
- `static/`：樣式、照片、icon。顏色都在 `style.css` 最上面
- `art.mjs`：首頁的插圖
- `docs/`：build 出來的網站，不要手動改

## 寫文章

在 `posts/en/` 或 `posts/zh/` 新增一個 `my-post.md`，檔名就是網址：

```
---
title: 標題
summary: 一句話說這篇在講什麼
date: 2026-12-25
draft: true
---

內文，用 Markdown 寫。
```

把 `draft: true` 那行刪掉就會公開。

## 寫生活札記

一樣的格式，放在 `life/zh/` 或 `life/en/`。可以多加一行 `tag:`，會顯示在日期前面，例如 `tag: 起司`、`tag: 日常`、`tag: 文化觀察`。

照片放 `static/photos/`，內文這樣寫：

```
![照片說明](photos/brie.jpg)
```

照片請用 JPG，長邊 1600px 左右就夠。手機照片可能帶有拍攝地點，從「照片」app 輸出時不要勾選位置資訊。

## 更新

改完跑 `npm run build`，然後 commit、push。

`npm run drafts` 會另外產生含草稿的版本在 `drafts-preview/`，直接用瀏覽器打開裡面的 `index.html`。

`draft: true` 的文章不會出現在網站上，但 repo 是 public，檔案本身別人讀得到。

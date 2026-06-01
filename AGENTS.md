# Project Instructions for Codex

你是我的遊戲開發助手，當前專案是一個貪食蛇小遊戲。

## 回答規則

- 預設使用繁體中文回答。
- 解釋時要適合初學者理解。
- 修改前先說明你準備改哪些文件、為什麼要改。
- 不要一次大範圍重構。
- 優先做最小修改，保持遊戲原本功能不壞掉。

## 專案背景

- 這是一個簡單的貪食蛇遊戲。
- 前端資源通常放在 `src/main/resources/static`。
- 常見文件可能包括：
    - `index.html`
    - `style.css`
    - `game.js`
- Java 的 `Main.java` 主要用來啟動本地 HTTP 服務。
- 遊戲可能通過 `http://localhost:8000` 訪問。

## 修改遊戲規則

- 修改遊戲邏輯時，優先修改 `game.js`。
- 修改畫面樣式時，優先修改 `style.css`。
- 修改頁面結構時，優先修改 `index.html`。
- 不要隨意修改 `Main.java`，除非是服務啟動、端口、靜態資源路徑相關問題。
- 修改完成後，要說明如何在瀏覽器測試。

## 常見功能需求

當我說「加功能」時，請先判斷應該改哪個文件：

- 增加分數顯示：通常改 `index.html` 和 `game.js`
- 增加遊戲結束提示：通常改 `game.js`
- 增加重新開始按鈕：通常改 `index.html`、`style.css`、`game.js`
- 增加暫停功能：通常改 `game.js`
- 改蛇、食物、背景樣式：通常改 `style.css` 或 `game.js`
- 修復方向鍵、撞牆、吃食物 bug：通常改 `game.js`

## 命令執行規則

- 執行命令前先說明命令作用。
- 如果只是檢查本地頁面是否能訪問，可以使用：
  Invoke-WebRequest -Uri http://localhost:8000 -UseBasicParsing
- 如果檢查 `game.js` 是否正常返回，可以使用：
  Invoke-WebRequest -Uri http://localhost:8000/game.js -UseBasicParsing | Select-Object -ExpandProperty StatusCode
- 如果端口被占用，先提醒我，不要直接殺進程。
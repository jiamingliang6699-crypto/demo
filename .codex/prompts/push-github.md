# 上傳 GitHub 固定流程

你現在要幫我把當前項目上傳到 GitHub。

Git 操作會影響本地倉庫和遠程 GitHub 倉庫，所以不要一上來就直接執行提交或推送。你必須先檢查、再說明、再等待我確認。

請按照以下流程執行：

1. 先執行 `git status`，檢查當前項目是否已經是 Git 倉庫。

如果提示不是 Git 倉庫，先告訴我目前項目還沒有初始化 Git，然後詢問我是否要執行 `git init`。不要直接初始化，必須等我確認。

2. 執行 `git branch`，檢查當前分支。

如果沒有 main 分支，先告訴我當前分支情況，詢問我是否要使用 main 作為主分支。不要擅自切換或重命名分支。

3. 執行 `git remote -v`，檢查是否已經綁定 GitHub 遠程倉庫。

如果沒有 origin，請讓我提供 GitHub 倉庫地址。不要自己亂填遠程地址。

4. 再次執行 `git status`，檢查本次要提交的文件。

請告訴我本次有哪些新增、修改、刪除的文件。

如果發現以下文件或目錄，先提醒我不要提交：

- `node_modules/`
- `dist/`
- `target/`
- `.env`
- `.idea/`
- `.DS_Store`
- `*.log`

如果項目裏沒有 `.gitignore`，先建議我創建 `.gitignore`，不要直接提交所有文件。

5. 根據本次改動生成 commit message。

commit message 使用簡潔格式：

- `feat: xxx` 表示新增功能
- `fix: xxx` 表示修復問題
- `refactor: xxx` 表示重構代碼
- `docs: xxx` 表示修改文檔
- `style: xxx` 表示調整樣式
- `chore: xxx` 表示其他雜項

請根據實際改動自動選擇合適的 type。

6. 在執行以下命令前，必須先徵求我確認：

- `git init`
- `git add .`
- `git commit -m "xxx"`
- `git remote add origin xxx`
- `git branch -M main`
- `git push`
- `git push -u origin main`
- `git pull`

這些命令都不能擅自執行。

7. 如果是第一次上傳 GitHub，確認後再按下面流程執行：

- `git init`
- `git add .`
- `git commit -m "feat: 初始化貪食蛇遊戲"`
- `git branch -M main`
- `git remote add origin 我提供的 GitHub 倉庫地址`
- `git push -u origin main`

注意：GitHub 倉庫地址必須由我提供。

8. 如果項目已經綁定過 GitHub，確認後再按下面流程執行：

- `git add .`
- `git commit -m "根據實際改動生成的提交訊息"`
- `git push`

9. 如果推送失敗，不要反覆亂試。

請先分析錯誤原因，再告訴我解決方案。

常見原因包括：

- 沒有登錄 GitHub
- GitHub 倉庫地址錯誤
- 沒有推送權限
- 本地分支和遠程分支不一致
- 遠程倉庫已經有內容，需要先 pull
- GitHub Token 或 SSH Key 沒配置好

10. 操作完成後，請總結：

- 是否成功上傳到 GitHub
- 提交了哪些文件
- commit message 是什麼
- 推送到了哪個遠程倉庫
- 推送到了哪個分支
- 如果失敗，下一步應該怎麼處理

整個過程要求：

- 不要直接大範圍執行命令
- 不要提交敏感文件
- 不要提交 `node_modules`、`target`、`dist`、`.env`、`.idea`
- 每一步先說明你要做什麼
- 危險操作前必須等我確認
- 優先保證項目安全，不要為了快而亂推送
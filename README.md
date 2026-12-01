**[访问学术主页 · Visit the live website](https://liu111111520.github.io/)**

# 刘炎林的学术主页 / Yanlin Liu’s Academic Homepage

原生 HTML、CSS 和 JavaScript 实现的双语静态站点。页面默认使用英文，标题栏可切换中文。

## 本地预览（开发维护）

下载或克隆仓库后，在本地项目根目录启动静态服务器。

```powershell
python -m http.server 8000 --bind 127.0.0.1
```

服务器启动后访问 `http://127.0.0.1:8000/`。

## 更新内容

- 在 `content.js` 的 `en` 和 `zh-CN` 中同步更新个人资料。
- 新增论文、专利或科研项目时，分别向两种语言下的 `publications`、`patents` 或 `projects` 数组追加条目。复制同类条目即可沿用原有版式。
- 修改姓名、当前院校或研究重点时，同步更新 `index.html` 的页面描述和无脚本简介。
- `site.js` 负责页面渲染与语言切换，`styles.css` 负责排版及响应式布局。

## GitHub Pages

使用名为 `<用户名>.github.io` 的公开仓库。在仓库的 **Settings → Pages** 中选择 **Deploy from a branch**，将发布源设为 **main / (root)**。根目录的 `.nojekyll` 让 GitHub Pages 直接发布静态文件。后续将更新推送到 `main` 即可触发发布。

提交前查看拟公开的文件与提交元数据。提交身份使用 GitHub **Settings → Emails** 提供的 noreply 地址，并将配置限制在本仓库。

参考 [GitHub Pages 发布源配置](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site)和 [GitHub 提交邮箱设置](https://docs.github.com/en/account-and-profile/how-tos/setting-up-and-managing-your-personal-account-on-github/managing-email-preferences/setting-your-commit-email-address)。

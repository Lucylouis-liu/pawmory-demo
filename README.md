# Pawmory Demo

这是一个用于演示的微信小程序基础框架，包含：

- app.json/app.js/app.wxss 基础配置
- pages/index：首页静态宠物花园背景、横向快捷组件、操作卡片与上拉加载
- mock/ 模拟接口与数据
- utils/request.js：封装的请求方法，支持 mock 切换
- 本地 dev server：server.js，提供静态 index.html（用于快速预览）

PR 标题：feat: 初始化微信小程序基础框架、mock 数据与本地 dev server

变更要点：新增 app.*、pages/index、mock/data、utils/request；新增 package.json（scripts: setup/npm install, dev/node server.js）、server.js 与 index.html；默认使用 mock 数据并已启动本地 dev server（http://localhost:8080）。

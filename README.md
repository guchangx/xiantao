# 仙桃教育 XianTao, Inc.

中英双语响应式静态网站。内容依据项目中的双语资料，使用品牌 Logo；资源中心和活动页因缺少资料而显示待完善页面。无需构建或安装依赖。

## 本地预览

在项目目录运行：

```powershell
python -m http.server 8000 --bind 127.0.0.1
```

打开 `http://127.0.0.1:8000/`。导航使用 `#/` 路由；英文通过 `?lang=en` 保留，例如 `http://127.0.0.1:8000/?lang=en#/services`。

## 咨询邮箱与上线检查

- 咨询邮箱在 `app.js` 顶部的 `CONTACT_EMAIL` 中配置。当前设置为 `xiantao647@gmail.com`，该地址会显示在页脚和联系页面。
- 咨询表单会在访客的邮件应用中生成发往该地址的草稿；访客须自行检查并发送。网站不直接提交或保存表单内容，也不保证访客已设置邮件应用。
- 顾问姓名、个人介绍和示例里程碑年份尚待核实，当前未作为事实展示；请在发布前核对业务描述、数据与联系信息。学校名单表示学生来源，并非录取结果或合作关系。

## 部署

将 `index.html`、`app.js`、`styles.css`、`xiantao_logo.jpg` 与 `assets` 文件夹上传到支持静态文件的托管服务，保留其相对位置，并将 `index.html` 设为入口。不要上传 Word 原始资料。网站使用 hash 路由，不需要服务器端路由配置。自定义域名和 HTTPS 在托管服务中配置。

## 图片

以下 Unsplash 图片仅为视觉示意，不代表仙桃教育的真实校园、学生或合作院校：

- `assets/graduation.jpg`：<https://images.unsplash.com/photo-1541339907198-e08756dedf3f>
- `assets/campus.jpg`：<https://images.unsplash.com/photo-1562774053-701939374585>
- `assets/library.jpg`：<https://images.unsplash.com/photo-1481627834876-b7833e8f5570>
- `assets/study.jpg`：<https://images.unsplash.com/photo-1434030216411-0b793f4b4173>

使用许可：<https://unsplash.com/license>。

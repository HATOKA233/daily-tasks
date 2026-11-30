# 每日任务 · 手机上传专用包（全部平铺，没有文件夹）

这个包专门给**手机浏览器上传 GitHub** 用：所有文件都在同一层，
不用拖文件夹（手机也拖不了）。CI 会自动把它们还原成 Capacitor 需要的
`www/css`、`www/js`、`www/icons` 结构，并现场生成安卓桌面图标。

## 操作步骤

1. 解压本 zip，**打开文件夹，把里面的文件全选**，在 GitHub 上传页点
   「选择您的文件」选中它们（不要选文件夹本身）。
2. 拉到底点绿色「提交更改」。
3. **必须补一个文件**：仓库 → Add file → Create new file
   - 文件名（完整照抄）：`.github/workflows/build-apk.yml`
   - 内容：把 `粘贴用-workflow.txt` 里的内容**全选复制粘贴**进去
   - 点 Commit changes
   > 手机上传工具会吞掉点开头的隐藏目录，所以这一步不能省。
   > 没有它，Actions 不会跑。
4. 提交后自动构建（也能 Actions → 构建安卓 APK → Run workflow），
   第一次约 5～10 分钟，绿 ✅ 后去 Releases → Assets → `daily-tasks.apk` 下载。
5. 小米安装时允许「安装未知来源应用」。

## 文件都是干嘛的

| 文件 | 作用 |
| --- | --- |
| `index.html` / `style.css` / `app.js` | 应用本体（亮画风 + 液态水面 + 重力） |
| `icon-192.png` / `icon-512.png` | PWA 图标，CI 会归位到 `www/icons/` |
| `manifest.webmanifest` / `sw.js` | 网页版用的清单与缓存，APK 里不注册但留着无妨 |
| `capacitor.config.json` / `package.json` | Capacitor 8.6.3 配置 |
| `debug.keystore` | 固定签名，保证以后改版能覆盖安装、数据不丢 |
| `make_android_icons.py` | CI 里现场生成 15 个安卓密度图标 |
| `粘贴用-workflow.txt` | 第 3 步要粘贴的内容（纯文本） |

## 注意

- **别改 `capacitor.config.json` 里的 `appId`**，改了会被当成另一个 App。
- 已经按旧包传过文件也没关系：把这个包的文件再传一遍覆盖同名即可，
  然后务必补 `.github/workflows/build-apk.yml`。
- 以后改界面就改根目录的 `index.html` / `style.css` / `app.js`，push 后自动出新包。

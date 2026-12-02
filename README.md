# 领克车型展厅 · LYNK & CO

独立、非官方、非商业的领克车型展示作品。参考 VibeFather「Used Car Dealership Website」公开 DESIGN.md，实现全新中文内容与交互；未使用其 Pro 模板源代码。

## 功能

- 覆盖领克中国官网车型导航中的 19 款车型，按官方车型页去重；包括 07 GT、900L、900 五座/六座、10 EM-P/EV/10+、09 系列、01、02 Hatchback、03/03+、05+、06、07 EM-P、08 EM-P、20。
- 首页首屏展示 07 GT；全部 19 款车型直接展示在首页和车型列表。
- 动力类型、SUV/轿车/旅行车/两厢车和车型关键词组合筛选，支持 07gt / 07 GT 搜索。
- 车型详情、外观/场景图库与官方车型页链接。
- 收藏车型，最多并排比较三个配置版本，支持同车系对比、只看差异和按配置分类查看。已选版本保存在当前浏览器，旧版对比清单可自动迁移。
- 支持按预算上限、座位数和 CLTC 纯电续航下限组合筛选，结果中可直接选择匹配版本加入对比。价格按页面标注的指导价、预售价或历史指导价计算。
- 对比页覆盖 19 款车、53 个配置版本。参数快照保存在 `specifications.json`，按车型官网路径区分同名车系。2026-12-02 核对了 18 款车的领克官方配置表，05+ 使用汽车之家 2022、2023 款历史配置。每列链接到对应来源，900L 使用官方预售价。
- 响应式布局、键盘操作、减少动态效果偏好支持。

## 本地运行

Node.js 22 或更新版本。

```sh
npm install
npm run dev
```

```sh
npm test
npm run build
npm run preview
```

技术栈：Vite 6、React 18、TypeScript、Tailwind CSS 3.4、Motion、Lucide。构建结果为 `dist/` 中的静态文件。代码文件集中在仓库根目录，`content.ts` 管理车型数据；`App.tsx` 管理页面与交互；`styles.css` 管理视觉与适配。

## GitHub → Vercel

在 Vercel 导入此 GitHub 仓库，生产分支使用 `main`，Root Directory 留空，Framework 使用 Vite，Build Command 为 `npm run build`，Output Directory 为 `dist`。无需环境变量。每次推送 main 自动发布生产版本。

## 数据与许可

资料整理日期：2026-11-27。车型名称、定位与图片参考领克中国官网，详细来源见 `ASSETS.md`。本站不提供实时报价或预约服务，购车权益、详细配置和试驾安排请以官方车型页为准。

VibeFather 公开设计规范为 CC BY-NC 4.0，保留页脚署名。商业使用需取得相应许可。车型品牌及官方图片的权利归原权利人，不随项目代码授权。本站与领克不存在官方隶属或授权关系。

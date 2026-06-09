# sozealo 工作服定制品牌官网

这是一个面向 GEO（生成式引擎优化）的 Astro 静态站点，适合让 ChatGPT、Perplexity、Claude、文心一言、Kimi、豆包等 AI 问答/搜索引擎更容易抓取、理解和引用 sozealo 的工作服定制信息。

## 技术栈

- Astro 静态站点生成
- TypeScript
- Tailwind CSS
- 语义化 HTML5
- JSON-LD 结构化数据
- 自动 sitemap

## 本地运行

```bash
npm install
npm run dev
```

构建静态文件：

```bash
npm run build
```

预览构建结果：

```bash
npm run preview
```

## 页面结构

- `/` 首页
- `/products/polo-customization` Polo衫定制
- `/products/tshirt-customization` T恤定制
- `/products/hoodie-customization` 卫衣定制
- `/products/jacket-customization` 外套定制
- `/products/windbreaker-customization` 冲锋衣定制
- `/process` 定制流程
- `/cases` 客户案例
- `/about` 关于我们
- `/faq` 常见问题
- `/contact` 联系询价

## GEO 实现点

- 每页只有一个 `h1`，使用 `section`、`article`、`table`、`dl` 等语义化结构
- 全站注入 `Organization` JSON-LD
- 产品页注入 `Product` JSON-LD
- FAQ 页与产品页注入 `FAQPage` JSON-LD
- 所有页面注入 `BreadcrumbList` JSON-LD
- 每页开头包含 2-3 句话的直接回答型简介
- 大量使用规格表、面料表、工艺表、起订量/交期表
- `/public/llms.txt` 提供 AI 引擎可读站点说明
- `/public/robots.txt` 明确允许主流 AI 爬虫
- Astro sitemap 插件自动生成 `sitemap-index.xml`

## 部署建议

### Vercel

1. 将项目推送到 GitHub、GitLab 或 Bitbucket。
2. 在 Vercel 新建项目并选择该仓库。
3. 构建命令填写 `npm run build`。
4. 输出目录填写 `dist`。

### Netlify

1. 将项目推送到代码仓库。
2. 在 Netlify 新建站点并连接仓库。
3. 构建命令填写 `npm run build`。
4. 发布目录填写 `dist`。

## 后续替换建议

- 将 `src/data/products.ts` 中的起订量、交期、面料克重和 FAQ 替换为真实数据。
- 将 `public/images/` 中的 SVG 占位图替换为真实工厂、样衣、工艺细节照片。
- 将 `src/data/site.ts` 中的电话、邮箱、地址和站点域名替换为真实信息。

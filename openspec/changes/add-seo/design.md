## Context

项目即将上线，需要添加基础 SEO 优化提升搜索引擎可见性。

技术栈约束：
- Vite 项目
- React SPA
- 部署到 GitHub Pages

## Goals / Non-Goals

**Goals:**
- HTML meta tags（title/description）
- 语义化 HTML 结构
- robots.txt 配置
- Open Graph tags
- Twitter Card tags

**Non-Goals:**
- Sitemap 生成
- 结构化数据
- Google Search Console

## Decisions

| 决策 | 选项 | 选择 | 理由 |
|------|------|------|------|
| Title 格式 | 固定 / 动态 | 固定品牌名 | 简单直接 |
| Description | 简短描述 / 详细 | 简短描述 | 适合搜索结果 |
| robots.txt | 允许 / 禁止 | 允许索引 | 需要被搜索到 |
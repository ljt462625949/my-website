## Context

项目当前是 Vite + React 模板的默认页面。需要替换为自定义的 Hero Section。

技术栈约束：
- React 19 + TypeScript
- Tailwind CSS v4
- 首屏加载 < 2 秒
- 支持 GitHub Pages 部署

## Goals / Non-Goals

**Goals:**
- 全屏 Hero Section 居中展示个人信息
- CSS 渐变 + Canvas 粒子背景
- 明亮/暗黑模式切换
- 响应式适配
- 性能优化（粒子降级）

**Non-Goals:**
- 动画效果（粒子除外）
- 导航栏
- 后端 API

## Decisions

| 决策 | 选项 | 选择 | 理由 |
|------|------|------|------|
| 粒子实现 | 第三方库 / Canvas / CSS | Canvas | 性能好，灵活，无依赖 |
| 主题存储 | localStorage / URL param / none | localStorage | 用户偏好持久化 |
| 粒子降级 | 设备检测 / 性能检测 / 始终启用 | 设备检测 | 移动端自动禁用粒子 |
| CTA 跳转 | hash 锚点 / 路由跳转 | hash 锚点 | 简单，与现有路由兼容 |

## Risks / Trade-offs

| 风险 | 缓解措施 |
|------|----------|
| Canvas 在低端设备卡顿 | 根据 `navigator.hardwareConcurrency` 动态调整粒子数量，移动端直接禁用 |
| 主题切换时粒子颜色不同步 | 粒子颜色从 CSS 变量读取，切换时重绘 |
| 首屏渲染阻塞 | 粒子初始化使用 `requestIdleCallback` 延迟执行 |
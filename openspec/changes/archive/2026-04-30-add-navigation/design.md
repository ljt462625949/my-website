## Context

项目已有 Hero Section，需要添加顶部导航栏增强导航能力。

技术栈约束：
- React 19 + TypeScript
- Tailwind CSS v4
- 现有 useTheme hook 可复用

## Goals / Non-Goals

**Goals:**
- 固定顶部导航栏
- 左侧品牌标识
- 右侧导航链接
- 平滑滚动导航
- 滚动时背景模糊效果

**Non-Goals:**
- 搜索功能
- 多级下拉菜单
- 用户登录注册

## Decisions

| 决策 | 选项 | 选择 | 理由 |
|------|------|------|------|
| 定位方式 | fixed / sticky | fixed | 始终固定在顶部，不受滚动影响 |
| 导航目标 | section id / hash | section id | 与现有 Hero/Projects section 配合 |
| 背景效果 | backdrop-blur / 纯色 | backdrop-blur | 现代感，支持透明背景 |

## Risks / Trade-offs

| 风险 | 缓解措施 |
|------|----------|
| 导航覆盖 Hero 内容 | Navbar 设置适当 z-index，Hero 内容有顶部 padding |
| 移动端占用空间 | 移动端响应式设计，文字缩小 |
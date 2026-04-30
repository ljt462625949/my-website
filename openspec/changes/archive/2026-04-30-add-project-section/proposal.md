## Why

为个人品牌站添加项目展示区，展示个人技术成果，增强网站的专业性和说服力，让访客能够快速了解我的技术能力和项目经验。

## What Changes

- 添加项目展示区（位于 Hero Section 下方）
- 卡片式布局展示项目
- 每个项目卡片包含：项目截图、项目名称、项目简介、GitHub 链接
- 至少展示 4 个项目
- 添加鼠标悬浮微特效
- 修改 Hero Section 的 CTA 按钮锚点，跳转到项目展示区

## Capabilities

### New Capabilities
- `project-section`: 项目展示区功能

### Modified Capabilities
- `hero-section`: 更新 CTA 按钮链接

## Impact

- 新增组件：`components/ProjectCard.tsx`, `components/ProjectSection.tsx`
- 修改：`components/Hero.tsx`（更新 CTA 按钮锚点）
- 无外部依赖新增
- 不影响现有导航栏和主题切换功能

## Out-of-Scope

- 项目详情页
- 项目搜索功能
## Why

为个人品牌站创建醒目的首屏展示，建立第一印象，引导用户了解个人身份和专业领域。

## What Changes

- 添加全屏 Hero Section 组件，展示名字、职业、个人介绍
- 添加动态粒子背景效果（CSS 渐变 + Canvas）
- 添加主题切换（明亮/暗黑模式）支持

## Capabilities

### New Capabilities
- `hero-section`: Hero 首屏展示功能
- `theme-toggle`: 明亮/暗黑模式切换功能

### Modified Capabilities

## Impact

- 新增组件：`Hero.tsx`、`ParticleBg.tsx`、`useTheme.ts`
- 修改：`App.tsx` 替换现有内容为新的 Hero 组件
- 无外部依赖新增
- 不影响现有功能（当前页面是 Vite 模板默认内容）

## Out-of-Scope

- 不做动画效果（粒子除外）
- 不做导航栏
- 不做后端 API
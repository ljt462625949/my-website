## Why

为个人品牌站添加顶部导航栏，提供清晰的内容导览和品牌标识，提升用户体验和网站可访问性。

## What Changes

- 添加固定顶部导航栏
- 左侧显示个人名字（logo）
- 右侧显示导航链接：首页、项目、联系我
- 点击链接平滑滚动到对应 section
- 滚动时导航栏添加背景模糊效果

## Capabilities

### New Capabilities
- `navigation-bar`: 顶部导航栏功能

### Modified Capabilities

## Impact

- 新增组件：`components/Navbar.tsx`
- 修改：`App.tsx` 添加 Navbar 组件
- 无外部依赖新增
- 不影响 Hero Section 现有功能

## Out-of-Scope

- 不做搜索
- 不做多级下拉菜单
- 不做用户登录和注册
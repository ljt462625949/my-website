## Phase 1: 基础架构

- [x] 1.1 创建 hooks/useTheme.ts 实现主题切换逻辑
- [x] 1.2 在 index.css 中定义明亮/暗黑主题的 CSS 变量

## Phase 2: Hero Section UI

- [x] 2.1 创建 components/Hero.tsx 组件，实现全屏布局和文字展示
- [x] 2.2 添加 CTA 按钮，实现平滑滚动到 #projects

## Phase 3: 粒子背景

- [x] 3.1 创建 components/ParticleBg.tsx 组件，实现 Canvas 粒子渲染
- [x] 3.2 添加设备检测逻辑，移动端禁用粒子
- [x] 3.3 同步主题切换时的粒子颜色

## Phase 4: 集成

- [x] 4.1 修改 App.tsx，替换现有内容为新的 Hero 组件
- [x] 4.2 测试主题切换和响应式布局
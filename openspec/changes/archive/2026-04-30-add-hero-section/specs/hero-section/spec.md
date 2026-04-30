## ADDED Requirements

### Requirement: Hero Section 全屏展示
Hero Section  SHALL 占据全屏高度，居中展示用户姓名、职业和一句话介绍。

#### Scenario: 桌面端正常展示
- **GIVEN** 用户在桌面浏览器打开网站
- **WHEN** 页面加载完成
- **THEN** Hero Section 占据完整视口高度，内容垂直水平居中

#### Scenario: 移动端响应式展示
- **GIVEN** 用户在移动端浏览器打开网站
- **WHEN** 页面加载完成
- **THEN** Hero Section 内容适配移动端屏幕尺寸，文字大小适当缩小

### Requirement: 动态粒子背景
Hero Section  SHALL 使用 CSS 渐变作为底色，叠加 Canvas 绘制的动态粒子效果。

#### Scenario: 桌面端显示粒子
- **GIVEN** 用户在桌面设备（非移动端）
- **WHEN** 页面加载完成
- **THEN** Canvas 粒子背景显示，粒子缓慢移动

#### Scenario: 移动端禁用粒子
- **GIVEN** 用户在移动端设备
- **WHEN** 页面加载完成
- **THEN** 仅显示 CSS 渐变背景，不渲染 Canvas 粒子

#### Scenario: 主题切换时粒子颜色更新
- **GIVEN** 用户点击主题切换按钮
- **WHEN** 主题从明亮切换为暗黑（或反之）
- **THEN** Canvas 粒子颜色同步更新为当前主题配色

### Requirement: CTA 按钮
Hero Section  SHALL 包含 CTA 按钮，点击后平滑滚动到项目区域。

#### Scenario: 点击 CTA 按钮
- **GIVEN** 用户点击 CTA 按钮
- **WHEN** 按钮被点击
- **THEN** 页面平滑滚动到项目区域（#projects）

#### Scenario: 项目区域不存在时
- **GIVEN** 页面上不存在 #projects 元素
- **WHEN** 用户点击 CTA 按钮
- **THEN** 按钮不执行任何操作，不报错
## ADDED Requirements

### Requirement: 项目展示区布局
项目展示区 SHALL 显示在 Hero Section 下方，采用卡片式布局。

#### Scenario: 项目展示区位置
- **GIVEN** 用户访问网站
- **WHEN** 页面加载完成
- **THEN** 项目展示区显示在 Hero Section 下方

#### Scenario: 卡片网格布局
- **GIVEN** 项目展示区渲染
- **WHEN** 屏幕宽度 >= 1024px
- **THEN** 显示 3 列卡片网格

#### Scenario: 移动端响应式布局
- **GIVEN** 用户在移动端设备
- **WHEN** 屏幕宽度 < 768px
- **THEN** 显示 1 列卡片布局

### Requirement: 项目卡片内容
每个项目卡片 SHALL 包含：项目截图、项目名称、项目简介、GitHub 链接。

#### Scenario: 显示项目截图
- **GIVEN** 项目卡片渲染
- **WHEN** 图片加载完成
- **THEN** 显示项目截图，保持 16:9 比例

#### Scenario: 显示项目名称
- **GIVEN** 项目卡片渲染
- **WHEN** 页面加载完成
- **THEN** 卡片中显示项目名称

#### Scenario: 显示项目简介
- **GIVEN** 项目卡片渲染
- **WHEN** 页面加载完成
- **THEN** 卡片中显示项目简介文字

#### Scenario: 显示 GitHub 链接
- **GIVEN** 项目卡片渲染
- **WHEN** 页面加载完成
- **THEN** 卡片中显示 GitHub 图标链接

### Requirement: 项目数量
项目展示区 SHALL 至少展示 4 个项目。

#### Scenario: 最少 4 个项目
- **GIVEN** 项目展示区渲染
- **WHEN** 页面加载完成
- **THEN** 至少显示 4 个项目卡片

### Requirement: 悬浮微特效
鼠标悬浮在卡片上时 SHALL 显示微特效。

#### Scenario: 鼠标悬浮缩放效果
- **GIVEN** 用户将鼠标悬停在卡片上
- **WHEN** 鼠标进入卡片区域
- **THEN** 卡片轻微放大（scale > 1）

#### Scenario: 鼠标悬浮阴影效果
- **GIVEN** 用户将鼠标悬停在卡片上
- **WHEN** 鼠标进入卡片区域
- **THEN** 卡片阴影加深

#### Scenario: 鼠标离开恢复原状
- **GIVEN** 用户将鼠标移开卡片
- **WHEN** 鼠标离开卡片区域
- **THEN** 卡片恢复原始状态

### Requirement: CTA 按钮锚点更新
Hero Section 的 CTA 按钮 SHALL 跳转到项目展示区。

#### Scenario: 点击 CTA 按钮
- **GIVEN** 用户点击 Hero Section 的 CTA 按钮
- **WHEN** 按钮被点击
- **THEN** 页面平滑滚动到项目展示区
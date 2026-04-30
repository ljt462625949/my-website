## ADDED Requirements

### Requirement: 关于我区域布局
关于我区域 SHALL 采用左右分栏布局（桌面端）。

#### Scenario: 桌面端左右分栏
- **GIVEN** 用户在桌面端访问
- **WHEN** 页面加载完成
- **THEN** 左侧显示照片，右侧显示简介文字

#### Scenario: 移动端垂直堆叠
- **GIVEN** 用户在移动端设备
- **WHEN** 屏幕宽度 < 768px
- **THEN** 照片和简介垂直堆叠显示

### Requirement: 照片展示
左侧 SHALL 展示个人照片。

#### Scenario: 显示个人照片
- **GIVEN** 关于我区域渲染
- **WHEN** 图片加载完成
- **THEN** 显示个人照片，保持适当比例

#### Scenario: 照片加载中
- **GIVEN** 照片正在加载
- **WHEN** 图片未加载完成
- **THEN** 显示占位背景

### Requirement: 个人简介
右侧 SHALL 展示 3 段个人简介文字。

#### Scenario: 显示简介文字
- **GIVEN** 关于我区域渲染
- **WHEN** 页面加载完成
- **THEN** 右侧显示 3 段简介文字

### Requirement: 品牌标签
下方 SHALL 展示品牌标签"惊涛空间"。

#### Scenario: 显示品牌标签
- **GIVEN** 关于我区域渲染
- **WHEN** 页面加载完成
- **THEN** 下方显示品牌标签文字
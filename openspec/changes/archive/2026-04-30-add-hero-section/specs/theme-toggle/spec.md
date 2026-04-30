## ADDED Requirements

### Requirement: 主题切换
系统 SHALL 支持明亮/暗黑模式切换，用户选择持久化到 localStorage。

#### Scenario: 首次访问，使用系统主题
- **GIVEN** 用户首次访问网站，无 localStorage 存储
- **WHEN** 页面加载
- **THEN** 使用系统偏好的主题（prefers-color-scheme）

#### Scenario: 用户切换主题
- **GIVEN** 用户点击主题切换按钮
- **WHEN** 按钮被点击
- **THEN** 主题在明亮/暗黑之间切换，选择保存到 localStorage

#### Scenario: 刷新页面保持主题
- **GIVEN** 用户之前已选择主题并保存
- **WHEN** 页面刷新
- **THEN** 恢复之前选择的主题

#### Scenario: localStorage 不可用
- **GIVEN** 浏览器禁用 localStorage
- **WHEN** 用户切换主题
- **THEN** 主题在当前会话有效，刷新后恢复系统主题
## ADDED Requirements

### Requirement: 导航栏固定顶部
导航栏 SHALL 固定在页面顶部，始终可见。

#### Scenario: 导航栏固定显示
- **GIVEN** 用户打开网站
- **WHEN** 页面加载完成
- **THEN** 导航栏固定在顶部，不随页面滚动移动

#### Scenario: 页面滚动时导航栏保持固定
- **GIVEN** 用户滚动页面
- **WHEN** 页面滚动超过 0px
- **THEN** 导航栏保持固定在顶部位置

### Requirement: 导航栏布局
导航栏左侧 SHALL 显示品牌标识，右侧显示导航链接。

#### Scenario: 显示品牌标识
- **GIVEN** 导航栏渲染
- **WHEN** 页面加载
- **THEN** 导航栏左侧显示 "惊涛erik" 文字

#### Scenario: 显示导航链接
- **GIVEN** 导航栏渲染
- **WHEN** 页面加载
- **THEN** 导航栏右侧显示：首页、项目、联系我

#### Scenario: 移动端响应式
- **GIVEN** 用户在移动端设备
- **WHEN** 屏幕宽度 < 768px
- **THEN** 导航链接字体适当缩小，保持水平排列

### Requirement: 平滑滚动导航
点击导航链接 SHALL 平滑滚动到对应 section。

#### Scenario: 点击首页链接
- **GIVEN** 用户点击 "首页" 链接
- **WHEN** 链接被点击
- **THEN** 页面平滑滚动到 Hero Section（页面顶部）

#### Scenario: 点击项目链接
- **GIVEN** 用户点击 "项目" 链接
- **WHEN** 链接被点击
- **THEN** 页面平滑滚动到 #projects section

#### Scenario: 点击联系我链接
- **GIVEN** 用户点击 "联系我" 链接
- **WHEN** 链接被点击
- **THEN** 页面平滑滚动到 #contact section（如果存在）

#### Scenario: 目标 section 不存在
- **GIVEN** 导航链接指向的 section 不存在
- **WHEN** 用户点击该链接
- **THEN** 页面不执行滚动，不报错

### Requirement: 背景模糊效果
滚动时导航栏 SHALL 添加背景模糊效果。

#### Scenario: 滚动时启用模糊
- **GIVEN** 用户向下滚动页面
- **WHEN** 页面滚动位置 > 0
- **THEN** 导航栏背景添加 backdrop-blur 模糊效果

#### Scenario: 页面在顶部时无模糊
- **GIVEN** 页面滚动位置为 0
- **WHEN** 页面初始加载或滚动回顶部
- **THEN** 导航栏背景保持透明或半透明，无模糊效果
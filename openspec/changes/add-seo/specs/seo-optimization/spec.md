## ADDED Requirements

### Requirement: HTML Meta Tags
页面 SHALL 设置正确的 title 和 description meta tags。

#### Scenario: 设置页面标题
- **GIVEN** 用户访问网站
- **WHEN** 页面加载
- **THEN** HTML title 显示为 "惊涛erik - Full-Stack Developer"

#### Scenario: 设置页面描述
- **GIVEN** 搜索引擎爬虫访问
- **WHEN** 页面加载
- **THEN** meta description 包含个人简介

### Requirement: 语义化 HTML
页面 SHALL 使用语义化 HTML 标签。

#### Scenario: 使用 header 标签
- **GIVEN** 页面渲染
- **WHEN** 导航栏渲染
- **THEN** 导航栏使用 `<header>` 标签包裹

#### Scenario: 使用 nav 标签
- **GIVEN** 页面渲染
- **WHEN** 导航链接渲染
- **THEN** 导航链接使用 `<nav>` 标签包裹

#### Scenario: 使用 main 标签
- **GIVEN** 页面渲染
- **WHEN** 主内容渲染
- **THEN** 主内容使用 `<main>` 标签包裹

#### Scenario: 使用 section 标签
- **GIVEN** 页面渲染
- **WHEN** 各区域渲染
- **THEN** 各区域使用 `<section>` 标签包裹

#### Scenario: 使用 footer 标签
- **GIVEN** 页面渲染
- **WHEN** 页脚渲染
- **THEN** 页脚使用 `<footer>` 标签包裹

### Requirement: robots.txt
网站 SHALL 提供 robots.txt 允许爬虫索引。

#### Scenario: robots.txt 存在
- **GIVEN** 爬虫访问网站
- **WHEN** 请求 robots.txt
- **THEN** 返回允许 Google 索引的配置

#### Scenario: 允许爬虫索引
- **GIVEN** robots.txt 被读取
- **WHEN** 爬虫解析配置
- **THEN** 允许爬虫索引所有页面
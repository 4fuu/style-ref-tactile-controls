# Tactile UI

[![License: MITNC-1.0](https://img.shields.io/badge/License-MITNC--1.0-red.svg)](LICENSE)

一套可复用的轻拟物 Web 设计系统：底面和正文保持平整，成组区域共用一次顶部柔光，输入是浅槽，只有可按的部件才凸起。仓库既是设计系统本身（令牌、样式、脚本），也是用这套系统搭出来的展示站——设计规范、组件与页面模板。

![Tactile UI 首页](examples/media/home-desktop.jpg)

<p align="center">
  <a href="examples/media/interaction.mp4"><strong>▶ 交互演示（MP4，20 秒）</strong></a><br>
  列表筛选、空状态与设置表单校验；不涉及按钮点击。
</p>

## 三个部分

| 页面 | 内容 |
| --- | --- |
| [设计规范](foundations.html) | 色彩、字体、间距与圆角、五层材质、光向、表面实感 `--r`、动效、无障碍，以及什么时候不用拟物。每条规则都配可见样本。 |
| [组件](components.html) | 导航、内容展示、数据、表单、操作、反馈六类共 24 个示例；可操作、可看状态、可一键复制当前示例的真实 HTML。 |
| [页面模板](templates.html) | 内容详情页、列表与筛选页、设置表单页；用真实组件拼成，支持桌面 / 平板 / 手机宽度切换，筛选与表单校验可实际操作（演示不提交数据）。 |

![设计规范](examples/media/foundations.jpg)

## 组件清单（24）

- **导航**：顶部导航、面包屑、标签页、分页
- **内容展示**：卡片、列表、标签与徽章
- **数据**：数据表、统计数值、进度条
- **表单**：输入框、搜索框、下拉选择、单选与复选、分段选择、开关、步进器、滑杆
- **操作**：玻璃按钮、文字与图标按钮、键面面板
- **反馈**：提示条、空状态、加载状态

![组件页](examples/media/components.jpg)

## 页面模板

三个模板都放在可切换宽度的预览框中，内部用容器查询重排；把 `.tpl` 放进任何容器都会按容器宽度自适应。

![页面模板](examples/media/templates.jpg)

<p align="center">
  <img src="examples/media/home-mobile.jpg" width="300" alt="Tactile UI 首页手机宽度">
</p>

## 材质与组件要点

- **五层材质**：底面 L0、面板 L1、凹槽 L2、凸起 L3、浮层 L4。光只有一盏，从上方来；刻线是一暗一亮两条 1px。
- **凸起只给可按部件**：玻璃按钮（ember / porcelain / graphite / cobalt，40 / 50 / 62px）与键面按键。卡片、列表、表格保持平整。
- **键面材质**：整组共用一道渐变、一暗一亮的刻线、渐变图标、压印标签、4px 纹理与顶部柔光；`--r` 从 0（平整）到 1（写实）统一调节，只影响键面面板。
- **表单**：输入是浅凹的槽，聚焦时边线转余烬色；选择是键面或浅凹槽里的小键；错误用边线与行内文案表达。
- **动效**：120 / 180 / 280ms 三档，两条曲线；`prefers-reduced-motion` 下全部关闭。
- 完整规则见 [STYLE.md](STYLE.md)。

## 文件

```
index.html            首页：三类成果与材质层级
foundations.html      设计规范
components.html       24 个组件示例
templates.html        3 个页面模板
assets/fonts/         Inter variable（拉丁）
css/tactile.css       令牌、基础样式、玻璃按钮
css/keyed.css         键面面板、分段、步进、开关、实感滑杆
css/components.css    通用轻组件
css/site.css          展示站自身的页头、首页、文档布局与模板预览
js/tactile.js         图标 sprite、复制结构、所有交互
examples/media/       截图与交互演示
STYLE.md              设计规范全文
```

## 快速开始

没有构建步骤，没有运行时依赖。

```html
<link rel="stylesheet" href="css/tactile.css">
<link rel="stylesheet" href="css/keyed.css">
<link rel="stylesheet" href="css/components.css">
<script src="js/tactile.js" defer></script>

<button type="button" class="tac-btn tac-btn--ember">
  <span class="tac-btn__label">保存更改</span>
  <span class="tac-btn__badge">
    <svg class="ic" aria-hidden="true"><use href="#i-check"/></svg>
  </span>
</button>
```

图标由 `js/tactile.js` 注入的内联 sprite 提供，使用 `<use href="#i-…">` 引用。`components.html` 中每个示例右上角的「复制结构」会复制该示例当前的 HTML。

## 本地预览

```bash
python3 -m http.server 8080
```

打开 `http://localhost:8080/`。在线版本发布在 GitHub Pages：<https://4fuu.github.io/style-ref-tactile-controls/>。

## 交互与无障碍

- 所有控件是原生 `button` / `a` / `input` / `select` / `textarea`；开关用 `role="switch"` + `aria-checked`，分段用 `aria-pressed`，进度条用 `role="progressbar"`，动态状态用 `aria-live`。
- 标签页支持方向键与 Home / End；滑杆与表面实感滑杆支持方向键与 Home / End；键面按键与玻璃按钮支持 Enter / Space。
- 焦点环 2px 余烬色；选中态统一使用「压进表面」的表达。
- 展示站自身的交互：标签页、分段选择、步进器、开关、滑杆、键面按键、分页、搜索示例、列表筛选（含空状态与清除）、设置表单校验、预览宽度切换、复制结构、目录滚动高亮。

## 许可

[MITNC-1.0](LICENSE)

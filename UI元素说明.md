# 东坡行迹 · 界面元素说明

> 本文记录单页应用 `su-shi-map` 的全部界面元素，给出「口语名 → 技术命名（CSS class / id）→ 数据来源」的对照。

---

## 总体布局

界面分五大块：

1. **顶部标题栏**（`.top`）——品牌 + 体裁筛选
2. **地图主区**（`.stage`）——底图 + 图钉 + 行迹线
3. **底部作品栏**（`.dock`）——作品卡片横排
4. **详情弹窗**（`.panel`）——右侧册页，展示单篇作品
5. **时间轴**（`.tl`）——底部，控制年份推进

另有**卷首弹窗**（`.modal`）为独立浮层。

数据来源只有两个文件：
- `data/route.js` → `SUSHI_PLACES`（地点）、`SUSHI_ROUTE`（行程段）、`SUSHI_EVENTS`（大事件）
- `data/works.js` → `SUSHI_WORKS`（119 篇作品）

---

## 一、顶部标题栏（`.top`）

| 元素 | 界面叫法 | 技术命名 | 说明 |
|---|---|---|---|
| 主标题 | 「东坡行迹」 | `.brand-cn` | 品牌中文名 |
| 副标题 | 「雪泥鸿爪 · 1037—1101」 | `.brand-en` | 年份区间 |
| 体裁筛选 | 「全部/词/诗/文/尺牍」 | `.chip`（按钮，`data-g` 存体裁值） | 点选过滤作品 |
| 卷首入口 | 「卷首」 | `.head-note`（`#btnNote`，赭金字 + 虚线胶囊边框，与灰字实线的体裁 chip 区分） | 位于题名与年份右侧，打开卷首弹窗 |

体裁色（`GC`，用于方章/图钉/标记）：
- 词 `#9E3B32`（朱红）｜诗 `#33636B`（青）｜文 `#4A423A`（墨褐）｜尺牍 `#6B6655`（灰褐）
- 功能强调色 `--accent: #A98A4E`（赭金），与体裁色区分

---

## 二、地图主区（`.stage`）

| 元素 | 界面叫法 | 技术命名 | 说明 |
|---|---|---|---|
| 底图 | 禹迹图拓本 | `#chart`（`<img>`） | 3200×3276 高清底图 |
| 行迹线 | 苏轼行迹路线 | `#routes`（`<svg>` + `<polyline>`） | 已走过=实线 4px，未走过=虚线 2.5px |
| 图钉/节点 | 地点圆点 | `.pin`（`#pins` 内动态生成） | 26 个地点，颜色按体裁（`--dot-c`） |
| 地名标签 | 图钉旁地名 | `.pin .lbl`（含篇数 `<i>`） | 如「黄州」「儋州」 |
| 悬停提示 | 鼠标悬停卡片 | `.tip`（`#tip`） | 该地篇数 + 题名 + 名句 |
| 缩放条 | 放大/缩小/复位 | `.zoombar`（`#zin`/`#zout`/`#zfit`） | 三个按钮 |
| 噪点层 | 古纸纹理 | `.grain` | 装饰性噪点 |
| 外框 | 页面装饰边框 | `.frame` | 一圈细边框 |

**视图状态** `view = { s, tx, ty, min, max }`：
- `s` 缩放比例，1.0 = 原图 1:1 像素
- `min` = fit 的 0.82 倍，`max` = 1.25（锚定原图像素，非屏幕倍率）

---

## 三、底部作品栏（`.dock`）

| 元素 | 界面叫法 | 技术命名 | 说明 |
|---|---|---|---|
| 栏标题 | 「1101 年及此前所作」 | `.dock-hd`（`#dockY` + `#dockN`） | 年份 + 篇数统计 |
| 作品卡片 | 当年作品大卡片 | `.card`（`.card-t` 题名 / `.card-f` 名句 / `.card-d` 方章） | 172px 宽 |
| 作品窄条 | 往年作品小卡片 | `.strip`（`.strip-t` / `.strip-d`） | 76px 宽，min-height 74px |
| 年份分隔 | 竖排年份 | `.dock-yr` | 如竖排「1064」 |
| 仅看此地 | 地点筛选 | `.clear`（`#dockClear`） | 点选某地点后出现 |

卡片结构差异：
- `.card`（当年）＝题名 + 名句 + 方章
- `.strip`（往年）＝题名 + 方章（不显示名句，已设 min-height 对齐）

---

## 四、详情弹窗（`.panel`，右侧册页）

| 元素 | 界面叫法 | 技术命名 | 说明 |
|---|---|---|---|
| 体裁方章 | 「词/诗/文/牍」小方块 | `.p-seal`（`#pSeal`） | 颜色对应体裁 |
| 标题 | 作品名（短） | `.p-title`（`#pTitle`） | 用 `label` 短标题 |
| 副题 | 完整原题 | `.p-sub`（`#pSub`） | 仅 label≠title 时显示 |
| 元信息 | 日期 · 年龄 · 地点 | `.p-meta`（`#pMeta`） | 如「嘉祐二年 · 22 岁 · 汴京」 |
| 名句 | 引文块 | `.p-famous`（`#pFamous`） | 左侧竖线 + 「名句」 |
| 页签 | 全文/译文/注释/背景 | `.p-tabs`（`#pTabs`） | 4 个标签 |
| 正文 | 作品内容 | `.p-body`（`#pBody`） | 按页签切换 |
| 篇末注 | 备注/存异说 | `.p-foot`（`#pFoot`） | `w.note` 字段 |
| 关闭 | × | `.panel-close`（`#btnClose`） | |

正文渲染（`paintTab`）按体裁分路：
- 文/尺牍 → `.para` 段落
- 词/诗 → `.ln` 单行（`——` 开头则为 `.part` 分部标记）

---

## 五、时间轴（`.tl`，底部）

| 元素 | 界面叫法 | 技术命名 | 说明 |
|---|---|---|---|
| 播放按钮 | ▶ / ❚❚ | `.play`（`#btnPlay`） | 自动播放，全程约 20 秒 |
| 当前年份 | 「1101 年 · 66 岁 · 常州」 | `.tl-now`（`#tlYear`/`#tlAge`/`#tlWhere`） | |
| 提示文字 | 操作提示 | `.tl-hint` | |
| 轴轨道 | 横线 | `.axis` | top 62px（时间轴高 100px） |
| 进度填充 | 已走过的亮线 | `.axis-fill`（`#axisFill`） | |
| 年份刻度 | 关键年份数字 | `.tk`（`#ticks` 内） | `KEY_YEARS` 15 个关键节点，差 ≤2 年者上下交错 |
| 作品标记 | 轴上的小竖线 | `.mk`（`#marks` 内） | 每个作品一条，按体裁色 |
| 事件标签 | 「进士及第」等 | `.ev`（`#events` 内） | 6 个大事件，差 ≤3 年者上下交错 |
| 指针 | 红色竖线 + 圆点 | `.needle`（`#needle`） | 当前年份指示 |

关键年份 `KEY_YEARS`（人生重大转折 + 有篇目）：
1037 生 / 1057 进士 / 1061 初仕 / 1072 通判杭州 / 1074 知密州 / 1079 乌台 / 1080 贬黄州 / 1082 赤壁创作 / 1084 离黄州 / 1089 再知杭州 / 1091 翰林学士 / 1094 贬惠州 / 1097 贬儋州 / 1100 北归 / 1101 卒

---

## 六、卷首弹窗（`.modal`）

| 元素 | 界面叫法 | 技术命名 | 说明 |
|---|---|---|---|
| 卷首说明 | 弹窗内容 | `.modal-in`（`#modal`） | 引子（`.lead`，稍大字号）＋ 名字由来 / 缘起 / 底图 / 收录 / 用法 / 结语 六节，小标题赭金加粗 |

---

## 命名规律速记

| 前缀/类名 | 含义 | 数据来源 |
|---|---|---|
| `.pin` | 地点图钉（place） | `SUSHI_PLACES` |
| `.card` / `.strip` | 作品卡片（work） | `SUSHI_WORKS` |
| `.seal` / `-d` | 体裁方章 | `GC[genre]` 着色 |
| `#routes` polyline | 行迹线 | `SUSHI_ROUTE` |
| `.panel` + `p-` 前缀 | 详情弹窗内部元素 | 单篇 `w` |
| `.tl` + `tk/mk/ev/needle` | 时间轴刻度/标记/事件/指针 | `KEY_YEARS` / `SUSHI_WORKS` / `SUSHI_EVENTS` |

**一句话记忆**：顶栏筛选 → 地图（底图+图钉+行迹线）→ 底部作品栏（卡片）→ 详情弹窗（册页）→ 时间轴（刻度/标记/指针），数据全来自 `route.js` 与 `works.js` 两个文件。

---

# 附：技术册 · 非界面要素

> 界面元素（上一部分）讲「长什么样、叫什么、从哪来」；这一部分讲「怎么动起来」——数据层、状态、视图变换、核心算法、交互手势、性能优化。两部分合起来即完整技术册。

---

## 一、数据层（两个文件，只读）

### 1. `data/route.js` —— 地点与行程

三个全局常量：

| 常量 | 结构 | 字段 | 用途 |
|---|---|---|---|
| `SUSHI_PLACES` | 对象（26 个 key） | `ancient` 古地名 / `modern` 今地名 / `lng`·`lat` 经纬度（仅注释）/ `mapPos:[x,y]` 底图百分比坐标 | 地点锚定 |
| `SUSHI_ROUTE` | 数组（24 段） | `y` 年份 / `p` 地点 key / `e` 事件文字 | 行迹线 + 当前所在地 |
| `SUSHI_EVENTS` | 数组（6 个） | `y` 年份 / `t` 事件文字 | 时间轴朱砂大事记 |

关键约定：`mapPos` 是坐标的单一来源，以《禹迹图》3200×3276 拓本上可见地名逐字锚定；图上无字的小地名按邻近州府推算。`lng/lat` 仅作注释，不参与投影换算（早期实现过 GEO 线性投影，现已移除，仅作 mapPos 兜底）。

### 2. `data/works.js` —— 119 篇作品

单篇 11 字段：

| 字段 | 含义 | 备注 |
|---|---|---|
| `id` | 唯一键 | 形如 `hzy-…`、`fengxiang-…` |
| `title` | 完整原题 | 长度不限 |
| `label` | 短标题 | 卡片/悬停用，≤13 字 |
| `genre` | 体裁 | 词/诗/文/尺牍 |
| `year` | 系年 | 公元年 |
| `date` | 精确纪年文字 | 如「嘉祐六年（1061）冬」 |
| `p` | 地点 key | 指向 `SUSHI_PLACES` |
| `famous` | 名句数组 | `famous[0]` 用于卡片/悬停 |
| `text` | 原文行数组 | 诗/词每句一行；文分段 |
| `translation` | 白话译文 | 单段字符串或分段数组（文/尺牍分段，词/诗单段） |
| `notes` | 注释数组 | `[词条, 解释]` 二元组 |
| `background` | 背景/题解 | |
| `note` | 篇末注 | 存异说、节选说明 |

体裁计数：词 38 · 诗 33 · 文 31 · 尺牍 17。

---

## 二、全局常量与状态

### 常量

| 常量 | 值 | 含义 |
|---|---|---|
| `Y0` / `Y1` | 1037 / 1101 | 时间范围端点 |
| `SPAN` | 64 | 时间跨度（Y1−Y0） |
| `IMG_W` / `IMG_H` | 3200 / 3276 | 底图原图像素 |
| `GC` | 体裁色对象 | 词/诗/文/尺牍 四色 |
| `--accent` | `#A98A4E` 赭金 | 功能强调色（区别于体裁色） |
| `KEY_YEARS` | 15 个数组 | 时间轴关键刻度年份 |

### `state` 对象（单例，8 字段）

```javascript
state = {
  year,     // 当前年份（时间轴指针位置）
  genre,    // 体裁筛选：all | 词 | 诗 | 文 | 尺牍
  sel,      // 当前选中作品 id
  tab,      // 详情弹窗当前页签
  place,    // 当前「仅看此地」的地点 key（null 为不限）
  dragging, // 是否正在拖动地图
  playing   // 是否正在自动播放
}
```

`year` 与 `genre` 两个字段是触发整体重渲染的输入；其余字段只影响局部 UI。

---

## 三、视图变换（地图坐标系）

### 核心对象 `view = { s, tx, ty, min, max }`

- `s` 缩放比例，`s = 1` 即原图 1:1 像素
- `tx` / `ty` 平移偏移（像素）
- `min` = fit 的 0.82 倍（缩小下限，可看行迹全貌）
- `max` = 1.25（放大上限，锚定**原图像素**而非 fit 倍率）

### 关键函数

| 函数 | 职责 |
|---|---|
| `fit()` | 初始适配：按 stage 尺寸算 fit 比例，居中底图，确定 min/max |
| `clampView()` | 边界钳制：图大于视口时 `tx∈[w-图宽,0]`、`ty∈[h-图高,0]`，四边都可拖到且不露白；图小于视口时居中固定；另含 NaN 自愈兜底 |
| `applyView()` | 把 `view` 写到 `#world` 的 `transform: translate() scale()`，并触发 `layoutPinsGeo()` |
| `zoomAt(cx, cy, k, defer)` | 以屏幕点 `(cx,cy)` 为锚缩放 `k` 倍，缩放后钳制 |
| `scheduleView()` | rAF 节流包装：高频事件合并到每帧一次 `applyView` |

投影公式（图钉屏幕坐标）：
```
screenX = view.tx + (mapPos.x/100) × IMG_W × view.s
screenY = view.ty + (mapPos.y/100) × IMG_H × view.s
```

---

## 四、核心算法

| 函数 | 算法 | 说明 |
|---|---|---|
| `yearPct(y)` | `(y − Y0) / SPAN × 100` | 年份 → 时间轴百分比 |
| `worksAt(k)` | 按 `year ≤ state.year` 且体裁匹配分组到地点，组内按年升序 | **带缓存**，key = `year|genre` |
| `visibleWorks()` | `year ≤ 当前年` 且体裁匹配且地点匹配 | 底部 dock 的可见集 |
| `currentPlace(y)` | 在 `SUSHI_ROUTE` 里取 `y ≤ 参数` 的最后一段 | 当前所在地点 |
| `layoutPinsGeo()` | 只算图钉坐标（纯几何） | 每帧（拖动/缩放）调用 |
| `layoutPinsState()` | 更新图钉篇数/显隐/颜色 | 仅 year/genre 变化时调用 |
| `drawRoutes()` | 按年份把行程段切「已走实线/未走虚线」 | 时间轴推进时重画 |
| `setYear(y)` | 年份钳制到 [Y0,Y1]，更新指针/进度/当前地，触发重渲染 | 播放与点击共用 |
| `dockCard(w, big)` | 生成当年大卡片 `.card` 或往年窄条 `.strip` | |

**图钉着色规则**：筛选档直接取该体裁色；「全部」档取该地当前时间点最新一篇的体裁色（`list[list.length-1]`）。

**行迹线规则**：`SUSHI_ROUTE` 每段按 `y ≤ state.year` 分 past（实线 `#7A6A55` 4px、opacity .82）/ fut（虚线 `#A08C6A` 2.5px、opacity .45）。

---

## 五、交互手势

| 交互 | 绑定对象 | 实现 |
|---|---|---|
| 拖动地图 | `.stage` pointer 事件 | pointerdown 记录起点 → pointermove 平移 `view.tx/ty` → `scheduleView` |
| 滚轮缩放 | `.stage` wheel | `zoomAt(e.offsetX, e.offsetY, 倍率, defer)` |
| 双指缩放 | touch pinch（如实现） | 同上锚点缩放逻辑 |
| 缩放条 | `#zin/#zout/#zfit` | 固定倍率缩放 / `fit()` 复位 |
| 图钉悬停 | `.pin` mouseenter/leave | `showTip(k)` 显示 `.tip`，140ms 延迟隐藏 |
| 图钉点击 | `.pin` click | `pickPlace(k)`：切换「仅看此地」，单篇则直接打开 |
| 作品卡片点击 | `.card/.strip` click | `selectWork(id, pan)`：打开详情 + 地图缓动平移到该地 |
| dock 横向拖动 | `#dockList` mousedown/move/up | 自实现横向拖拽 + 滚轮横向滚动，`dockMoved` 防误触点击 |
| 播放 | `#btnPlay` | 计时器推进 `setYear`，全程约 20 秒 |

**防误触**：dock 拖动位移 >4px 记为 `dockMoved`，click 时若 `dockMoved` 则跳过 `selectWork`。

---

## 六、性能优化

| 手段 | 针对问题 | 做法 |
|---|---|---|
| `worksAt` 缓存 | 拖动每帧 26 次 filter+sort | key = `year|genre`，不变则复用 `_wsCache` |
| `scheduleView` rAF 节流 | 高频 pointermove/wheel 每事件重算 | 合并到每帧一次 `applyView` |
| `layoutPinsGeo` / `layoutPinsState` 拆分 | 每帧重算图钉篇数/颜色 | 几何每帧、状态仅 year/genre 变化时更新 |
| `stageSize` 缓存 | 每帧读 clientWidth/Height 触发布局 | 缓存 `_stageSize`，尺寸变化时 `refreshStageSize` |
| `non-scaling-stroke`（如用于 SVG） | 缩放时线宽随倍率变化 | 线宽保持屏幕像素 |
| `min-height:0` | flex 子项 `min-height:auto` 导致 overflow 失效 | 详情弹窗 `.panel-in` 设 `min-height:0`，`.panel` 设 `overflow:hidden` |

---

## 七、数据流总览

```
SUSHI_PLACES ──┐
SUSHI_ROUTE  ──┼─→ PLACES 构建（mapPos→百分比）→ 图钉/行迹线/当前地
SUSHI_EVENTS  ─┘
SUSHI_WORKS ────→ worksAt 缓存 → 图钉篇数/颜色 · dock 卡片 · 时间轴标记

用户输入（年/体裁/地点/选中）
        │
        ▼
    state 更新 → 触发 setYear / renderDock / renderMarks / drawRoutes / layoutPins
        │
        ▼
   applyView（rAF 节流）→ 写 transform → 重算图钉几何
```

**数据流主线**：全部显示归结到 `state.year`（时间）与 `state.genre`（体裁）两个字段；地图对应「位置」，时间轴对应「时间」，作品栏与详情弹窗对应「作品内容」。

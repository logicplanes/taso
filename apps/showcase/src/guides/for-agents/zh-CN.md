---
title: 面向智能体
description: 智能体如何使用本组件库构建界面。编写界面代码之前请先阅读。
---

# 面向智能体的 Taso

智能体如何使用 `@logicplanes/taso` 构建界面。编写界面代码之前请先阅读。本文件随软件包发布（`node_modules/@logicplanes/taso/AGENTS.md`），也是页面 [taso-ui.com/for-agents](https://taso-ui.com/for-agents)。

## 在项目中加载

让智能体每次处理界面时都阅读这些规则，在它读取的文件中加入一行：

- **`CLAUDE.md`：**

  ```
  @node_modules/@logicplanes/taso/AGENTS.md
  ```

- **`AGENTS.md`：**

  ```
  Before writing interface code, read node_modules/@logicplanes/taso/AGENTS.md and follow it.
  ```

## Taso 是什么，不是什么

Taso 只包含每个应用都需要的单个部件：按钮、输入框、菜单、对话框、表格、图表。它不包含页面布局、成品界面，也不包含任何与具体产品相关的内容。只有您的应用才需要的东西，例如应用框架、设置页面或事物的命名方式，请在应用中用这些部件搭建。

## 设计基础

组件背后的设计系统，位于 `node_modules/@logicplanes/taso/foundations/`。按手头的工作阅读对应文件：

| 文件                           | 何时阅读                         |
| ------------------------------ | -------------------------------- |
| `foundations/tokens.md`        | 编写任何类名时：只存在令牌值     |
| `foundations/color.md`         | 选择表面、文字角色或状态色时     |
| `foundations/typography.md`    | 排版文字、数字、ID 或代码时      |
| `foundations/shape.md`         | 选择圆角、嵌套表面时             |
| `foundations/elevation.md`     | 绘制线条、描边环或凸起表面时     |
| `foundations/layout.md`        | 在页面上放置任何内容时：统一边距 |
| `foundations/motion.md`        | 添加动画或显示加载时             |
| `foundations/icons.md`         | 放置图标时                       |
| `foundations/writing.md`       | 编写标签、消息、空状态或错误时   |
| `foundations/accessibility.md` | 构建任何可交互内容时             |
| `foundations/psychology.md`    | 审查界面时：27 条感知规则        |

## 机器可读

- `node_modules/@logicplanes/taso/ai/component-registry.md`：每个组件的导入方式、属性、类型、默认值和变体，由类型生成。JSON 版本位于 `ai/component-registry.json`。
- `node_modules/@logicplanes/taso/ai/component-guides.md`：每个组件的用途、键盘操作、无障碍、推荐与禁忌，以及每个示例的代码。首次使用某个组件前请阅读其章节。
- `node_modules/@logicplanes/taso/ai/tokens.md`：每个令牌值，包括浅色和深色。`ai/icons.md`：图标词汇表。
- [taso-ui.com/llms.txt](https://taso-ui.com/llms.txt)：这些规则和每个组件的纯文本版本。
- [taso-ui.com/components.json](https://taso-ui.com/components.json)：在线版注册表。
- taso-ui.com 上的每个组件页面都有**复制页面**，可将其复制为 Markdown。

## 设置

使用 Tailwind CSS v4 时，在应用的样式表中：

```css
@import "tailwindcss";
@import "@logicplanes/taso/tailwind.css";
```

不使用 Tailwind 时，导入一次 `@logicplanes/taso/styles.css`。然后包裹一次应用：

```tsx
import { ThemeProvider, TooltipProvider, Toaster } from "@logicplanes/taso";

export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <ThemeProvider>
      <TooltipProvider>
        {children}
        <Toaster />
      </TooltipProvider>
    </ThemeProvider>
  );
}
```

在手机上（手指操作，且屏幕窄于 640px，或横放时低于 480px），菜单、选择框和弹出框从屏幕底部出现；使用 `<ThemeProvider sheetsOnPhone={false}>` 可让它们留在按钮旁边。只有手机才需要的样式使用变体 `phone`，绝不使用 `max-sm:`，因为电脑上的小窗口也会命中它。

## 规则

1. **组合，绝不重画。** 组件库中已有的部件就直接使用。只有您的应用才需要的内容，请在应用中用这些部件和令牌搭建。
2. **`className` 只用于布局**：外边距、宽度、网格位置、弹性布局。绝不在组件上设置颜色、圆角、阴影、字体或内边距；请使用其属性和变体。
3. **只存在令牌值。** `bg-panel`、`text-fg-secondary`、`h-36`、`rounded-pill`。没有 `bg-blue-500`、没有 `p-7`、没有任意值、没有 `dark:`。
4. **将输入框包在 `Field` 中**（或为其设置 `label`），以提供标签、提示和错误。没有标签或 `aria-label` 的输入框就是缺陷。
5. **每个视图只有一个主要按钮。** 其余均为 secondary 或 ghost。
6. **不使用装饰性卡片和装饰性图标。** 内容直接放在面板上；空状态和对话框用文字表达。空页面或空侧边面板可以在文字上方以小尺寸显示该位置自己的图标（`Empty icon`），绝不使用其他图标；区块或卡片用一行安静的文字说明（`Empty size="compact"`）。
7. **颜色只用于数据和状态**，状态始终配有文字。
8. **使用格式化函数**：金额、大数字、时长和日期在组件中使用 `useFormatters()`，这样在服务器上也会跟随最近的 `LocaleProvider`；在 React 之外使用 `@logicplanes/taso/format`。金额始终是精确的十进制字符串。
9. **使用图标词汇表**：`icons.key`、`icons.project`，绝不按外观挑选图标。
10. **文案遵循统一语气**：句首大写，按钮以动词开头，不用感叹号或表情符号，错误提示要说明下一步该做什么。
11. **留出空间。** 让页面保持疏朗：组件自带间距，不要用额外的包裹层、边框或标题塞满界面。元素更少，每个都清晰。
12. **每页一条边。** 每个带边界的元素，从按钮到选项卡的底色，都从 24px 页边距（手机上 16px）开始，元素内的文字再向内 12px（`foundations/layout.md`）。不要用负外边距把组件拉进页边距。

## 哪个组件用于哪项工作

| 工作                           | 使用                                                                                                                                      |
| ------------------------------ | ----------------------------------------------------------------------------------------------------------------------------------------- |
| 网站或应用的导航               | `Sidebar` 放在 `Sidebar.Provider` 中；页面标题栏中的 `Sidebar.Trigger` 在小窗口中打开它                                                   |
| 用于阅读和比较的行与列         | `Table` 搭配 `aria-label`，数字使用 `align="end"`；排序、选择和超长列表由应用自行实现                                                     |
| 表格或图表上方的筛选           | `Toolbar` 搭配 `Toolbar.Search` 和 `Select`；已设置的筛选条件是 `filters` 中带 `onRemove` 的 `Tag`；排序用 `end`，添加行的操作用 `action` |
| 在 2–4 个视图中选择            | `Segmented`；页面视图和同一事物的各部分：`Tabs variant="pill"`                                                                            |
| 从许多选项中选一个             | `Select`；可搜索：`Combobox`                                                                                                              |
| 可以对某个事物执行的操作       | 三个点后面的 `Menu`，无法撤销的操作放在最后并使用 `variant="danger"`                                                                      |
| 少量设置或小表单               | 按钮旁的 `Popover`，带 `title`；其按钮放入 `footer`，表单设置 `trapFocus`                                                                 |
| 确认不可撤销的操作             | `AlertDialog`；删除：`tone="danger"`，内容较多的事物再加 `confirmText`；未保存就离开：`tone="leave"`                                      |
| 页面上方的简短表单             | `Dialog` 搭配 `submitLabel`、`onSubmit` 和 `blockedReason`：它会绘制“取消”和操作按钮，并说明缺少什么。只供阅读的对话框没有按钮            |
| 在页面旁显示某个事物的更多内容 | `Sheet`                                                                                                                                   |
| 每次打开都是全新状态的对话框   | 用 `DialogScope` 包裹保存其状态的组件                                                                                                     |
| 用键盘前往任何位置             | `CommandPalette`                                                                                                                          |
| 操作后的反馈                   | `toast()`，可撤销的操作带“撤销”；页面打开期间一直成立的信息：`Banner`                                                                     |
| 一个词、一句话、一个数字       | `Text`：名称和值用 `body`，其下一行用 `small` 加 `tone="secondary"`，单行用 `truncate`；标题用 `as="h2"` 和标题字号                       |
| 让某个事物与众不同的词         | `Badge`，用 `hint` 说明原因；每一行都有的状态：`Status`，一切正常时用 `neutral`；数量或版本：`Text variant="small"`，绝不用徽章           |
| 某物属于谁或由谁完成           | `Avatar`：人为圆形，其余为方形；在名称旁使用 `decorative`                                                                                 |
| 可按下、切换或移除的事物       | `Tag`：能响应按下时（`onClick`、`pressed`、`onRemove`）有描边环，仅作展示时为填充；用 `hint` 说明原因                                     |
| 某个事物的各项信息             | `KeyValue`                                                                                                                                |
| 句子中的名称或命令             | `Code`；带`反引号`的消息：`CodeText`。单独出现在列表或表格中的值：`Text mono`；用于复制：`CopyButton`、`CodeBlock`                        |
| 通向别处的文字                 | `Link`：在句中保持默认，单独一行用 `action`，列表或表格中的名称用 `standalone`，页脚用 `quiet`；句中的操作：`Button variant="link"`       |
| 要按下的按键                   | 所属按钮、菜单项或工具提示的 `shortcut`；其他位置用 `Kbd` 搭配 `keys`                                                                     |
| 仍在加载的内容                 | `Skeleton`，形状与即将出现的内容一致，文字已知时用 `text`；图表用 `loading` 绘制自己的骨架                                                |
| 正在进行、结果未知的事情       | `Loader` 搭配 `label`；单独位于页面或区域中时用 `size="lg"` 加 `hideLabel`。按钮、输入框和横幅用 `loading` 自行显示                       |
| 限额用了多少                   | `Meter`                                                                                                                                   |
| 暂时没有内容可显示             | `Empty` 搭配一个操作；在区块或卡片中用一行，`size="compact"`，操作放在标题所在行                                                          |

## 一个视图

```tsx
import { Badge, Button, Table, Text, Toolbar, icons } from "@logicplanes/taso";

export function Keys({ keys }: { keys: { id: string; name: string; owner: string; expiring: boolean }[] }) {
  return (
    <section aria-labelledby="keys" className="flex flex-col gap-16 px-gutter py-24">
      <Text as="h1" id="keys" variant="title-lg">
        Keys
      </Text>
      <Toolbar
        aria-label="Filter keys"
        action={
          <Button variant="primary" size="sm" leadingIcon={icons.add}>
            Create key
          </Button>
        }
      >
        <Toolbar.Search aria-label="Search keys" placeholder="Search keys" />
      </Toolbar>
      <Table aria-label="Keys">
        <Table.Head>
          <Table.Row>
            <Table.HeaderCell>Name</Table.HeaderCell>
            <Table.HeaderCell>Owner</Table.HeaderCell>
          </Table.Row>
        </Table.Head>
        <Table.Body>
          {keys.map((key) => (
            <Table.Row key={key.id}>
              <Table.Cell>
                {key.name} {key.expiring && <Badge tone="warning">Expiring</Badge>}
              </Table.Cell>
              <Table.Cell>{key.owner}</Table.Cell>
            </Table.Row>
          ))}
        </Table.Body>
      </Table>
    </section>
  );
}
```

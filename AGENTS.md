# GitLab 工作台 · 界面改动约定

1. 修改界面前阅读 PRODUCT.md 和 DESIGN.md。先明确当前对象、主要动作和返回路径，再选择最相近的现有样板。
2. 复用 src/common.js、src/labels.js 及已有主题变量。新增通用样式限定在 `.glw`，不污染 DSH。禁止为单个页面复制另一套标签、按钮或分页逻辑。新组件若没有现有样板，同步记录到 DESIGN.md 的组件表及构建清单。
3. 列表筛选只读，提交 GitLab 变更需确认。新增控件应有键盘路径、可访问名称和可恢复错误态。保留深浅主题、窄侧栏和主工作区支持。
4. 新交互增加行为测试。运行 `node build.mjs`、`node --test --test-isolation=none`、`git diff --check`；分发时运行 `python package.py`。修改源码后重新构建，不手工修改 client.js。
5. 按 DESIGN.md 的交付检查表记录已验证和未验证项。未获用户许可不操作窗口、截图或启停插件，不把单元测试说成实机验收。只在本地提交，不推送。
6. 涉及前后端协议时，检查旧后端兼容性和实际注册的能力，更新补丁版本；将离线包解压后设置 `GLW_PACKAGE_ROOT` 指向包含 package.json 的目录，复跑 `node --test --test-isolation=none test/picker-integration.test.js`。分开记录源码、分发包和运行实例的结果。未验证实际操作闭环时标记为待验收，不宣称可用。
7. 1.2 工作台按 doc/PRODUCT-NEXT.md 的 AC01–AC13 和 doc/PRODUCT-REVIEW-1.1.1.md 的问题场景验收；视觉和操作对照 doc/UI-DESIGN.md、doc/WORKSPACE-PREVIEW.html、doc/ui/ 以及 doc/MOTION.md。原型仅提供参考，不复制示例数据，不删除未在原型展示的现有功能。项目管理保留统计和明细下钻。更新 doc/ACCEPTANCE-1.2.md 时标清证据、环境和待测项目。
8. 入口页、选择页、空态和失败态与主页面同标准交付。必须从无项目上下文走查入口，禁止「标题 + 孤立输入框 + 原始字段按钮堆叠」。项目选择复用 SelectProject / ProjectChoice，核对目标、范围、同名区分、键盘、返回、重试及窄栏布局；缺一项须修复或列明未验收。
9. 布局按真实内容验收，不以原型列数写死网格。交付看板前检查「只有两列、一列为空、另一列超长」和窄侧栏，禁止虚占列、等高空白及单控件逐行堆叠。空列保留合法拖放，计数区分未完成与真实零值。

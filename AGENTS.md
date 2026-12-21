# GitLab 工作台 · 界面改动约定

1. 修改界面前阅读 PRODUCT.md 和 DESIGN.md。先明确当前对象、主要动作和返回路径，再选择最相近的现有样板。
2. 复用 src/common.js、src/labels.js 及已有主题变量。新增通用样式限定在 `.glw`，不污染 DSH。禁止为单个页面复制另一套标签、按钮或分页逻辑。新组件若没有现有样板，同步记录到 DESIGN.md 的组件表及构建清单。
3. 列表筛选只读，提交 GitLab 变更需确认。新增控件应有键盘路径、可访问名称和可恢复错误态。保留深浅主题、窄侧栏和主工作区支持。
4. 新交互增加行为测试。运行 `node build.mjs`、`node --test --test-isolation=none`、`git diff --check`；分发时运行 `python package.py`。修改源码后重新构建，不手工修改 client.js。
5. 按 DESIGN.md 的交付检查表记录已验证和未验证项。未获用户许可不操作窗口、截图或启停插件，不把单元测试说成实机验收。只在本地提交，不推送。
6. 涉及前后端协议时，检查旧后端兼容性和实际注册的能力，更新补丁版本；将离线包解压后设置 `GLW_PACKAGE_ROOT` 指向包含 package.json 的目录，复跑 `node --test --test-isolation=none test/picker-integration.test.js`。分开记录源码、分发包和运行实例的结果。未验证实际操作闭环时标记为待验收，不宣称可用。

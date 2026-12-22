# GitLab 工作台 1.2 验收记录

## 1.2.2 看板自适应 · 2026-12-21

- Windows，Node.js 24.22.3。构建、差异检查通过，173 项测试通过，无跳过。`test/board-next.test.js` 检查看板不固定占四格、空列收窄、卡片自动排布和窄屏规则，并覆盖分页计数、默认筛选。布局规则检查不是渲染测试。
- `GitLab-Workspace-1.2.2-Windows.zip` SHA-256 `e01e09e91af854a7814bc65d2304e53e7ec8702cd6e6a650266754c5d5530ed2`。解压后客户端语法通过，宿主入口与 Windows 目录选择器无界面集成 2/2 通过。
- 未操作运行实例。实机复核：从两个分组、30 条开放议题、关闭列无记录开始，检查横向空间、列头对齐、空列拖放预览及取消。翻页后检查关闭列出现记录时重新分配空间；切换分组、折叠、清空风险和个人条件后核对固定条件。分别在 360、820、1280 px 与超宽主区检查深浅主题、键盘和长标题。

## 1.2.1 项目选择页 · 2026-12-21

- Windows，Node.js 24.22.3。构建通过，171 项测试通过、零跳过。`test/navigation.test.js` 覆盖范围互斥、命名空间查询、分页与清空、同名项目、缺失字段及三个去向。静态复核共用入口、窄栏规则和主题变量。
- 离线包 `GitLab-Workspace-1.2.1-Windows.zip`，SHA-256 `350ff10181ce9a0d57441b969047c9660cf554dfaefd978ffe9bb5930ab9c150`。解压后客户端语法通过、宿主集成 2/2 通过。后两项验证的是桥接及原生目录选择器，不是项目选择页的视觉效果。
- 运行实例未更新、未操作窗口。待从无项目上下文进入看板、合并请求和新建 Issue，在 360/820/1280px 及深浅主题下核对搜索、同名长路径、Tab 与回车、Esc、范围恢复、空态及翻页重试。用户提供的旧页截图仅用于定位问题，不作为新版验收结果。

## 1.2.0 基线

2026-12-21，Windows，Node.js 24.22.3，分支 `feature/personal-project-workspace`。结论：源码自动化和离线包检查通过；运行实例存在版本不匹配提示，未放行实机验收。没有推送、切换插件或向 GitLab 写入。

## 三层证据

- 源码：`node build.mjs` 后设置 `GLW_TEST_DPAPI=1`，执行 `node --test --test-isolation=none`，169 通过，0 失败，0 跳过。`git diff --check` 和 `git diff --cached --check` 通过。项目管理保留开放 Issue、开放 MR、近 7 天失败流水线、里程碑、成员五项统计和下钻，另设合并队列、风险、负载与报告；历史失败次数不等于当前受阻对象数。
- 分发包：`python package.py` 校验 15 个文件与源文件逐字节一致。`GitLab-Workspace-1.2.0-Windows.zip` SHA-256：`78733dd5d780742b9c2dd31113e640783e316c2e1c91638f857ebbfc3182f868`。解压到独立目录，设置 `GLW_PACKAGE_ROOT` 为解压后的 `GitLab-Workspace`，客户端 `node --check` 通过；运行 `node --test --test-isolation=none test/picker-integration.test.js`，2/2 通过（入口、桥接与预检注册；Windows COM 无界面初始化和目录解析）。不是实际弹窗选取测试。
- 运行实例：DSH 0.3.0-rc.2，只读检查发现会话头部 `gitlab-workspace-version` 提示。未确认该实例前后端均加载了 1.2.0。由操作者更新完整包并重启宿主后先复核版本与能力，再测试；不能只替换前端或以桥接模拟代替实际会话。

## 场景与证据

以下为自动化覆盖的行为，不是用户界面实测。测试路径相对 `test/`，各项实机状态均为待验收。复现条件见 `PRODUCT-NEXT.md` §7。

| 编号 | 已检查的行为 | 测试文件 |
| --- | --- | --- |
| AC01 | 同号议题按项目区分，完成和撤销只影响本地计划 | plan.test.js |
| AC02 | 单绑定恢复，多绑定先选择，查询失败不新建 | resume.test.js |
| AC03 | 指派超时先读回，只补缺失步骤；拒绝后仍可继续开发 | resume.test.js |
| AC04 | 分类与流程分开，仅移除已确认的阶段标签 | board-next.test.js、ai-next.test.js |
| AC05 | 关闭与重开预览、并发变更、拒绝、回包丢失不重复提交；抓手与键盘路径分离 | board-next.test.js、issues.test.js |
| AC06 | 默认引用、显式关单、同分支开放 MR 查重和丢失响应核对 | resume.test.js、merge-next.test.js |
| AC07 | 当前提交与历史失败分离，不可读项可重试 | home-next.test.js、decision.test.js、manage.test.js |
| AC08 | 区分可合并、待维护者、批准不足和证据缺失 | decision.test.js、manage.test.js |
| AC09 | SHA、权限或关单清单变化中止；仅引用时分别读回 MR 与 Issue | merge-next.test.js、ai-next.test.js |
| AC10 | 保留查询和看板实例，切换作用域释放旧上下文 | navigation.test.js、board-next.test.js |
| AC11 | 两项合并待验证仍为 6/10；下钻四条开放项，版本与议题逾期分开 | manage.test.js、decision.test.js |
| AC12 | 存量阻塞独立于报告时间窗，保留缺口及来源定位信息 | reports.test.js |
| AC13 | 只读、过期、换账号及取消确认不放行写入；重新授权不重放 | auth.test.js、auth-next.test.js、navigation.test.js、ai-next.test.js |

## 实机交接清单

1. 用两个测试项目和开发者、评审人、维护者、只读账号逐条复跑 AC01–13。记录入口、预览、GitLab 实际变化、分支和会话数、返回位置。优先检查旧后端降级、原会话恢复、授权过期、批准与关单规则、断网重试、AI 不可用时的手工路径。
2. 对照 `PRODUCT-REVIEW-1.1.1.md`、`UI-DESIGN.md`、`WORKSPACE-PREVIEW.html`、`ui/` 和 `MOTION.md`，检查主区及侧栏 360/820/1280 px、深浅主题、键盘焦点和 Escape、卡片拖动与取消、返回滚动位置、减少动态效果及空白/错误/加载状态。逐项点击五项统计，核对范围、数量、明细和返回路径。
3. 实测 Windows 记住登录、原生选目录及取消、WSL 仓库预检与绑定。用 200 条 Issue、50 条 MR、同一 MR 六次失败后通过的样本记录首屏时间、请求数、滚动响应与重试；当前无实测性能结论。

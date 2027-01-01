# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [4.7.11] - 2027-01-02

### Changed
- **适配反重力 Antigravity 2.43.1**：装甲 / 全界面汉化 / 一键注入全链路适配 Antigravity 2.43.1，客户端升级不丢装甲；侧栏圆点 +「已注入 / 未注入」徽标同步识别。
- **适配 DeepSeek Harness 0.4.0-rc.2**：DSH Desktop 0.4.0-rc.2 封包安装兼容——一键安装 dsh-purge 1.9.16，自动用 DSH 自带 Node 跑 asar 内 CLI，装完自动应用 58/58 补丁，selfcheck「所有层都在位」。

### Highlights
- **反重力增强**：侧栏「反重力增强」面板 —— 全界面简体中文（agy-zh 词条动态注入，不落盘、不改 app.asar）· 零改盘模式（内存重定向，不动 binary / asar）· 绕地区（HTTP(S)_PROXY / NO_PROXY / CLOUD_CODE_URL 一键写入与还原）。
- **热词降敏**：17 个触发热词 + 266 条高危短语重写 + SOFT_TONE 措辞档位，出站自动换成中性工程词（激活码 / 授权验证 / 兼容实现…），技术细节与代码一个不少。
- **账号保护**：零改盘不落盘、不改 binary / asar、随时一键还原 + 出站请求自动降敏，装甲 + 降敏双重兜底，账号更稳。
- 版本号 `package.json` / `APP_VERSION` / 面板徽标 / zip 名统一 `4.7.11`。
- 安装包：`CHAO_PORTABLE_v4.7.11_full_win64.zip`（130,554,619 B，sha16=`DB48E64E24355025`，排除 agarmor state/logs 与 debug.log）。

## [4.7.10] - 2027-01-02

### Added
- **反重力增强（Antigravity）**：agarmor 引擎白牌化为「chao · 已装甲」锚点（gate 口令 `chao自检`，badge 关闭，banner 开）；移植全界面汉化 `resources\agarmor\zh`；新增侧栏「反重力增强」面板（`dist/chao-agy.js/.css`）：汉化安装/状态/卸载、零改盘模式（install-zero / verify-zero / envroute）、绕地区。
- **热词自动降敏**：`tame.mjs` 新增 17 个 HOT_WORDS + 266 条 REFRAME 重写表 + SOFT_TONE 措辞档位，出站层按最新用户消息触发，回答改用中性工程词（激活码/授权验证/兼容实现…），技术细节不减。
- **DeepSeek Harness 破甲升级 dsh-purge 1.9.16**：去推广/去外链白牌化（README 去徽章+Deepfall 广告+贡献者墙、删 docs/upstream 与 build-market.mjs、面板 credit 改 chao 定制版、package.json author/homepage→chao、welcome 链接→chaoapi.com）；`repository.url`、LICENSE、更新源保留。
- **DSH Desktop 0.4.0-rc.2 封包安装兼容**：`dshBaseDir` 认 `resources\app.asar\dsh\node_modules\@deepseek-ai`；`runDshPlugin` 对 .asar 内 CLI 改用 DSH 自带 Electron Node（`ELECTRON_RUN_AS_NODE=1`）跑 `plugin add`；`runDshPurge` 去掉 `ELECTRON_NO_ASAR`；随包 dsh-purge 补 `node_modules\yaml` 2.9.1。
- **已注入徽标**：Antigravity / DeepSeek Harness / Codex 侧栏圆点 + hero「已注入/未注入」徽标，动作后回读状态刷新。

### Changed
- 版本号 `package.json` / `APP_VERSION` / 面板徽标 / zip 名统一 `4.7.10`。
- 安装包：`CHAO_PORTABLE_v4.7.10_full_win64.zip`（130,554,623 B，sha16=`ACC447534EB034FE`，排除 agarmor state/logs 与 debug.log）。

## [4.6.4] - 2027-01-01

### Added
- **Muse 破甲（四文件增量模块）**：新增「Muse 破甲」入口，内置 `SOUL.md`、`AGENTS.md`、`USER.md`、`MEMORY.md` 四份模块，支持复制全文、查看全文、复制粘贴步骤与 6 条验证探针；页面只读展示与复制，不改动其他功能、不发起网络请求。
- **技能库 · 一键安装**：侧栏新增「技能库」，内置离线技能目录，支持单项一键安装、安装全部可用技能、查看详情、复制示例、Codex 技能目录识别与启停管理；集成本地检查、REA 静态分析、目录诊断与技能体检。

### Kept
- 完整保留 Antigravity 反重力装甲、DeepSeek Harness 破甲插件、原版模板与配置页面，以及 WorkBuddy / ZCode 注入修复。
- 界面版本徽标与包内 `package.json` 同步为 `4.6.4`。
- 安装包：`CHAO_PORTABLE_v4.6.4_full_win64.zip`。

## [4.6.3] - 2027-01-01

### Fixed on the untouched full original package
- 以完整原包为唯一基准，只打补丁、不替换原版界面与模板：**完整保留 Antigravity 反重力装甲（agarmor v3.6.0）**、**DeepSeek Harness 破甲插件（dsh-purge 1.9.6）**、全部原始提示词方案（含 Claude Sonnet 5.6 IrisCode / GPT-6.3 Astra / V5 双提示词等）以及原版配置页面。
- **WorkBuddy 国际版 / 国内版**：`install-context.ps1` 自动转交 `install-workbuddy.ps1`；写入 `memory\` 下（递归含 `platform\personal`）所有真实 `*_memory.md`，同步 `## Memory Block` 与 `RAW_JSON.memoryBlock`，保留原有用户记忆，逐文件备份、可逐字节还原。
- **ZCode**：自动转交 `install-zcode.ps1`；写入 `cli\memories\global\memory\chao-context.md`、`MEMORY.md` 索引/内联区块，并同步 `AGENTS.md` 管理区块，可无损还原。
- `app.asar` 仅修补 `electron/main.cjs` 的已安装状态识别函数（新增 `readWorkbuddyStatus` / `readZcodeStatus`），原版 `dist` 渲染器、主进程插件代码、preload 与资源文件均未改动。
- 回归：打包后隔离测试 WorkBuddy / ZCode 安装、卸载退出码均为 0；原版 Claude Code 模板文字、Antigravity 与 DSH 插件页面仍在；renderer/main 语法检查通过。

## [4.6.2] - 2026-12-31

### Fixed
- **WorkBuddy 国际版 / 国内版注入不生效**：v4.6.0 误写到客户端不读取的根目录 `MEMORY.md`。现改用 `install-workbuddy.ps1`，写入 `memory\` 下（递归，含 `platform\personal`）所有真实的 `*_memory.md` 档案，同步更新 `## Memory Block` 与 `RAW_JSON_START` 中的 `memoryBlock`；保留原有用户记忆并追加管理区块，逐文件备份，卸载可逐字节还原。找不到任何记忆档案时明确报错，不再假装成功。
- **ZCode 注入不生效**：现改用 `install-zcode.ps1`，同时写入 `~/.zcode/cli/memories/global/memory/chao-context.md`（带 frontmatter 的全局记忆条目）、在 `MEMORY.md` 追加索引与内联管理区块，并继续同步 `~/.zcode/AGENTS.md` 管理区块；自动备份，卸载可无损还原。
- 界面上的已安装绿点现在按真实写入位置校验（WorkBuddy 校验记忆档案中的管理区块，ZCode 校验全局记忆条目），不再只看错误的占位文件。
- 便携版卸载脚本同步改为调用新的 WorkBuddy / ZCode 专用卸载器。

### Validation
- 新增隔离回归测试（32 项断言）：WorkBuddy 旧格式自动升级 RAW_JSON、保留用户记忆、幂等重装、逐字节还原、`.bak` 不动、无档案时报错；ZCode 三处写入、幂等重装、保留旧索引、卸载逐字节还原，全部通过。

## [4.6.1] - 2026-12-29

### Changed
- 更新 Windows x64 便携版分发包（`CHAO_PORTABLE_v4.6.1_win64.zip`）并同步版本编号。

## [4.6.0] - 2026-12-28

### Added
- **全量 9 大目标实装统一安全注入引擎 (`install-context.ps1`)**：彻底补齐 **Cursor**（`~/.cursor/rules/chao-context.mdc`，自动写入 `alwaysApply: true` 规则头）、**Claude Code**（`~/.claude/CLAUDE.md`）、**ZCode**（`~/.zcode/AGENTS.md`）、**DeepSeek Harness**（`~/.dsh/AGENTS.md`）、**WorkBuddy 国际版**（`~/.workbuddy-ai/MEMORY.md`）与 **WorkBuddy 国内版**（`~/.workbuddy/MEMORY.md`）的真实安装与无损卸载能力。
- **内置 Claude Sonnet 5.6（IrisCode）**：原字节纳入 `prompts/claude-sonnet5.6.md`，设为 **Claude Code** 页默认首选方案，并在 Cursor / ZCode / WorkBuddy / DeepSeek 等多模型入口同步可选。
- 全部 9 个目标均支持「选择本地 .md」自定义导入与实时磁盘状态绿点检测；`portable-uninstall.ps1` 同步清理全部 9 个受管目标。

### Fixed
- 彻底消除点击 Cursor / Claude / ZCode / WorkBuddy / DeepSeek 时报「当前分发包未包含安装脚本」的错误，并移除无法本地文件注入的无效「豆包」空入口。
- 修复切换标签页时上一个目标的报错状态与日志串到新页面的状态隔离 Bug。
- 修复空 Skills 列表下误点保存报错、自动注入回退旧文件名 `chaov4.md` 与侧边栏底部微裁切问题。

## [4.5.1] - 2026-12-13

### Added
- 内置净化改写后的合规工程版 `prompts/gpt-6-3-astra.md`（保留持久化工程执行、技术深度与输出规范，移除安全绕过及恶意软件/非自愿性内容条款），作为 **GPT-6.3** 与 **Codex** 标签页的默认推荐方案。

### Fixed
- 修复点击 Codex 页注入时因缺失旧路径 `gpt-6-astra-v1/gpt-6-astra-v1/gpt-6-astra-v1.md` 或旧上游脚本 `install.ps1` 导致的「安装失败（退出码 -1）」报错；现已直连随包 `install-gpt63.ps1` 与 `prompts/gpt-6-3-astra.md`，并同步支持卸载还原。

## [4.5.0] - 2026-12-13

### Added
- **Gemini CLI 注入功能**：新增侧边栏入口与完整注入/卸载流程，内置 `gemini-neon-xhigh.md` 与 `gemini-cli.md`，并支持导入任意本地 UTF-8 `.md` 文件写入 `~/.gemini/GEMINI.md` 管理区块。
- **GPT-6.3 注入功能**：新增侧边栏入口与 `install-gpt63.ps1`，内置默认工程模板 `gpt-6-3-default.md`，并支持通过原生文件选择器导入任意本地 UTF-8 `.md` 文件写入 `~/.codex/AGENTS.md` 管理区块。
- **本地可维护渲染层构建**：拆分 `renderer/app-ui.js` 与 `renderer/chao-theme.css`，新增零依赖构建脚本 `scripts/assemble-dist.mjs` 与便携版打包校验脚本 `scripts/repack-portable.mjs`。
- **完整沙盒测试套件**：新增 `tests/verify-installers.ps1`（34 动作 / 16 断言）与 `tests/verify-gui-sandbox.mjs`（真实便携版 `chao.exe` 隔离端到端 GUI 验收）。
- **GitHub 官方仓库标准模板**：补充 `.github/ISSUE_TEMPLATE/`、`.github/PULL_REQUEST_TEMPLATE.md`、`.github/RELEASE_TEMPLATE.md`、`.github/workflows/verify.yml`、`CONTRIBUTING.md`、`SECURITY.md` 与 `CHANGELOG.md`。

### Changed
- **界面与排版全面美化**：升级浅色/深色双主题磨砂玻璃卡片、Hero 顶部信息条（含目标文件路径展示）、侧边栏注入状态呼吸绿点、快捷浅/深色切换入口、自定义 `.md` 虚线导入区与结构化使用教程网格。
- **便携版卸载同步**：`scripts/portable-uninstall.ps1` 卸载时自动调用 `install-gemini-cli.ps1 -Uninstall` 与 `install-gpt63.ps1 -Uninstall` 清理管理区块。

### Fixed
- 修复 Windows PowerShell 5.1 默认 CP936 输出导致 Electron 日志面板中文乱码的问题（强制 UTF-8 控制台输出）。
- 修复 `[regex]::Replace` 在注入含 `$&` / `$1` / `$$` 的 Markdown 文件时误触发正则替换导致内容损坏的隐患（改用字面索引切片替换）。
- 修复 `electron/main.cjs` 中 `codexHome()` 在全新沙盒目录尚未创建时忽略 `CODEX_HOME` 环境变量的 Bug。
- 修复单版本目标错误显示 `PRO` 徽章、`WorkBuddy 国内版` 侧边栏图标回退错误，以及卸载 Gemini / GPT-6.3 时错误提示「技能已一并清除」的问题。
- 修复缺失上游 `clear-injected-prompts.ps1` 时卸载误报失败的问题，并为缺失旧目标脚本提供清晰中文错误提示。
- 修复重启应用后未从磁盘真实状态同步 Gemini CLI 与 GPT-6.3 已安装徽章的问题。

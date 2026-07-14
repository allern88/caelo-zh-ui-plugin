# Caelo Chinese UI Plugin

为 [AuraVixStudio/caelo](https://github.com/AuraVixStudio/caelo) 安装版提供**可开关的中文界面覆盖**。

> 说明：Caelo 设置里的 `Chinese` 只影响语音语言（`voice_language`），**不会**切换界面语言。本插件通过 DOM 覆盖翻译实现中文 UI。

## Features

- 右下角浮动按钮：`中文·开 / 中文·关`
- 可随时开关，状态保存在 `localStorage`：`caelo.zh.plugin.enabled`
- 覆盖侧栏、设置、聊天、扩展等主要英文文案
- 安装时自动备份原 `app.asar`

## Requirements

- Windows
- 已安装 Caelo 桌面版（默认路径）：
  - `C:\Users\<you>\AppData\Local\Programs\Caelo`
- Node.js（用于 `npx asar`）

## Install

```powershell
git clone https://github.com/allern88/caelo-zh-ui-plugin.git
cd caelo-zh-ui-plugin
powershell -ExecutionPolicy Bypass -File .\scripts\install.ps1
```

## Uninstall / Restore English UI

```powershell
powershell -ExecutionPolicy Bypass -File .\scripts\uninstall.ps1
```

## Usage

1. 打开 Caelo
2. 点击右下角 **中文** 按钮
3. 切换 **启用中文界面**

## Files

- `caelo-zh-plugin.js` — 中文界面插件本体
- `scripts/install.ps1` — 注入安装脚本
- `scripts/uninstall.ps1` — 恢复原版包

## Notes

- 这是 DOM 覆盖翻译，不是官方 i18n
- 少量动态新文案可能仍为英文，可继续补充词典
- Caelo 自动更新/重装后可能覆盖 `app.asar`，需重新执行 install 脚本
- 仅修改本地安装包；不上传任何账号密钥

## License

Apache-2.0 (plugin packaging only; Caelo itself remains under its own license)

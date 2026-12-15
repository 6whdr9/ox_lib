# WHDR Fork Changelog (`6whdr9/ox_lib`)

This repository is a **WHDR-maintained fork** of [`overextended/ox`](https://github.com/overextended/ox) (`ox_lib`), customized for **WHDR ecosystem UI synchronization** across NUI dialogs, menus, notifications, progress bars, skillchecks, and TextUI.

> Original project, credits, and license remain untouched in [`LICENSE`](./LICENSE) and [`NOTICE.md`](./NOTICE.md).

---

## What Changed vs Upstream (`overextended/ox` @ `v3.43.2`)

### 1. WHDR UI Theme & Live StateBag Sync
- **`resource/client.lua`**
  - Extended `getConfig` NUI callback with `whdrTheme` (`LocalPlayer.state.whdrUiTheme` with client KVP fallback `whdr_ui_theme`, `whdr_ui_accent`).
  - Added `AddStateBagChangeHandler('whdrUiTheme', ...)` sending live `setWhdrTheme` updates to NUI.
- **`web/src/theme/whdrTheme.ts`, `web/src/theme/whdrTheme.css`, `web/src/theme/index.ts`**
  - Added 10 theme presets (`dark`, `glass`, `midnight`, `slate`, `light`, `nord`, `ocean`, `emerald`, `crimson`, `cyber`) via `data-theme` and 5 accent presets (`#3b82f6`, `#10b981`, `#f59e0b`, `#ef4444`, `#8b5cf6`).
  - Updated Mantine theme overrides (`fontFamily`, `fontFamilyMonospace`, `shadows`, `defaultRadius`, `Button`).
- **`web/src/` NUI Components**
  - Updated `main.tsx`, `index.css`, `providers/ConfigProvider.tsx`, `features/dev/index.tsx`, `dialog/*`, `menu/context/*`, `menu/list/*`, `menu/radial/index.tsx`, `notifications/NotificationWrapper.tsx`, `progress/*`, `skillcheck/index.tsx`, and `textui/TextUI.tsx` to consume WHDR theme tokens.

### 2. Upstream Sync Status
- Rebased cleanly onto `overextended/ox` **`v3.43.2`**.

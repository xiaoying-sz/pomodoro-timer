# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

一个优雅的桌面番茄钟应用（Pomodoro Timer），采用苹果风格设计。基于 Electron + React 构建。

## 运行命令

```bash
# 启动 React 开发服务器
npm start

# 运行 Electron 桌面应用（需先构建或配合开发服务器）
npm run electron

# 构建生产版本
npm run build
```

## 项目结构

```
pomodoro-timer/
├── main.js          # Electron 主进程入口
├── test.html        # 独立的 React 应用（单文件，包含 CSS 和组件逻辑）
├── package.json     # 项目配置和依赖
├── src/             # React 源码（备选方案）
│   ├── App.js       # React 主组件
│   ├── index.js     # React 入口
│   └── index.css    # 样式文件
├── public/          # 静态资源
└── skills/          # 前端设计 skill 参考
```

## 核心架构

- **Electron**: `main.js` 创建固定尺寸窗口（380x500），禁用调整大小，隐藏菜单栏
- **UI 实现**: `test.html` 是主要的 UI 文件，使用 CDN 加载 React，单文件包含所有样式和组件逻辑
- **状态管理**: React hooks 管理倒计时、模式切换、已完成番茄钟计数
- **定时器逻辑**: `useEffect` + `setInterval` 实现倒计时，自动切换工作/休息模式

## 番茄钟规则

- 专注时间：25 分钟
- 短暂休息：5 分钟
- 长休息：15 分钟（每完成 3 个番茄钟后）

## 配色方案

- 专注时间：珊瑚红 `#ff6b6b`
- 短暂休息：薄荷绿 `#4ecdc4`
- 长休息：淡青色 `#95e1d3`

## 开发注意事项

- UI 样式直接在 `test.html` 的 `<style>` 标签中定义
- 圆环进度条使用 SVG `stroke-dashoffset` 控制
- 窗口尺寸在 `main.js` 中配置，修改后需重启 Electron

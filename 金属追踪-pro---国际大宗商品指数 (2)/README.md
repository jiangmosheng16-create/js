
# 金属追踪 Pro (MetalTrack Pro)

一个基于 React 和 Google Gemini AI 的实时金属指数追踪与分析工具，提供全球大宗商品金属的实时价格、技术分析和预警功能。

## 🌟 功能特性

- **实时金属价格**：追踪黄金、白银、铜、铝、锌、镍、锡等7种核心金属的最新价格
- **技术分析**：自动计算周线布林带中轨（20周均线）和价格偏离度
- **历史数据**：查看金属价格和布林带中轨的历史走势
- **价格预警**：设置价格阈值，当价格突破阈值时接收通知
- **每日推送**：每天上午10:00自动更新数据
- **数据来源**：显示数据的参考资料链接
- **响应式设计**：适配桌面和移动设备

## 🛠️ 技术栈

- **前端框架**：React 19
- **AI 服务**：Google Gemini AI
- **图表库**：Recharts
- **构建工具**：Vite
- **部署平台**：Vercel
- **语言**：TypeScript

## 📦 项目结构

```
metal-track-pro/
├── components/          # React 组件
│   ├── AlertManager.tsx    # 预警管理组件
│   ├── GroundingLinks.tsx  # 数据来源链接组件
│   ├── Header.tsx          # 头部组件
│   ├── HistoryPanel.tsx    # 历史数据面板组件
│   └── MetalCard.tsx       # 金属卡片组件
├── services/            # 服务层
│   └── geminiService.ts    # Gemini AI 服务
├── .env.local           # 环境变量配置（本地）
├── .gitignore          # Git 忽略文件
├── App.tsx             # 主应用组件
├── index.html          # HTML 模板
├── index.tsx           # 应用入口
├── manifest.json       # Chrome 插件配置
├── metadata.json       # 元数据配置
├── package.json        # 依赖配置
├── tsconfig.json       # TypeScript 配置
├── types.ts            # 类型定义
└── vite.config.ts      # Vite 配置
```

## 🚀 快速开始

### 环境要求

- Node.js 16+（用于本地开发）
- Google Gemini API Key（用于获取金属数据）

### 本地开发

1. **克隆仓库**
   ```bash
   git clone <your-github-repo-url>
   cd metal-track-pro
   ```

2. **安装依赖**
   ```bash
   npm install
   ```

3. **配置环境变量**
   - 复制 `.env.local.example` 文件为 `.env.local`（如果不存在则创建）
   - 在 `.env.local` 文件中添加你的 Gemini API Key：
     ```
     API_KEY=your_gemini_api_key
     ```

4. **启动开发服务器**
   ```bash
   npm run dev
   ```

5. **访问应用**
   打开浏览器访问 `http://localhost:5173`

## 📝 环境变量配置

| 变量名 | 描述 | 必需 |
|--------|------|------|
| `API_KEY` | Google Gemini API Key，用于获取金属数据 | ✅ |

### 获取 Gemini API Key

1. 访问 [ai.google.dev](https://ai.google.dev/)
2. 登录或创建 Google 账号
3. 按照指引创建 API Key
4. 复制 API Key 到 `.env.local` 文件或 Vercel 环境变量中

## 🌐 部署指南

### 方案一：Vercel 部署（推荐）

1. **准备代码**
   将项目代码上传到 GitHub 仓库

2. **部署到 Vercel**
   1. 访问 [Vercel 官网](https://vercel.com/) 并用 GitHub 账号登录
   2. 点击 **"Add New" -> "Project"**
   3. 导入你的 GitHub 仓库
   4. 在部署页面的 `Environment Variables` 部分添加：
      - Name: `API_KEY`
      - Value: `你的_GEMINI_API_KEY`
   5. 点击 **"Deploy"**
   6. 部署完成后，你将获得一个可访问的 URL

### 方案二：作为 Chrome 插件使用（本地）

由于 Chrome 的安全限制（CSP），网页模块化加载方式在插件模式下可能会报错，建议优先使用 Vercel 部署。

1. 打开 Chrome，进入 `chrome://extensions/`
2. 开启“开发者模式”
3. 点击“加载已解压的扩展程序”，选择包含 `manifest.json` 的根文件夹
4. 在 Chrome 扩展栏中点击插件图标即可使用

## 📊 功能详解

### 1. 金属卡片
- 显示金属的实时价格、变动额和变动百分比
- 显示周线布林带中轨和价格偏离度
- 点击卡片可查看历史数据

### 2. 历史数据面板
- 显示金属价格和布林带中轨的历史走势
- 支持切换不同时间范围（1个月、3个月、6个月、1年）
- 提供详细的数据表格

### 3. 预警管理
- 设置价格阈值和条件（高于/低于）
- 支持启用/禁用预警
- 支持删除预警

### 4. 数据来源
- 显示 AI 获取数据的参考资料链接
- 支持点击查看原始来源

## 📄 许可证

MIT License

## 🤝 贡献

欢迎提交 Issue 和 Pull Request！

## 📞 联系

如有问题或建议，欢迎通过 GitHub Issues 反馈。

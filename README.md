# 企业画像 React 工程

## 安装依赖
```bash
npm install
```

## 启动开发环境
```bash
npm run dev
```

默认访问：
```bash
http://localhost:5173
```

## 打包
```bash
npm run build
```

## 说明
- 已去掉 shadcn/ui 依赖，避免 `@/components/ui/*` 报错
- 当前页面使用 React + Vite + Recharts + lucide-react
- 页面数据都在 `src/App.jsx` 顶部，后续接接口时直接替换成接口数据即可

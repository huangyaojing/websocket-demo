# WebSocket Demo 项目

## 项目简介
本项目演示了一个基础的 **WebSocket** 服务端与客户端示例，使用 **Node.js** 实现服务端，使用原生 **HTML/JavaScript** 实现客户端。

## 目录结构
```
websocket-demo/
├─ package.json      # 项目依赖与启动脚本
├─ server.js         # WebSocket 服务端代码
├─ client.html       # 浏览器端客户端代码
└─ README.md         # 本文档
```

## 本地运行步骤

1. **克隆仓库（如果尚未克隆）**
   ```bash
   git clone https://github.com/huangyaojing/websocket-demo.git
   cd websocket-demo
   ```

2. **安装依赖**
   ```bash
   npm install
   ```

3. **启动服务端**
   ```bash
   npm start   # 等价于 node server.js
   ```

4. **打开客户端**
   - 在文件资源管理器中双击 `client.html`，或在浏览器地址栏输入 `file://<项目路径>/client.html`。
   - 页面会自动连接 `ws://localhost:8080`，显示连接状态。
   - 在输入框输入消息，点击 “发送”，即可看到自己和其他已连接客户端的实时消息。

## 功能说明

- **服务端 (`server.js`)**
  - 监听 `8080` 端口。
  - 当有客户端连接时打印日志并记录到 `clients` 集合。
  - 接收客户端发送的消息，转换为字符串后广播给所有已连接的客户端。
  - 客户端断开时打印日志并从集合中移除。

- **客户端 (`client.html`)**
  - 自动连接 `ws://localhost:8080`。
  - 显示连接状态（已连接 / 已断开）。
  - 通过输入框发送消息，收到的消息会实时显示在日志区域。

## 常见问题

- **无法连接**：请确保服务端已启动且没有被防火墙阻止，端口 `8080` 未被占用。
- **消息显示为 `[object Blob]`**：已在服务端将消息转换为字符串，确保使用最新代码。

## 许可证
MIT License
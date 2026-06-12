const WebSocket = require('ws');

const wss = new WebSocket.Server({ port: 8080 }, () => {
  console.log('WebSocket server listening on ws://localhost:8080');
});

let clients = new Set();

wss.on('connection', (ws) => {
  clients.add(ws);
  console.log('New client connected. Total clients:', clients.size);

ws.on('message', (message) => {
    const msgStr = message.toString();
    console.log('Received:', msgStr);
    // 广播给所有客户端
    for (let client of clients) {
      if (client.readyState === WebSocket.OPEN) {
        client.send(msgStr);
      }
    }
  });

  ws.on('close', () => {
    clients.delete(ws);
    console.log('Client disconnected. Total clients:', clients.size);
  });

  ws.on('error', (err) => {
    console.error('WebSocket error:', err);
  });
});
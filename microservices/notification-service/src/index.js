const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const { Server } = require('socket.io');
const http = require('http');

dotenv.config();

const app = express();
const server = http.createServer(app);
const io = new Server(server, {
  cors: { origin: '*' }
});

// Middleware
app.use(cors());
app.use(express.json());

// Routes
app.get('/health', (req, res) => {
  res.json({ status: 'healthy', service: 'notification-service' });
});

app.post('/api/notifications/send', (req, res) => {
  const { userId, type, message, data } = req.body;
  
  // Emit notification to user via WebSocket
  io.to(userId).emit('notification', {
    type,
    message,
    data,
    timestamp: new Date()
  });
  
  res.json({ success: true, message: 'Notification sent' });
});

// WebSocket events
io.on('connection', (socket) => {
  console.log(`User connected: ${socket.id}`);
  
  socket.on('subscribe', (userId) => {
    socket.join(userId);
    console.log(`User ${userId} subscribed to notifications`);
  });
  
  socket.on('disconnect', () => {
    console.log(`User disconnected: ${socket.id}`);
  });
});

const PORT = process.env.PORT || 3000;

server.listen(PORT, () => {
  console.log(`🚀 Notification Service running on port ${PORT}`);
});

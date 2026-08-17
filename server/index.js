const express = require('express');
const http = require('http');
const { Server } = require('socket.io');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json());

const server = http.createServer(app);
const io = new Server(server, {
  cors: {
    origin: "*",
    methods: ["GET", "POST"]
  }
});

let latestTelemetry = {
  lat: 27.58,
  lng: 85.51,
  altitude: 0,
  roll: 0,
  pitch: 0,
  yaw: 0
};

app.post('/telemetry', (req, res) => {
  const data = req.body;
  console.log("📥 Received EKF Telemetry:", data);

  latestTelemetry = {
    lat: data.lat !== undefined ? data.lat : latestTelemetry.lat,
    lng: data.lng !== undefined ? data.lng : latestTelemetry.lng,
    altitude: data.altitude !== undefined ? data.altitude : latestTelemetry.altitude,
    roll: data.roll !== undefined ? data.roll : 0,
    pitch: data.pitch !== undefined ? data.pitch : 0,
    yaw: data.yaw !== undefined ? data.yaw : 0
  };

  io.emit('telemetry', latestTelemetry);
  res.status(200).send({ status: 'success' });
});

io.on('connection', (socket) => {
  console.log(`⚡ Dashboard Connected: ${socket.id}`);
  socket.emit('telemetry', latestTelemetry);

  socket.on('disconnect', () => {
    console.log(`❌ Dashboard Disconnected: ${socket.id}`);
  });
});

const PORT = 3001;
server.listen(PORT, '0.0.0.0', () => {
  console.log(`✅ Server running on http://0.0.0.0:${PORT}`);
});
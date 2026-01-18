const express = require('express');
const http = require('http');
const socketIo = require('socket.io');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json());

const server = http.createServer(app);
const io = socketIo(server, {
  cors: {
    origin: "http://localhost:3000",
    methods: ["GET", "POST"]
  }
});

const connectedUsers = new Set();

io.on('connection', (socket) => {
  console.log('Nouvelle connexion:', socket.id);
  connectedUsers.add(socket.id);
  
  // Envoyer le nombre d'utilisateurs connectés à tous
  io.emit('userCount', connectedUsers.size);

  socket.on('message', (messageData) => {
    // Ajouter l'ID de l'utilisateur au message
    const enhancedMessage = {
      ...messageData,
      socketId: socket.id
    };
    io.emit('message', enhancedMessage);
  });

  socket.on('signal', (signalData) => {
    // Diffuser le signal de trading à tous les utilisateurs
    const enhancedSignal = {
      ...signalData,
      timestamp: new Date().toLocaleTimeString(),
      socketId: socket.id
    };
    io.emit('signal', enhancedSignal);
  });

  socket.on('disconnect', () => {
    console.log('Déconnexion:', socket.id);
    connectedUsers.delete(socket.id);
    io.emit('userCount', connectedUsers.size);
  });
});

module.exports = { server, io };
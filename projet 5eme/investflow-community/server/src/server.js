const express = require('express');
const http = require('http');
const socketIo = require('socket.io');
const communityRoutes = require('./routes/communityRoutes');

const app = express();
const server = http.createServer(app);
const io = socketIo(server);

app.use(express.json());
app.use('/api/community', communityRoutes);

io.on('connection', (socket) => {
  console.log('Un utilisateur est connecté');

  socket.on('disconnect', () => {
    console.log('Un utilisateur a quitté');
  });

  socket.on('message', (message) => {
    io.emit('message', message); // Diffuse le message à tous les utilisateurs connectés
  });
});

const PORT = process.env.PORT || 5000;
server.listen(PORT, () => {
  console.log(`Serveur en écoute sur le port ${PORT}`);
});
const express = require("express");
const http = require("http");
const { Server } = require("socket.io");

const app = express();
const server = http.createServer(app);
const io = new Server(server, { cors: { origin: "*" } });

io.on("connection", (socket) => {
  console.log("User connected");

  socket.on("joinRoom", ({ name, room, lang }) => {
    socket.join(room);
    socket.data = { name, room, lang };
    console.log(`${name} joined room ${room} with lang ${lang}`);
  });

  socket.on("sendMessage", (msg) => {
    socket.to(msg.room).emit("receiveMessage", msg); // exclude sender
  });

  socket.on("disconnect", () => {
    console.log("User disconnected");
  });
});

server.listen(3000, () => console.log("Server running on port 3000"));

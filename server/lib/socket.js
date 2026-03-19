require("dotenv").config();

const app = require("express")();
const server = require("http").createServer(app);

const io = require("socket.io")(server, {
  cors: {
    origin: [process.env.BASE_URL],
  },
});

const userSocketMap = {}; // { userId: socketId }

function getReceiverSocketId(userId) {
  console.log("getReceiverSocketId called for:", userId);
  console.log("current map:", userSocketMap);
  return userSocketMap[userId];
}

io.on("connection", (socket) => {
  console.log("=================================");
  console.log("NEW SOCKET CONNECTION");
  console.log("socket.id:", socket.id);

  const userId = socket.handshake.query.userId;

  console.log("socket.handshake.query:", socket.handshake.query);
  console.log("userId received:", userId);

  if (userId) {
    userSocketMap[userId] = socket.id;
    console.log("User added to map");
  } else {
    console.log("WARNING: userId is missing");
  }

  console.log("Current userSocketMap:", userSocketMap);
  console.log("Online userIds:", Object.keys(userSocketMap));

  console.log("Emitting getOnlineUsers event");
  io.emit("getOnlineUsers", Object.keys(userSocketMap));

  socket.on("disconnect", () => {
    console.log("=================================");
    console.log("SOCKET DISCONNECTED");
    console.log("socket.id:", socket.id);
    console.log("userId:", userId);

    delete userSocketMap[userId];

    console.log("Updated userSocketMap:", userSocketMap);
    console.log("Online userIds:", Object.keys(userSocketMap));

    console.log("Emitting updated online users");

    io.emit("getOnlineUsers", Object.keys(userSocketMap));
  });
});

module.exports = { server, io, app, getReceiverSocketId };
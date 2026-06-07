require("dotenv").config();

const express = require("express");
const http = require("http");
const cors = require("cors");
const { Server } = require("socket.io");

const connectDB = require("./config/db");
const authRoutes = require("./routes/authRoutes");

const app = express();
const server = http.createServer(app);
const messageRoutes =
require("./routes/messageRoutes");

// Debug
console.log("PORT =", process.env.PORT);
console.log("MONGO_URI =", process.env.MONGO_URI ? "Loaded" : "Missing");
console.log("JWT_SECRET =", process.env.JWT_SECRET ? "Loaded" : "Missing");

// Connect Database
connectDB();

// Middleware
app.use(cors());
app.use(express.json());

// Routes
app.use("/api/auth", authRoutes);
app.use(
    "/api/messages",
    messageRoutes
);

app.get("/", (req, res) => {
  res.send("Cryptographic Chat API Running");
});

// Socket.IO
const io = new Server(server, {
  cors: {
    origin: "*"
  }
});

io.on("connection", (socket) => {
  console.log("User Connected:", socket.id);

  socket.on("send_message", (data) => {
    io.emit("receive_message", data);
  });

  socket.on("disconnect", () => {
    console.log("User Disconnected:", socket.id);
  });
});

const PORT = process.env.PORT || 5000;

server.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
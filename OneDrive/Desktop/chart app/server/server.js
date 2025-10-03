import express from "express";
import "dotenv/config";
import cors from "cors";
import http from "http";
import { connectDB } from "./lib/db.js";
import userRouter from "./routes/userRoutes.js";
import messageRouter from "./routes/messageRoutes.js";
import { Server}from "socket.io";

// create express app and http serever
const app = express();
const server = http.createServer(app);

//initialize socket.io server
export const io=new Server(server,{
  cors:{origin:"*"}
})

//store online users
export const userSocketmap ={};//{userId :sockeId}

// Socket .io connection handler
io.on("connection",(socket)=>{
    const userId=socket.handshake.query.userId;
    console.log("User Connected",userId);

    if(userId) userSocketmap[userId] = socket.id;

    //Emit online users to all connected clients
    io.emit("getOnlineUsers", Object.keys(userSocketmap));
    socket.on("disconnect", () => {
      console.log("User Disconnected", userId);
      delete userSocketmap[userId];
      io.emit("getOnlineUsers", Object.keys(userSocketmap));
    });

})

//middleware setup
app.use(express.json({ limit: "4mb" }));
app.use(cors());

// routes setup

app.use("/api/status", (rep, res) => res.send("server is live"));
app.use("/api/auth", userRouter);
app.use("/api/messages", messageRouter);

//Connect to mongoDB

 await connectDB();

 if(process.env.NODE_ENV!=="production"){
const port = process.env.port || 5000;
server.listen(port, () => console.log("serevr is running on port:" + port));
 }
 export default server;

import express from "express";
import http from "http";
import { Server } from 'socket.io';
import cors from "cors";
import jwt from "jsonwebtoken";
import cookieParser from "cookie-parser";

const secretkeyJwt = "bchjdbfjhdvkshkvhdkj";
const app = express();
const start = http.createServer(app);

const io = new Server(start, {
    cors: {
        origin: "http://localhost:5173", // or "http://localhost:3000" for CRA
        methods: ["GET", "POST"],
        credentials: true
    }
});
app.use(
    cors({
        origin: "http://localhost:5173", // or "http://localhost:3000" for CRA
        methods: ["GET", "POST"],
        credentials: true
    })
);

app.get("/", (req, res) => {
    res.send("Hello");
});

app.get("/login", (req, res) => {
    const token = jwt.sign({ _id: "hbdhfbsjhdbjkdk" }, secretkeyJwt);
    res
        .cookie("token", token, { httpOnly: true, secure: true, sameSite: "none" })
        .json({ message: "Login Success" });
});

// socket.io middleware.
// io.use((socket, next) => {
//     cookieParser()(socket.request, socket.request.res, (err) => {
//         if (err) return next(err);
//         const token = socket.request.cookies.token;
//         if (!token) return next(new Error("Authentication Error"))

//         const decoded = jwt.verify(token, secretkeyJwt);
//         next();
//     })
// });

io.on('connection', (socket) => {

    console.log(`user connected ${socket.id}`);
    // which one called message go this client.
    socket.emit("welcome", `Welcome to the server1 ${socket.id}`);
    // which one called message not go this client , go other all client.
    socket.broadcast.emit('new-user-joined', `${socket.id} joined the server.`);

    socket.on("message", (data) => {
        console.log(data);
        //io.emit("receive-message", data);
        //socket.broadcast.emit("receive-message", data);     
    });

    socket.on("message", ({ room, message }) => {
        console.log({ message, room });
        io.to(room).emit("receive-message", message);
    });
    socket.on("join-room", (room) => {
        socket.join(room);
    });

    socket.on("disconnect", () => {
        console.log("Client disconnected:", socket.id);
    });
});

start.listen(3000, () => {
    console.log('Server running on http://localhost:3000');
});




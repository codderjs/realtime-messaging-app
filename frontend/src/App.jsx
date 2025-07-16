import React from "react";
import { useEffect } from "react";
import { io } from "socket.io-client";
import { Button, Container, Stack, TextField, Typography } from "@mui/material";
import { useState } from "react";
import { useMemo } from "react";

function App() {
  // Example: connect to backend socket server
  // useMemo() : input ---- prevent unnessary re-randaring.
  const socket = useMemo(() => io("http://localhost:3000"), [])// replace with your server URL
  // const socket = io("http://localhost:3000");

  const [mess, setMess] = useState([]);
  const [message, setMessage] = useState("");
  const [room, setRoom] = useState("");
  const [socketId, setSocketId] = useState("");
  const [roomName, setRoomName] = useState("");

  const [h, setH] = useState("");
  let ho = "hjghj";

  const handleSubmit = (e) => {
    e.preventDefault();
    socket.emit("message", { message, room });
    setMessage("");
    setRoom("");
  };
  const joinRoomHandler = (e) => {
    e.preventDefault();
    socket.emit("join-room", roomName);
    setRoomName('');
  };

  useEffect(() => {

    socket.on("connect", () => {
      setSocketId(socket.id);
      console.log("Connected to socket server:", socket.id);
    });
    socket.on("welcome", (mes) => {
      console.log(mes);
    });
    socket.on("new-user-joined", (mes) => {
      console.log(mes);
    });
    socket.on("receive-message", (data) => {
      setMess((mess) => [...mess, data]);
    })

    // first time load not run return. but refrace page first run return then reload page.
    return () => {
      // disconnect on component unmount
      socket.disconnect();
      console.log("👋 Disconnected manually on cleanup");
    };
  }, []);
  return (
    <Container maxWidth="sm">
      <Typography variant="h6" component="div" gutterBottom>
        Welcome toSocket.io
      </Typography>
      <Typography variant="h6" component="div" gutterBottom>
        {socketId}
      </Typography>
      <form onSubmit={joinRoomHandler} >
        <h5>Join Room</h5>
        <TextField
          value={roomName}
          onChange={e => setRoomName(e.target.value)}
          id="outline-basic"
          label="Room Name"
          variant="outlined"
        />
        <Button type="submit" variant="contained" color="primary">
          Join
        </Button>
      </form>
      <form onSubmit={handleSubmit}>
        <TextField
          value={message}
          onChange={e => setMessage(e.target.value)}
          id="outline-basic"
          label="messageData"
          variant="outlined"
        />
        <TextField
          value={room}
          onChange={e => setRoom(e.target.value)}
          id="outline-basic"
          label="RoomData"
          variant="outlined"
        />
        <Button type="submit" variant="contained" color="primary">
          Send
        </Button>
      </form>
      <Stack>
        {
          mess.map((element, i) => (
            <Typography key={i} variant="h6" component="div" gutterBottom>
              {element}
            </Typography>
          ))
        }
      </Stack>
    </Container>

  );
}

export default App;

const express = require("express");
const app = express();
const http = require("http").createServer(app);
const io = require("socket.io")(http);

app.use(express.static("public"));

io.on("connection", socket => {
    console.log("Player connected");

    socket.on("move", data => {
        socket.broadcast.emit("playerMoved", data);
    });

    socket.on("disconnect", () => {
        console.log("Player disconnected");
    });
});

const PORT = process.env.PORT || 3000;
http.listen(PORT, () => console.log(`Server running on port ${PORT}`));

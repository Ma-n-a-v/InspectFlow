const express = require('express');
const http = require('http');
const path = require('path');
const { Server } = require('socket.io');

const app = express();
const server = http.createServer(app);
const io = new Server(server);

//----
// Express configuration starts from here:
//----
app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));

app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use(express.static(path.join(__dirname, "public")));

//----
// Routes configuration starts from here:
//----
app.get("/", (req, res) => {
  res.redirect("/dashboard");
}); 

app.get("/dashboard", (req, res) => {
  res.render("dashboard", {
    title: "Production Dashboard",
  });
});

app.get("/stations", (req, res) => {
  res.render("stations", {
    title: "Inspection Stations",
  });
});

app.get("/inspections", (req, res) => {
  res.render("inspections", {
    title: "Inspection History",
  });
});

app.get("/events", (req, res) => {
  res.render("events", {
    title: "System Events",
  });
});

//----
// Socket.IO configuration starts from here:
//----
io.on("connection", (socket) => {
  console.log(`Dashboard client connected: ${socket.id}
    `);

  socket.on("disconnect", () => {
    console.log(`Dashboard client disconnected: ${socket.id}`);
  });
});

//----
// Starting the server
//----
const PORT = process.env.PORT || 3000;
server.listen(PORT, () => {
  console.log(`Inspectflow is running on http://localhost:${PORT}`);
});
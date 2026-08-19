const express = require('express');
const http = require('http');
const path = require('path');
const { Server } = require('socket.io');

const app = express();
const server = http.createServer(app);
const io = new Server(server);

require("dotenv").config();
const connectDatabase = require("./config/database");

const seedStations = require("./services/seedStations");

const stationRoutes = require("./routes/stationRoutes");

const createInspectionSimulator = require("./services/inspectionSimulator");

//----
// Express configuration starts from here:
//----
app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));

app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use(express.static(path.join(__dirname, "public")));
app.use(
    "/videos",
    express.static(path.join(__dirname, "videos"))
);

app.use("/stations", stationRoutes);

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

async function startServer() {
    try {
        await connectDatabase();

        await seedStations();

        createInspectionSimulator(io);

        server.listen(PORT, () => {
            console.log(
                `InspectFlow running at http://localhost:${PORT}`
            );
        });

    } catch (error) {
        console.error(
            "Failed to start InspectFlow:",
            error
        );

        process.exit(1);
    }
}

startServer();
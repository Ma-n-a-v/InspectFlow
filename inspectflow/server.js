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

const dashboardRoutes = require("./routes/dashboardRoutes");

const simulatorRoutes = require("./routes/simulatorRoutes");

const eventRoutes = require("./routes/eventRoutes");

const SystemEvent = require("./models/SystemEvent");

const { notFoundHandler, errorHandler } = require("./middleware/errorHandler");

const inspectionRoutes = require("./routes/inspectionRoutes");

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

app.use("/dashboard", dashboardRoutes);

app.use("/api/simulator", simulatorRoutes);

app.use("/inspections", inspectionRoutes);
//----
// Routes configuration starts from here:
//----
app.get("/", (req, res) => {
  res.redirect("/dashboard");
}); 

app.get(
    "/events",
    async (req, res, next) => {
        try {
            const events =
                await SystemEvent.find()
                    .populate("station")
                    .sort({
                        createdAt: -1
                    })
                    .limit(50);
            res.render(
                "events",
                {
                    title:
                        "System Events",
                    events
                }
            );
        } catch (error) {
            next(error);
        }
    }
);

app.use("/events", eventRoutes);

app.use(notFoundHandler);

app.use(errorHandler);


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

app.set("io", io);

//----
// Starting the server
//----
const PORT = process.env.PORT || 3000;

async function startServer() {
    try {
        await connectDatabase();

        await seedStations();

        //createInspectionSimulator(io);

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
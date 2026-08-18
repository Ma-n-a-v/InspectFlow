# InspectFlow

Machine Vision Inspection & Monitoring Platform

InspectFlow is a manufacturing focused machine vision application that
processes multiple simulated camera feeds, performs visual inspections
using OpenCV, persists inspection results in MongoDB, and synchronizes
live production data across connected dashboards using WebSockets and
Server-Sent Events.

## Features

- Four simulated production camera feeds
- OpenCV-based visual inspection
- PASS / FAIL classification
- Real-time WebSocket dashboard updates
- Server-Sent Events system monitoring
- MongoDB inspection history
- Inspection station management
- File and image processing
- Application-level error handling
- Multi-page Express/EJS architecture

## struct
inspectflow/
│
├── README.md
├── CHANGELOG.md
├── .coderabbit.yaml
│
├── docs/
│   ├── architecture.md
│   ├── data-flow.md
│   ├── vision-pipeline.md
│   ├── api.md
│   ├── database.md
│   ├── testing.md
│   └── interview-notes.md
│
└── ...

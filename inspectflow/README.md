Checkout the live project: https://inspectflow-main.onrender.com/dashboard
## InspectFlow
**Real time Manufacturing Monitor Platform**
InspectFlow is a full-stack manufacturing monitoring application designed to simulate how machine-vision systems can monitor production activity across multiple camera stations in real time.

The system processes video feeds through a Python and OpenCV vision service, analyzes visual activity, and communicates inspection results to a Node.js and Express backend. Live inspection data is synchronized with connected operator dashboards using Socket.IO, while Server-Sent Events (SSE) deliver operational events such as production state changes, vision-service failures, and system notifications.

MongoDB provides persistent storage for inspection records, station configuration, and system events, allowing operators to review historical production activity alongside live monitoring data.

The application currently supports four simulated inspection stations and provides a manufacturing-style operator interface for live camera monitoring, inspection history, station status, operational events, and simulation control.

## Core Functionalities
- Multi-camera production monitoring using recorded manufacturing video feeds
- Python and OpenCV-based visual activity analysis
- Flask-based machine vision service
- Node.js and Express application backend
- Real-time inspection updates using Socket.IO
- Server-Sent Events for operational alerts and system events
- MongoDB persistence for inspection history and system events
- Production state detection including RUNNING, LOW_ACTIVITY, WARNING, and STOPPED states
- Multi-client state synchronization
- Start and stop simulation controls
- Persistent inspection and event history
- Application-level error handling and vision-service failure detection
- Manufacturing focused monitoring dashboard
- 
## System Architecture

```mermaid
flowchart LR

    subgraph Sources["Video Sources"]
        C1[CAM-01]
        C2[CAM-02]
        C3[CAM-03]
        C4[CAM-04]
    end

    subgraph Vision["Machine Vision Service"]
        CV[Python + OpenCV]
        FL[Flask REST API]
    end

    subgraph Backend["Application Server"]
        NODE[Node.js + Express]
        SIM[Inspection Simulator]
        EVT[Event Service]
    end

    subgraph Data["Persistence"]
        DB[(MongoDB)]
    end

    subgraph Realtime["Real-Time Communication"]
        WS[Socket.IO]
        SSE[Server-Sent Events]
    end

    subgraph UI["Operator Interface"]
        DASH[Live Dashboard]
        STATIONS[Inspection Stations]
        HISTORY[Inspection History]
        EVENTS[System Events]
    end

    C1 --> CV
    C2 --> CV
    C3 --> CV
    C4 --> CV

    CV --> FL
    FL --> NODE

    NODE --> SIM
    SIM --> DB
    SIM --> WS
    SIM --> EVT

    EVT --> DB
    EVT --> SSE

    WS --> DASH
    WS --> STATIONS

    DB --> HISTORY
    SSE --> EVENTS
```

## Real-Time Inspection Flow

```mermaid
sequenceDiagram

    participant Camera
    participant OpenCV
    participant Flask
    participant Node as Node.js
    participant MongoDB
    participant Socket as Socket.IO
    participant Browser

    Camera->>OpenCV: Video frames
    OpenCV->>OpenCV: Motion analysis
    OpenCV->>Flask: Inspection result
    Flask->>Node: JSON response

    Node->>Socket: Emit inspectionResult
    Socket->>Browser: Live update

    Node->>MongoDB: Persist inspection periodically

    Browser->>Browser: Update station status
    Browser->>Browser: Update activity score
    Browser->>Browser: Update last inspection
```

## Operational Event Flow

```mermaid
sequenceDiagram

    participant Vision as Vision Pipeline
    participant Node as Node.js
    participant DB as MongoDB
    participant SSE
    participant Operator

    Vision->>Node: Camera status

    alt Status changed
        Node->>Node: Generate system event
        Node->>DB: Persist event
        Node->>SSE: Broadcast event
        SSE->>Operator: Live notification
    else Status unchanged
        Node->>Node: Continue monitoring
    end
```

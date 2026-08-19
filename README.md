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
flowchart LR

    A[Camera Feed 01]
    B[Camera Feed 02]
    C[Camera Feed 03]
    D[Camera Feed 04]

    A --> V[Python OpenCV Vision Engine]
    B --> V
    C --> V
    D --> V

    V --> API[Node.js / Express API]

    API --> DB[(MongoDB)]
    API --> WS[Socket.IO]
    API --> SSE[Server-Sent Events]

    WS --> UI[Inspection Dashboard]
    SSE --> UI
    DB --> UI

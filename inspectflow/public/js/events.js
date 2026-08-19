const eventStream =
    document.getElementById(
        "event-stream"
    );

const connection =
    document.getElementById(
        "event-connection"
    );

const source =
    new EventSource(
        "/events/stream"
    );

source.onopen = () => {
    connection.innerHTML = `
        <span class="status-dot"></span>
        LIVE
    `;
};

source.onmessage = event => {
    const data =
        JSON.parse(
            event.data
        );

    const empty =
        eventStream.querySelector(
            ".event-empty"
        );

    if (empty) {
        empty.remove();
    }

    const element =
        document.createElement(
            "div"
        );

    element.className =
        `system-event event-${data.level.toLowerCase()}`;

    const time =
        new Date(
            data.timestamp
        ).toLocaleTimeString();

    element.innerHTML = `
        <div class="event-time">
            ${time}
        </div>
        <div class="event-level">
            ${data.level}
        </div>
        <div class="event-station">
            ${data.station || "SYSTEM"}
        </div>
        <div class="event-message">
            ${data.message}
        </div>
    `;


    eventStream.prepend(
        element
    );


    if (
        eventStream.children
            .length > 50
    ) {

        eventStream
            .lastElementChild
            .remove();
    }

};


source.onerror = () => {
    connection.textContent =
        "RECONNECTING";
};
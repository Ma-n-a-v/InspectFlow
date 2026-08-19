function notFoundHandler(req, res, next) {
    const error = new Error(
        `Route not found: ${req.originalUrl}`
    );
    error.status = 404;
    next(error);
}

function errorHandler(err, req, res, next) {
    const status =
        err.status ||
        err.statusCode ||
        500;

    const message =
        status === 500
            ? "An unexpected system error occurred."
            : err.message;

    if (status >= 500) {
        console.error(
            "Unexpected application error:",
            err
        );
    } else {
        console.warn(
            `[${status}] ${req.method} ${req.originalUrl} - ${err.message}`
        );
    }

    if (
        req.originalUrl.startsWith("/api/")
    ) {
        return res
            .status(status)
            .json({
                success: false,
                error: message
            });
    }

    res
        .status(status)
        .render(
            "error",
            {
                title: "System Error",
                status,
                message
            }
        );
}

module.exports = {
    notFoundHandler,
    errorHandler
};
const Constant = require("../Constant");

const errorHandler = (err, req, res, next) => {
    const statusCode = res.statusCode ? res.statusCode : 500;

    res.status(statusCode);

    switch (statusCode) {

        case Constant.ValidationError:
            res.json({
                title: "Validation Error",
                message: err.message,
                stacktrace: err.stack
            });
            break;

        case Constant.NotAuthorized:
            res.json({
                title: "Not Authorized",
                message: err.message,
                stacktrace: err.stack
            });
            break;

        case Constant.NotFound:
            res.json({
                title: "Not Found",
                message: err.message,
                stacktrace: err.stack
            });
            break;

        case Constant.ServerError:
            res.json({
                title: "Server Error",
                message: err.message,
                stacktrace: err.stack
            });
            break;

        default:
            res.status(500).json({
                title: "Server Error",
                message: err.message,
                stacktrace: err.stack
            });
            break;
    }
};

module.exports = errorHandler;
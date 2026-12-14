export const notFound = (req, res, next) => {
    const error = new Error("Not Found");
    res.status(404);
    next(error);
};

const errorMiddleware = (err, req, res, next) => {
    const statusCode = res.statusCode === 200 ? 500 : res.statusCode;

    res.status(statusCode).json({
        success: false,
        message: err.message || "Server Error",
    });
};

export default errorMiddleware;
import { Request, Response, NextFunction } from "express";
import { HttpError } from "../errors/HttpError";
import logger from "../logger";

export function errorMiddleware(
    err: any,
    req: Request,
    res: Response,
    next: NextFunction
) {

    logger.error({
        message: err.message,
        stack: err.stack,
        path: req.originalUrl,
        method: req.method,
        body: req.body,
    });

    if (err instanceof HttpError) {
        return res.status(err.code).json({
            code: err.code,
            success: false,
            message: err.message,
            errorData: err.errorData ?? []
        });
    }

    // Error desconocido
    console.error("Unexpected error:", err);

    return res.status(500).json({
        code: 500,
        success: false,
        message: "Ha ocurrido un error inesperado",
        errorData: [err.message ?? err]
    });
}


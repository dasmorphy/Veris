import { createLogger, transports, format } from "winston";
import fs from "fs";
import path from "path";

// Ruta de logs
const logDir = path.join(__dirname, "..", "logs");

// Crea la carpeta si no existe
if (!fs.existsSync(logDir)) {
    fs.mkdirSync(logDir, { recursive: true });
}

// YYYY-MM-DD
const date = new Date().toISOString().split("T")[0];

const logger = createLogger({
    level: "error",
    format: format.combine(
        format.timestamp({ format: "YYYY-MM-DD HH:mm:ss" }),
        format.json()
    ),
    transports: [
        new transports.File({
            filename: path.join(logDir, `error-${date}.log`),
            level: "error",
        }),

        new transports.Console({
            format: format.combine(format.colorize(), format.simple())
        })
    ]
});

export default logger;

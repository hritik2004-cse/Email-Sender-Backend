import fs from "fs/promises";
import { Request, Response, NextFunction } from "express";
import { appLogRoot, errorLogRoot } from "../utility/logs.utility.js";

const requestLogger = (req: Request, res: Response, next: NextFunction) => {
  res.on("finish", () => {
    const now = new Date();
    const { url, method, ip } = req;
    const date = now.toLocaleDateString();
    const time = now.toLocaleTimeString();
    const data = `\n${date} ${time} -> ${ip} - ${url} - ${method} - ${res.statusCode}`;

    if (res.statusCode === 500 || res.sta) {
      const errorName = res.locals.errorName ?? "UnknownError"
      void fs.appendFile(errorLogRoot,`${data} - ${errorName}`)
    } else {
      void fs.appendFile(appLogRoot, data).catch((error) => {
        console.error("Failed to append request log:", error);
      });
    }
  });

  next();
};

export default requestLogger;

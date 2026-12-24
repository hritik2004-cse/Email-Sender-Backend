import fs from "fs";
import path from "path";

const logRoot = path.resolve(process.cwd(), "logs");
export const appLogRoot = path.resolve(logRoot, "app.log");
export const errorLogRoot = path.resolve(logRoot, "error.log");

export const checkFiles = () => {
  if (!fs.existsSync(logRoot)) {
    fs.mkdirSync(logRoot, { recursive: true });
  }

  if (!fs.existsSync(appLogRoot)) {
    fs.writeFileSync(
      appLogRoot,
      "Date & Time -> IP - URL - Method - Status Code",
    );
  }
  
  if (!fs.existsSync(errorLogRoot)) {
    fs.writeFileSync(
      errorLogRoot,
      "Date & Time -> IP - URL - Method - Status Code - Error",
    );
  }
};

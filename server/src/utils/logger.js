import fs from "node:fs";
import path from "node:path";

const attachMorganWithLogger = (logsFilename) => {
  // Define logs directory path
  const logsDir = path.join(process.cwd(), "logs");

  // Create logs directory if it doesn't exist
  if (!fs.existsSync(logsDir)) {
    fs.mkdirSync(logsDir, { recursive: true });
  }

  // Define log file path
  const logFilePath = path.join(logsDir, logsFilename);

  // Create log file if it doesn't exist
  if (!fs.existsSync(logFilePath)) {
    fs.writeFileSync(logFilePath, "");
  }

  // Create write stream
  const logStream = fs.createWriteStream(logFilePath, { flags: "a" });

  // Handle stream errors
  logStream.on("error", (err) => {
    console.error(`Error writing to log file ${logsFilename}:`, err);
  });
};

export default attachMorganWithLogger;

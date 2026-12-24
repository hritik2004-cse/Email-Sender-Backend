import dotenv from "dotenv";
dotenv.config();

const PORT = Number(process.env.PORT);
const SMTP_PORT = Number(process.env.SMTP_PORT)
const { SMTP_USER, SMTP_PASS, SMTP_HOST } = process.env;

if (!Number.isInteger(PORT)) {
  throw new Error("Port number is not defined");
}

if (!SMTP_USER) {
  throw new Error("SMTP user is not defined");
}

if (!SMTP_PASS) {
  throw new Error("SMTP pass is not defined");
}

if (!SMTP_HOST) {
  throw new Error("SMTP host is not defined");
}

if (!Number.isInteger(SMTP_PORT)) {
  throw new Error("SMTP port is not defined");
}

const env = {
  port: PORT,
  smtpUser: SMTP_USER,
  smtpPass: SMTP_PASS,
  smtpHost: SMTP_HOST,
  smtpPort: SMTP_PORT,
};

export default env;

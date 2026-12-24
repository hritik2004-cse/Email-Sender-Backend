import { Router } from "express";
import validate from "../middleware/validate.middleware.js";
import { emailSenderSchema } from "../dto/email-sender.dto.js";
import { sendMail } from "../controllers/email-sender.controller.js";

const emailSenderRouter: Router = Router();

emailSenderRouter.route("/send-mail").post(validate(emailSenderSchema), sendMail);

export default emailSenderRouter;

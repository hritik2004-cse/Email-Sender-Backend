import { Request, Response } from "express";
import { sendMailService } from "../services/email-sender.service.js";

export const sendMail = async (req: Request, res: Response) => {
  try {
    const sendMail = await sendMailService(req.body);

    return res
      .status(200)
      .json({
        success: true,
        message: `Email sent successfully to ${sendMail.to}`,
        sendMail
      });
  } catch (error: unknown) {
    res.locals.errorName = error instanceof Error ? error.name : "UnknownError";
    return res
      .status(500)
      .json({ success: false, message: "Internal server error" });
  }
};

import { z } from "zod";

export const emailSenderSchema = z.object({
  to: z.string().min(2),
  subject: z.string().min(5),
  content: z.string().min(20),
});

export type EmailSenderDTO = z.infer<typeof emailSenderSchema>;

import { z } from "zod";

export const contactSchema = z.object({
  name: z.string().trim().min(2, "Enter your name").max(80),
  email: z.string().trim().pipe(z.email("Enter a valid email address")),
  subject: z.string().trim().min(3, "Add a short subject").max(120),
  message: z.string().trim().min(10, "Write at least 10 characters").max(2000),
  website: z.string().max(200).optional(),
});

export type ContactValues = z.infer<typeof contactSchema>;

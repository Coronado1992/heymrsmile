import { z } from "zod";

export const contactFormSchema = z.object({
  name: z.string().trim().min(2, "Please enter your name."),
  email: z.string().trim().min(1, "Please enter your email.").email("Please enter a valid email address."),
  company: z.string().trim().optional(),
  projectType: z.string().trim().min(1, "Please select a project type."),
  budget: z.string().trim().min(1, "Please select a budget range."),
  message: z.string().trim().min(10, "Tell us a little more — at least 10 characters."),
  // Honeypot field — real users never fill this in.
  website: z.string().max(0).optional(),
});

export type ContactFormValues = z.infer<typeof contactFormSchema>;

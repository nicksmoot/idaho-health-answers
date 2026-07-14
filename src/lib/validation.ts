import { z } from "zod";

export const questionSchema = z.object({
  text: z.string().trim().min(1, "Please enter your question.").max(4000),
  category: z.string().trim().max(120).optional().or(z.literal("")),
  zip: z
    .string()
    .trim()
    .regex(/^\d{0,5}$/, "ZIP should be up to 5 digits.")
    .optional()
    .or(z.literal("")),
  urgency: z.enum(["No", "I’m not sure", "Yes"]).default("No"),
  anonymous: z.boolean().default(true),
  contactName: z.string().trim().max(120).optional().or(z.literal("")),
  contactEmail: z.string().trim().email("Enter a valid email.").optional().or(z.literal("")),
  contactPhone: z.string().trim().max(40).optional().or(z.literal("")),
  city: z.string().trim().max(120).optional().or(z.literal("")),
  understood: z.literal(true, { errorMap: () => ({ message: "Please check both boxes to continue." }) }),
  consent: z.literal(true, { errorMap: () => ({ message: "Please check both boxes to continue." }) }),
});

export type QuestionInput = z.infer<typeof questionSchema>;

export const newspaperRequestSchema = z.object({
  paper: z.string().trim().min(1, "Please add the newspaper name."),
  market: z.string().trim().max(160).optional().or(z.literal("")),
  editor: z.string().trim().min(1, "Please add your name."),
  role: z.string().trim().max(120).optional().or(z.literal("")),
  email: z.string().trim().email("Please add a valid email."),
  phone: z.string().trim().max(40).optional().or(z.literal("")),
  circ: z.string().trim().max(60).optional().or(z.literal("")),
  cadence: z.string().trim().max(60).optional().or(z.literal("")),
  msg: z.string().trim().max(4000).optional().or(z.literal("")),
});

export const clinicRequestSchema = z.object({
  org: z.string().trim().min(1, "Please add your clinic."),
  city: z.string().trim().max(160).optional().or(z.literal("")),
  name: z.string().trim().min(1, "Please add your name."),
  cred: z.string().trim().max(120).optional().or(z.literal("")),
  email: z.string().trim().email("Please add a valid email."),
  role: z.string().trim().max(120).optional().or(z.literal("")),
  spec: z.string().trim().max(400).optional().or(z.literal("")),
  msg: z.string().trim().max(4000).optional().or(z.literal("")),
});

export const sponsorRequestSchema = z.object({
  org: z.string().trim().min(1, "Please add your organization."),
  name: z.string().trim().min(1, "Please add your name."),
  email: z.string().trim().email("Please add a valid email."),
  role: z.string().trim().max(120).optional().or(z.literal("")),
  focus: z.string().trim().max(400).optional().or(z.literal("")),
  msg: z.string().trim().max(4000).optional().or(z.literal("")),
});

export function firstError(err: z.ZodError): string {
  return err.errors[0]?.message || "Please check the form and try again.";
}

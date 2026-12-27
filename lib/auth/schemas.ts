import { z } from "zod";

const email = z
  .string()
  .trim()
  .toLowerCase()
  .max(254, "Enter a valid email address")
  .pipe(z.email("Enter a valid email address"));

const newPassword = z
  .string()
  .min(8, "Use at least 8 characters")
  // Supabase can't accept passwords longer than 72 bytes.
  .refine((value) => new TextEncoder().encode(value).length <= 72, {
    error: "That password is too long",
  });

const passwordPair = z.object({
  password: newPassword,
  confirmPassword: z.string().min(1, "Enter your password again"),
});

const passwordsMatch = (form: z.infer<typeof passwordPair>) =>
  form.password === form.confirmPassword;

const mismatch = {
  path: ["confirmPassword"],
  error: "The passwords don't match",
};

export const signupSchema = passwordPair
  .extend({ email })
  .refine(passwordsMatch, mismatch);

export const newPasswordSchema = passwordPair.refine(passwordsMatch, mismatch);

export const loginSchema = z.object({
  email,
  password: z.string().min(1, "Enter your password"),
});

export const emailSchema = z.object({ email });

export const nameSchema = z.object({
  fullName: z
    .string()
    .trim()
    .min(1, "Enter your name")
    .max(100, "Use 100 characters or fewer"),
});

export const currencySchema = z.object({
  currency: z.string().regex(/^[A-Z]{3}$/, "Choose a currency from the list"),
});

export const welcomeSchema = nameSchema.extend(currencySchema.shape);

type FieldName =
  | "email"
  | "password"
  | "confirmPassword"
  | "fullName"
  | "currency";

/** What a form's Server Action sends back. It never includes a password. */
export type FormState = {
  status: "idle" | "error" | "sent" | "unconfirmed" | "saved";
  message?: string;
  email?: string;
  fullName?: string;
  /** When an email was requested, to restart the resend countdown. */
  sentAt?: number;
  errors?: Partial<Record<FieldName, string[]>>;
};

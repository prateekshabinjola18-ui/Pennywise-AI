import { z } from "zod";

const envSchema = z.object({
  NEXT_PUBLIC_SUPABASE_URL: z.url({
    protocol: /^https?$/,
    error: "must be a URL, like https://your-project.supabase.co",
  }),
  NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY: z
    .string({ error: "is missing" })
    .trim()
    .min(1, "is missing")
    // NEXT_PUBLIC_ values are sent to the browser, so a secret key must never go here.
    .refine((key) => !key.startsWith("sb_secret_"), {
      error: "must be the publishable key, not a secret key",
    }),
});

export type Env = z.infer<typeof envSchema>;

/**
 * Checks the environment variables when they are first needed, so the app can
 * still build and show its pages before Supabase has been set up.
 */
export function getEnv(): Env {
  // Next.js only puts NEXT_PUBLIC_ values in browser code when they are
  // written out in full, so don't shorten this to `envSchema.parse(process.env)`.
  const result = envSchema.safeParse({
    NEXT_PUBLIC_SUPABASE_URL: process.env.NEXT_PUBLIC_SUPABASE_URL,
    NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY:
      process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY,
  });

  if (!result.success) {
    // List variable names and reasons only, never the values.
    const problems = result.error.issues
      .map((issue) => `- ${issue.path.join(".")} ${issue.message}`)
      .join("\n");
    throw new Error(
      `Invalid environment variables:\n${problems}\nSee .env.example.`,
    );
  }

  return result.data;
}

"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { z } from "zod";

import { HOME } from "@/lib/auth/redirects";
import {
  currencySchema,
  nameSchema,
  welcomeSchema,
  type FormState,
} from "@/lib/auth/schemas";
import { requireUser } from "@/lib/auth/user";
import { createClient } from "@/lib/supabase/server";

const TRY_AGAIN = "We couldn't save that. Please try again in a moment.";
const FOREIGN_KEY_ERROR = "23503";

export async function finishWelcome(
  _previous: FormState,
  formData: FormData,
): Promise<FormState> {
  const user = await requireUser();
  const fields = Object.fromEntries(formData);
  const form = welcomeSchema.safeParse(fields);
  const fullName = String(fields.fullName ?? "");
  if (!form.success) {
    return { status: "error", fullName, errors: z.flattenError(form.error).fieldErrors };
  }

  const supabase = await createClient();
  const { error } = await supabase
    .from("profiles")
    .update({
      full_name: form.data.fullName,
      preferred_currency: form.data.currency,
    })
    .eq("id", user.id)
    // Only fills an empty currency. Later changes go through Settings.
    .is("preferred_currency", null);

  if (error?.code === FOREIGN_KEY_ERROR) {
    return {
      status: "error",
      fullName,
      errors: { currency: ["Choose a currency from the list"] },
    };
  }
  if (error) {
    console.error(`welcome failed: ${error.code}`);
    return { status: "error", fullName, message: TRY_AGAIN };
  }

  redirect(HOME);
}

export async function saveName(
  _previous: FormState,
  formData: FormData,
): Promise<FormState> {
  const user = await requireUser();
  const fields = Object.fromEntries(formData);
  const form = nameSchema.safeParse(fields);
  if (!form.success) {
    return {
      status: "error",
      fullName: String(fields.fullName ?? ""),
      errors: z.flattenError(form.error).fieldErrors,
    };
  }

  const supabase = await createClient();
  const { error } = await supabase
    .from("profiles")
    .update({ full_name: form.data.fullName })
    .eq("id", user.id);
  if (error) {
    console.error(`save name failed: ${error.code}`);
    return { status: "error", fullName: form.data.fullName, message: TRY_AGAIN };
  }

  // The sidebar shows the name too.
  revalidatePath("/", "layout");
  return { status: "saved", fullName: form.data.fullName, message: "Name saved." };
}

export async function saveCurrency(
  _previous: FormState,
  formData: FormData,
): Promise<FormState> {
  const user = await requireUser();
  const form = currencySchema.safeParse(Object.fromEntries(formData));
  if (!form.success) {
    return { status: "error", errors: z.flattenError(form.error).fieldErrors };
  }

  const supabase = await createClient();
  const { error } = await supabase
    .from("profiles")
    .update({ preferred_currency: form.data.currency })
    .eq("id", user.id);

  if (error?.code === FOREIGN_KEY_ERROR) {
    // "update or delete" means a saved entry still uses the old currency.
    return error.message.startsWith("update or delete")
      ? {
          status: "error",
          message:
            "Your currency is locked because you already have saved entries.",
        }
      : {
          status: "error",
          errors: { currency: ["Choose a currency from the list"] },
        };
  }
  if (error) {
    console.error(`save currency failed: ${error.code}`);
    return { status: "error", message: TRY_AGAIN };
  }

  revalidatePath("/", "layout");
  return { status: "saved", message: "Currency saved." };
}

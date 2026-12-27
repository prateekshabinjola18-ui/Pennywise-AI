import { Loader2 } from "lucide-react";
import { useId } from "react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

/**
 * Clears a form when its page is hidden. Next.js keeps recent pages in memory,
 * so a typed password could otherwise stay there after logging in.
 */
export function resetOnHide(form: HTMLFormElement | null) {
  return () => form?.reset();
}

type FieldProps = React.ComponentProps<typeof Input> & {
  label: string;
  hint?: string;
  errors?: string[];
};

/** A labelled input whose hint and error are read out by screen readers. */
export function Field({ label, hint, errors, ...props }: FieldProps) {
  const id = useId();
  const error = errors?.[0];

  return (
    <div className="grid gap-1.5">
      <label htmlFor={id} className="text-sm font-medium">
        {label}
      </label>
      <Input
        id={id}
        className="h-11 bg-white px-3"
        aria-invalid={error ? true : undefined}
        aria-describedby={error || hint ? `${id}-note` : undefined}
        {...props}
      />
      {(error || hint) && (
        <p
          id={`${id}-note`}
          className={error ? "text-sm text-destructive" : "text-sm text-moss"}
        >
          {error ?? hint}
        </p>
      )}
    </div>
  );
}

export function SubmitButton({
  pending,
  children,
  ...props
}: React.ComponentProps<typeof Button> & { pending: boolean }) {
  return (
    <Button
      type="submit"
      disabled={pending}
      className="h-11 w-full text-base"
      {...props}
    >
      {pending && <Loader2 aria-hidden="true" className="animate-spin" />}
      {pending ? "Please wait…" : children}
    </Button>
  );
}

/** Always on the page, so screen readers announce the message when it appears. */
export function FormMessage({
  tone = "error",
  children,
}: {
  tone?: "error" | "success";
  children?: React.ReactNode;
}) {
  return (
    <div role={tone === "error" ? "alert" : "status"}>
      {children && (
        <p
          className={
            tone === "error"
              ? "rounded-lg bg-destructive/10 px-3 py-2 text-sm text-destructive"
              : "rounded-lg bg-mist px-3 py-2 text-sm text-pine"
          }
        >
          {children}
        </p>
      )}
    </div>
  );
}

import Link from "next/link";

import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const styles = {
  copper:
    "bg-copper-light text-ink shadow-[inset_0_1px_0_rgb(255_255_255/0.45)] hover:bg-copper-pale",
  outline:
    "border-white/25 bg-transparent text-white hover:border-white/50 hover:bg-white/10 hover:text-white",
};

type ButtonLinkProps = React.ComponentProps<typeof Link> & {
  look?: keyof typeof styles;
};

/** A link that looks like a button, in the landing page's colours. */
export function ButtonLink({
  look = "copper",
  className,
  ...props
}: ButtonLinkProps) {
  return (
    <Link
      className={cn(
        buttonVariants({ size: "lg" }),
        "h-12 px-6 text-base focus-visible:ring-copper-light/60",
        styles[look],
        className,
      )}
      {...props}
    />
  );
}

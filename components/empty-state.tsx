import type { LucideIcon } from "lucide-react";

type EmptyStateProps = {
  icon: LucideIcon;
  title: string;
  description: string;
};

export function EmptyState({ icon: Icon, title, description }: EmptyStateProps) {
  return (
    <div className="flex flex-1 flex-col items-center justify-center rounded-xl border border-dashed px-6 py-16 text-center">
      <Icon aria-hidden="true" className="size-8 text-primary" />
      <h2 className="mt-4 text-lg font-medium">{title}</h2>
      <p className="mt-2 max-w-md text-sm text-pretty text-muted-foreground">
        {description}
      </p>
    </div>
  );
}

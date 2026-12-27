"use client";

import { Combobox } from "@base-ui/react/combobox";
import { Check, ChevronDown } from "lucide-react";
import { useId } from "react";

import { Input } from "@/components/ui/input";
import type { CurrencyOption } from "@/lib/auth/currencies";

type CurrencyPickerProps = {
  currencies: CurrencyOption[];
  value: CurrencyOption | null;
  onChange: (currency: CurrencyOption | null) => void;
  errors?: string[];
};

/** Type to search by name, code or symbol, or use the arrow keys. */
export function CurrencyPicker({
  currencies,
  value,
  onChange,
  errors,
}: CurrencyPickerProps) {
  const id = useId();
  const error = errors?.[0];

  return (
    <div className="grid gap-1.5">
      <label htmlFor={id} className="text-sm font-medium">
        Currency
      </label>
      <input type="hidden" name="currency" value={value?.value ?? ""} />
      <Combobox.Root
        items={currencies}
        value={value}
        onValueChange={onChange}
        isItemEqualToValue={(item, selected) => item.value === selected.value}
        autoHighlight
      >
        <div className="relative">
          <Combobox.Input
            id={id}
            placeholder="Search by name or code"
            aria-invalid={error ? true : undefined}
            aria-describedby={`${id}-note`}
            render={<Input className="h-11 bg-white pr-11 pl-3" />}
          />
          <Combobox.Trigger
            aria-label="Show all currencies"
            className="absolute inset-y-0 right-0 flex w-11 items-center justify-center rounded-lg text-muted-foreground outline-none focus-visible:ring-3 focus-visible:ring-ring/50"
          >
            <ChevronDown aria-hidden="true" className="size-4" />
          </Combobox.Trigger>
        </div>
        <Combobox.Portal>
          <Combobox.Positioner sideOffset={4} className="z-50">
            <Combobox.Popup className="w-(--anchor-width) rounded-lg border bg-popover text-popover-foreground shadow-lg">
              <Combobox.Empty className="px-3 py-3 text-sm text-muted-foreground empty:hidden">
                No matching currency
              </Combobox.Empty>
              <Combobox.List className="max-h-[min(16rem,var(--available-height))] overflow-y-auto overscroll-contain p-1 empty:hidden">
                {(currency: CurrencyOption) => (
                  <Combobox.Item
                    key={currency.value}
                    value={currency}
                    className="flex min-h-10 cursor-default items-center justify-between gap-2 rounded-md px-2.5 text-sm outline-none data-highlighted:bg-muted"
                  >
                    {currency.label}
                    <Combobox.ItemIndicator>
                      <Check aria-hidden="true" className="size-4" />
                    </Combobox.ItemIndicator>
                  </Combobox.Item>
                )}
              </Combobox.List>
            </Combobox.Popup>
          </Combobox.Positioner>
        </Combobox.Portal>
      </Combobox.Root>
      <p
        id={`${id}-note`}
        className={
          error ? "text-sm text-destructive" : "text-sm text-muted-foreground"
        }
      >
        {error ?? "You can't change this after you save your first entry."}
      </p>
    </div>
  );
}

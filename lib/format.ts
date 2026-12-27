const rupees = new Intl.NumberFormat("en-IN", {
  style: "currency",
  currency: "INR",
  maximumFractionDigits: 0,
});

/** 18400 becomes "₹18,400", using Indian digit grouping. */
export function formatRupees(amount: number) {
  return rupees.format(amount);
}

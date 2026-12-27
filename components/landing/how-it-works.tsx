const steps = [
  {
    title: "Record what you spend",
    description: "Add an amount, choose a category, and carry on with your day.",
  },
  {
    title: "Set your limits",
    description: "Decide what feels right for each category, month by month.",
  },
  {
    title: "Review and adjust",
    description: "See where the money went, then change one thing next month.",
  },
];

export function HowItWorks() {
  return (
    <section
      id="how-it-works"
      aria-labelledby="how-heading"
      className="mx-auto max-w-6xl scroll-mt-16 px-5 py-24 sm:px-8 sm:py-32"
    >
      <h2
        id="how-heading"
        className="max-w-xl text-4xl font-semibold tracking-[-0.03em] text-balance sm:text-5xl"
      >
        A simple monthly rhythm
      </h2>
      <ol className="mt-14 grid gap-10 md:grid-cols-3 md:gap-8">
        {steps.map((step, index) => (
          <li key={step.title} className="border-t-2 border-ink pt-6">
            <span
              aria-hidden="true"
              className="text-5xl font-semibold tracking-tight text-primary"
            >
              {index + 1}
            </span>
            <h3 className="mt-6 text-xl font-semibold tracking-tight">
              {step.title}
            </h3>
            <p className="mt-2 max-w-xs leading-relaxed text-pretty text-moss">
              {step.description}
            </p>
          </li>
        ))}
      </ol>
    </section>
  );
}

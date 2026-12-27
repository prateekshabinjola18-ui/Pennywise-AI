import Link from "next/link";

/** The name with its mark: a penny dropping into a slot. */
export function Logo() {
  return (
    <Link
      href="/"
      className="flex items-center gap-2.5 rounded-md font-semibold tracking-tight text-white outline-none focus-visible:ring-3 focus-visible:ring-copper-light/60"
    >
      <svg viewBox="0 0 28 28" aria-hidden="true" className="size-7">
        <path
          d="M5 17a9 9 0 0 1 18 0Z"
          className="fill-copper-light"
        />
        <rect x="2" y="19.5" width="24" height="3.5" rx="1.75" fill="#fff" />
      </svg>
      PennyWise AI
    </Link>
  );
}

import { Logo } from "@/components/landing/logo";

export default function AuthLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex flex-1 flex-col bg-mist">
      <header className="bg-ink">
        <div className="mx-auto flex h-16 max-w-6xl items-center px-5 sm:px-8">
          <Logo />
        </div>
      </header>
      <main className="flex flex-1 items-start justify-center px-5 py-10 sm:items-center">
        <div className="w-full max-w-md rounded-2xl border border-ink/10 bg-white p-6 text-ink shadow-sm sm:p-8">
          {children}
        </div>
      </main>
    </div>
  );
}

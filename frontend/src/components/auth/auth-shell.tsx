import Link from "next/link";
import { LayoutDashboard } from "lucide-react";

interface AuthShellProps {
  children: React.ReactNode;
  quote?: {
    text: string;
    author: string;
  };
}

const DEFAULT_QUOTE = {
  text: "Team Manager brings every project, seat, and teammate into one clear view — so we can stop hunting for context and start shipping.",
  author: "Your workspace dashboard",
};

export function AuthShell({ children, quote = DEFAULT_QUOTE }: AuthShellProps) {
  return (
    <div className="grid min-h-svh lg:grid-cols-2">
      <div className="flex flex-col gap-4 p-6 md:p-10">
        <div className="flex justify-center gap-2 md:justify-start">
          <Link href="/" className="flex items-center gap-2 font-medium">
            <div className="flex size-6 items-center justify-center rounded-md bg-primary text-primary-foreground">
              <LayoutDashboard className="size-4" />
            </div>
            Team Manager
          </Link>
        </div>
        <div className="flex flex-1 items-center justify-center">
          <div className="w-full max-w-xs">{children}</div>
        </div>
      </div>
      <div className="relative hidden overflow-hidden lg:block">
        <div
          className="absolute inset-0 bg-linear-to-br from-primary/90 via-primary to-primary/70"
          aria-hidden
        />
        <div
          className="absolute inset-0 opacity-20 mix-blend-soft-light"
          aria-hidden
          style={{
            backgroundImage:
              "radial-gradient(circle at 20% 20%, rgba(255,255,255,0.8) 0px, transparent 40%), radial-gradient(circle at 80% 0%, rgba(255,255,255,0.5) 0px, transparent 50%), radial-gradient(circle at 100% 100%, rgba(255,255,255,0.4) 0px, transparent 50%)",
          }}
        />
        <div
          className="absolute inset-0 opacity-10"
          aria-hidden
          style={{
            backgroundImage:
              "linear-gradient(rgba(255,255,255,0.15) 1px, transparent 1px), linear-gradient(to right, rgba(255,255,255,0.15) 1px, transparent 1px)",
            backgroundSize: "32px 32px",
          }}
        />
        <div className="relative z-10 flex h-full flex-col justify-end p-12 text-primary-foreground">
          <blockquote className="space-y-3">
            <p className="text-2xl font-medium leading-relaxed">
              &ldquo;{quote.text}&rdquo;
            </p>
            <footer className="text-sm opacity-80">&mdash; {quote.author}</footer>
          </blockquote>
        </div>
      </div>
    </div>
  );
}

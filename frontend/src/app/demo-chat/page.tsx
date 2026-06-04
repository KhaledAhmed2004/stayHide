import Link from "next/link";
import { ArrowLeft, Headphones, Sparkles, Zap } from "lucide-react";
import { ChatWidget } from "@/components/chat-widget";

export const metadata = {
  title: "Chat Demo · Team Manager",
  description: "Demo customer-facing chat widget — messages route to admin support inbox.",
};

export default function DemoChatPage() {
  return (
    <div className="min-h-screen bg-linear-to-br from-background via-muted/20 to-background">
      <header className="border-b bg-background/80 backdrop-blur">
        <div className="mx-auto flex max-w-5xl items-center justify-between px-6 py-4">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-sm font-semibold text-muted-foreground hover:text-foreground transition-colors"
          >
            <ArrowLeft className="size-4" />
            Back to dashboard
          </Link>
          <Link
            href="/support"
            className="inline-flex items-center gap-1.5 rounded-md border bg-background px-3 py-1.5 text-xs font-semibold hover:bg-muted transition-colors"
          >
            <Headphones className="size-3.5" />
            Open admin inbox →
          </Link>
        </div>
      </header>

      <main className="mx-auto max-w-3xl px-6 py-16">
        <div className="text-center">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-primary/10 px-3 py-1 text-xs font-semibold text-primary">
            <Sparkles className="size-3" />
            Customer-facing demo
          </span>
          <h1 className="mt-4 text-4xl font-bold tracking-tight">
            Chat-to-Ticket Hybrid Support
          </h1>
          <p className="mt-3 text-balance text-base text-muted-foreground">
            This page simulates the customer side. Click the chat bubble in the
            bottom-right corner to start a conversation. Your messages create a
            ticket in the admin inbox at <code className="font-mono text-xs">/support</code>.
            When admin replies, your widget updates instantly.
          </p>
        </div>

        <div className="mt-12 grid gap-4 md:grid-cols-3">
          <FeatureCard
            icon={Zap}
            title="Instant sync"
            body="Customer ↔ admin two-way real-time updates via shared mock store."
          />
          <FeatureCard
            icon={Headphones}
            title="Unified inbox"
            body="Every chat appears as a ticket alongside email & form submissions."
          />
          <FeatureCard
            icon={Sparkles}
            title="Persistent thread"
            body="Customer can leave and come back — full history preserved."
          />
        </div>

        <div className="mt-12 rounded-xl border bg-background p-6 shadow-sm">
          <h2 className="text-lg font-bold tracking-tight">How to test</h2>
          <ol className="mt-3 space-y-2 text-sm text-muted-foreground">
            <Step n={1}>
              Click the chat bubble (bottom-right). Enter your name & email
              first time.
            </Step>
            <Step n={2}>
              Send a message — it creates a new ticket with{" "}
              <code className="font-mono text-xs">source: chat</code>.
            </Step>
            <Step n={3}>
              Open <code className="font-mono text-xs">/support</code> in
              another tab. You&apos;ll see your new ticket at the top of the
              inbox.
            </Step>
            <Step n={4}>
              Reply from the admin side. Switch back to this tab — admin reply
              appears in your widget instantly.
            </Step>
            <Step n={5}>
              Continue the conversation back-and-forth. Close the widget and
              come back — your conversation is still there.
            </Step>
          </ol>
        </div>
      </main>

      <ChatWidget />
    </div>
  );
}

function FeatureCard({
  icon: Icon,
  title,
  body,
}: {
  icon: React.ElementType;
  title: string;
  body: string;
}) {
  return (
    <div className="rounded-xl border bg-background p-5 shadow-sm">
      <div className="flex size-9 items-center justify-center rounded-lg bg-primary/15 text-primary">
        <Icon className="size-4" />
      </div>
      <p className="mt-3 text-sm font-bold tracking-tight">{title}</p>
      <p className="mt-1 text-xs leading-relaxed text-muted-foreground">{body}</p>
    </div>
  );
}

function Step({ n, children }: { n: number; children: React.ReactNode }) {
  return (
    <li className="flex gap-3">
      <span className="flex size-5 shrink-0 items-center justify-center rounded-full bg-primary/15 text-[11px] font-bold text-primary">
        {n}
      </span>
      <span>{children}</span>
    </li>
  );
}

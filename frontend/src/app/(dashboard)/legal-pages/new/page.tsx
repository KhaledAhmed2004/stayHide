import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { LegalPageForm } from "@/components/legal-pages";

export default function NewLegalPagePage() {
  return (
    <div className="space-y-6 pb-10">
      <div className="space-y-3">
        <nav className="flex items-center gap-1.5 text-sm text-muted-foreground">
          <Link
            href="/legal-pages"
            className="hover:text-foreground transition-colors"
          >
            Legal Pages
          </Link>
          <ChevronRight className="size-4" />
          <span className="text-foreground">New page</span>
        </nav>
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-foreground">
            New Legal Page
          </h1>
          <p className="text-muted-foreground mt-1">
            Create a new legal document &mdash; privacy policy, terms of service,
            or any custom policy.
          </p>
        </div>
      </div>

      <LegalPageForm />
    </div>
  );
}

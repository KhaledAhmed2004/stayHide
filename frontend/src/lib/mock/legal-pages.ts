import type { LegalPage, LegalPageStatus } from "@/types";

export function slugify(text: string): string {
  return text
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, "")
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-")
    .replace(/^-+|-+$/g, "");
}

function uid(): string {
  return `lp_${Math.random().toString(36).slice(2, 10)}${Date.now().toString(36).slice(-4)}`;
}

function now(): string {
  return new Date().toISOString();
}

const seed: LegalPage[] = [
  {
    id: "lp_privacy_001",
    title: "Privacy Policy",
    slug: "privacy-policy",
    status: "published",
    content: `<h2>Privacy Policy</h2><p>This Privacy Policy explains how we collect, use, and protect your personal information when you use our services.</p><h3>Information We Collect</h3><ul><li>Account information (name, email)</li><li>Usage data and analytics</li><li>Device and browser information</li></ul><p>We <strong>never</strong> sell your data to third parties.</p>`,
    createdAt: "2026-01-15T10:00:00.000Z",
    updatedAt: "2026-03-22T14:30:00.000Z",
  },
  {
    id: "lp_terms_001",
    title: "Terms of Service",
    slug: "terms-of-service",
    status: "published",
    content: `<h2>Terms of Service</h2><p>By accessing our platform, you agree to be bound by these terms.</p><h3>Acceptable Use</h3><p>You agree not to misuse the service or help anyone else do so.</p><ol><li>No unauthorized access</li><li>No scraping or automated abuse</li><li>No violation of applicable laws</li></ol>`,
    createdAt: "2026-01-15T10:00:00.000Z",
    updatedAt: "2026-04-01T09:15:00.000Z",
  },
  {
    id: "lp_cookie_001",
    title: "Cookie Policy",
    slug: "cookie-policy",
    status: "draft",
    content: `<h2>Cookie Policy</h2><p>We use cookies to improve your experience, analyze traffic, and personalize content.</p><p>You can disable cookies in your browser settings, though some features may not work correctly.</p>`,
    createdAt: "2026-02-10T12:00:00.000Z",
    updatedAt: "2026-04-18T16:45:00.000Z",
  },
  {
    id: "lp_refund_001",
    title: "Refund Policy",
    slug: "refund-policy",
    status: "draft",
    content: `<h2>Refund Policy</h2><p>We offer refunds within <strong>14 days</strong> of purchase for eligible plans.</p><p>Contact support with your order details to initiate a refund.</p>`,
    createdAt: "2026-03-05T08:20:00.000Z",
    updatedAt: "2026-03-05T08:20:00.000Z",
  },
];

let store: LegalPage[] = [...seed];

export function listLegalPages(): LegalPage[] {
  return [...store].sort(
    (a, b) => new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime()
  );
}

export function getLegalPage(id: string): LegalPage | undefined {
  return store.find((p) => p.id === id);
}

export function getLegalPageBySlug(slug: string): LegalPage | undefined {
  return store.find((p) => p.slug === slug);
}

export interface LegalPageInput {
  title: string;
  slug: string;
  content: string;
  status: LegalPageStatus;
}

export function createLegalPage(input: LegalPageInput): LegalPage {
  const finalSlug = input.slug.trim() || slugify(input.title);
  if (store.some((p) => p.slug === finalSlug)) {
    throw new Error(`A page with slug "${finalSlug}" already exists`);
  }
  const page: LegalPage = {
    id: uid(),
    title: input.title.trim(),
    slug: finalSlug,
    content: input.content,
    status: input.status,
    createdAt: now(),
    updatedAt: now(),
  };
  store = [page, ...store];
  return page;
}

export function updateLegalPage(
  id: string,
  input: LegalPageInput
): LegalPage {
  const idx = store.findIndex((p) => p.id === id);
  if (idx === -1) throw new Error("Page not found");
  const finalSlug = input.slug.trim() || slugify(input.title);
  if (store.some((p) => p.slug === finalSlug && p.id !== id)) {
    throw new Error(`A page with slug "${finalSlug}" already exists`);
  }
  const updated: LegalPage = {
    ...store[idx],
    title: input.title.trim(),
    slug: finalSlug,
    content: input.content,
    status: input.status,
    updatedAt: now(),
  };
  store = store.map((p) => (p.id === id ? updated : p));
  return updated;
}

export function deleteLegalPage(id: string): void {
  store = store.filter((p) => p.id !== id);
}

export function duplicateLegalPage(id: string): LegalPage {
  const source = getLegalPage(id);
  if (!source) throw new Error("Page not found");
  let copySlug = `${source.slug}-copy`;
  let n = 1;
  while (store.some((p) => p.slug === copySlug)) {
    n += 1;
    copySlug = `${source.slug}-copy-${n}`;
  }
  const copy: LegalPage = {
    id: uid(),
    title: `${source.title} (Copy)`,
    slug: copySlug,
    content: source.content,
    status: "draft",
    createdAt: now(),
    updatedAt: now(),
  };
  store = [copy, ...store];
  return copy;
}

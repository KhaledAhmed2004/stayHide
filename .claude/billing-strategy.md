# Subscription & Billing Strategy Guide

> **Purpose:** SaaS app er subscription monetize korar industry-standard playbook. Real companies, verified facts, no marketing fluff.
> **Last reviewed:** 2026-04 (latest Apple/Google policies post-DMA + Epic ruling)
> **Project context:** Team Manager = B2B workspace SaaS → ei guide tomar product er jonno directly applicable.

---

## TL;DR — Decision in one minute

```
B2B SaaS / dashboard product?  → Stripe (web)            ← YOU ARE HERE
B2C consumer mobile app?        → RevenueCat (iOS + Android + Web)
Bangladesh-based, global users? → Paddle or Lemon Squeezy (Merchant of Record)
```

Team Manager B2B tool — **Stripe web-only**. App banale "Manage on web" link, no IAP. App Store Guideline **3.1.3(b)** explicitly exempts business tools.

---

## Section 1: App Store / Play Store rules (verified 2024-2026)

### Apple App Store

| Rule | Detail | Source |
|---|---|---|
| Standard commission | **30%** of subscription | App Store Review Guidelines |
| Subscription year-2+ | **15%** (after 1 year of paid subscription) | Subscriptions guideline |
| Small Business Program | **15%** for devs earning <$1M/year worldwide | Apple Small Business Program |
| EU DMA (March 2024) | Third-party payments allowed; **17%** commission + **€0.50 Core Technology Fee** per install over 1M annual installs | Digital Markets Act compliance |
| US external links (Aug 2024) | Apps can link to external web payment in US after Epic vs Apple ruling | Court order |
| **B2B exemption (3.1.3(b))** | Apps "used by businesses (not the general public)" can use any payment method | App Store Review Guideline 3.1.3(b) |
| Reader apps (3.1.3(a)) | Netflix/Spotify/Kindle type — can link to external account creation, no in-app payment for content | Reader Apps program |

**Practical impact for B2B SaaS:**
- Slack, Notion, Linear, Asana, Figma — shob iOS app e Apple IAP **na** use kore
- Apple ke explicitly bolte hoy: "This is a B2B tool"
- App e direct "Subscribe" button na rakho — "Manage subscription on web" link rakho

### Google Play Store

| Rule | Detail |
|---|---|
| Standard commission | **30%** for first $1M annual revenue, **15%** above that (per developer) |
| Subscription | **15%** flat (since 2022) |
| User Choice Billing | Active in EU, India, Indonesia, Japan, Brazil, S. Korea — devs can offer Stripe alongside Play Billing for **11% off** Google's commission |
| External offers | Allowed in some markets, **15-26%** commission tier |
| **B2B exemption** | Same as Apple — internal business apps exempt |

### Bottom line
- **Digital subscription consumed in-app** → IAP mandatory (with regional exceptions above)
- **Physical goods / real-world services** (Uber, DoorDash, Amazon) → external payment always allowed
- **B2B tools** → external payment allowed
- **Consumer "reader" content** (already-purchased) → external sign-up allowed, no in-app purchase

---

## Section 2: B2B Exemption (key for Team Manager)

App Store Review Guideline **3.1.3(b)** verbatim:
> *"Business Services: If your app is only intended for use by employees of a single company, organization, or institution... you may use payment methods other than IAP."*

But **interpreted broadly** by Apple in practice:
- Slack — multi-org, used by businesses → Stripe ✓
- Notion — multi-org → Stripe ✓
- Linear — engineering teams → Stripe ✓
- Asana, ClickUp, Monday, Trello, Basecamp, Airtable — shob Stripe

**Litmus test Apple uses:**
1. App require account / sign-in?
2. Subscription billed at organization level (not individual consumer)?
3. Marketing copy targets businesses ("for teams")?
4. Pricing tier structure suggests B2B (per-seat pricing)?

If yes to most → exempt.

**Tomar Team Manager** clearly fits — workspace, multi-user, per-seat pricing, "for teams". App Store approval e koshto hobe na.

---

## Section 3: Payment processor comparison

### Stripe
**Best for:** B2B SaaS, US/EU/UK markets, devs who want full control

| Aspect | Detail |
|---|---|
| Fees (US) | 2.9% + $0.30 per successful charge |
| Fees (international) | +1% for cross-border |
| Tax | Stripe Tax addon — auto-calculate VAT/GST in 50+ countries |
| Invoicing | Built-in (Stripe Invoicing) |
| Customer portal | Free pre-built portal — users self-serve |
| API quality | Industry gold standard |
| Bangladesh support | **Direct na** (use Paddle / Lemon Squeezy / Stripe Atlas LLC route) |

### Paddle
**Best for:** Solo devs, indie hackers, Bangladesh/India devs, "set and forget" tax compliance

| Aspect | Detail |
|---|---|
| Model | **Merchant of Record** — Paddle handles tax/VAT/refund disputes globally |
| Fees | **5% + $0.50** per transaction |
| Bangladesh support | ✓ (no LLC needed) |
| Customer ownership | Paddle is technically the seller of record |
| Used by | Sketch, Tailwind UI, Userpilot, Spline, many indie SaaS |

### Lemon Squeezy
**Best for:** Indie devs, digital products, simpler than Paddle

| Aspect | Detail |
|---|---|
| Model | Merchant of Record |
| Fees | **5% + 50¢** |
| Bangladesh support | ✓ |
| Acquired by Stripe (2024) | Now part of Stripe family — long-term roadmap unclear |
| Used by | Many small/mid SaaS, course creators |

### RevenueCat
**Best for:** B2C apps with iOS + Android, hybrid mobile/web subscriptions

| Aspect | Detail |
|---|---|
| Model | Subscription middleware — handles IAP receipt validation, webhooks, customer state |
| Fees | Free up to **$2.5K MTR** (Monthly Tracked Revenue), then **1%** of MTR |
| Coverage | iOS, Android, web, Stripe, Paddle, Amazon |
| Used by | Headspace, ClassPass, Notion (limited use), VSCO, Buffer |

### Comparison snapshot

| Processor | Fee | MoR (handles tax) | Bangladesh OK | Best for |
|---|---|---|---|---|
| **Stripe** | ~3% | No (Stripe Tax addon ~0.4%) | Indirect | B2B web SaaS, US/EU |
| **Paddle** | ~5.5% | Yes | ✓ | Indie SaaS, global tax handled |
| **Lemon Squeezy** | ~5.5% | Yes | ✓ | Small SaaS, simpler than Paddle |
| **RevenueCat** | 1% | No (sits on top of IAP/Stripe) | Indirect | B2C mobile subscriptions |

---

## Section 4: Architecture patterns

### Pattern 1: Web-first B2B (recommended for Team Manager)

```
┌──────────────────────────────────────────┐
│ Web app (your dashboard)                  │
│  - User clicks "Upgrade to Pro"           │
│  - Stripe Checkout opens                  │
│  - Card charged                           │
│  - Webhook to your backend                │
└────────────────┬─────────────────────────┘
                 │
                 ▼
┌──────────────────────────────────────────┐
│ Backend                                   │
│  - Receive Stripe webhook                 │
│  - Update user.subscription = "pro"       │
│  - Grant entitlement                      │
└────────────────┬─────────────────────────┘
                 │
                 ▼
┌──────────────────────────────────────────┐
│ Mobile app (companion, optional)          │
│  - User signs in                          │
│  - GET /me → { plan: "pro" }              │
│  - Unlock pro features                    │
│  - "Manage subscription" → opens web      │
└──────────────────────────────────────────┘
```

**Used by:** Slack, Notion, Linear, Asana, Figma, Monday, ClickUp, Loom
**Apple/Google fee:** 0%
**Compliance:** Guideline 3.1.3(b) exempt

### Pattern 2: Hybrid B2C (for consumer apps)

```
┌────────────────────────────────────────────────┐
│ User can subscribe from EITHER:                 │
│  Web (Stripe) ←→ Mobile (Apple IAP / Play)     │
└────────────────┬───────────────────────────────┘
                 │
                 ▼
┌────────────────────────────────────────────────┐
│ RevenueCat (unified subscription state)         │
│  - Validates iOS/Android receipts               │
│  - Syncs with Stripe                            │
│  - Single user.entitlement source of truth      │
└────────────────┬───────────────────────────────┘
                 │
                 ▼
┌────────────────────────────────────────────────┐
│ Your backend → grants access on any platform    │
└────────────────────────────────────────────────┘
```

**Used by:** Headspace, Calm, Strava, Tinder, Duolingo
**Apple/Google fee:** 15-30% on mobile, ~3% on web
**Pricing trick:** App e price 30% beshi ($49 web → $69 iOS) so margin same

---

## Section 5: Real company breakdown

### Slack
- **Web only** Stripe subscription
- iOS/Android app: no purchase UI at all
- Workspace admin manages billing on web
- Annual contracts via Stripe Invoicing for enterprise

### Notion
- Web Stripe primary
- iOS app says "Upgrade your plan from notion.so" (literal text)
- Personal Pro available on iOS via web sign-up only
- Team/Enterprise web only

### Linear
- 100% Stripe web
- No mobile purchase flow
- Customer portal via Stripe

### Spotify
- "Reader app" exemption
- iOS app: no in-app purchase since 2016
- Subscribe on web → sign in to app
- iOS users sees "You can't upgrade in the app" message

### Netflix
- Same as Spotify — web-only signup
- iOS/Android shows "You can't sign up for Netflix in the app"
- Apple sued over this — Apple lost (2024 Epic ruling indirectly applies)

### Headspace (B2C example for contrast)
- Mobile-first, IAP primary
- Uses RevenueCat for cross-platform subscription state
- Web subscription also available
- Pays 15-30% on iOS, ~3% on web

### Stripe Atlas LLC (Bangladesh dev workaround)
- Many BD-based SaaS founders form a US LLC via Stripe Atlas (~$500 setup)
- Then can use Stripe directly
- US tax handling required (Form 1120 + Schedule C)
- Worth it if scale > $50K/year, otherwise Paddle/Lemon Squeezy easier

---

## Section 6: RevenueCat — detailed criteria (kokhon use korbe)

> Quick rule: **RevenueCat add koro shudhu jodi tomar app neeche er 3 ta condition er moddhe 1ta o satisfy kore**.

### Condition 1: B2C consumer app banacho

**Definition:** Individual end-user direct app theke pay kore — workspace/team na, single person account.

**Examples:**
- Headspace — meditation app, $69.99/year per person
- Duolingo Super — language learning, $83.99/year per person
- Calm — sleep stories, $69.99/year per person
- Strava — run/cycle tracking, $79.99/year per person
- VSCO — photo editing, $29.99/year per person

**Why RevenueCat needed for B2C:**
- App Store Guideline 3.1.3(b) **B2B exemption applicable na** — consumer apps must use IAP
- Apple StoreKit 2 + Google Play Billing both manually integrate korte hobe
- Receipt validation server-side complex (signed JWT, periodic re-verification)
- Cross-platform sync (user iOS e subscribe → Android e download → same subscription)
- RevenueCat ei shob "boilerplate" handle kore — 1% fee tomar engineering 6 month bachay

**Tomar product check:**
- Team Manager → multi-user workspace, per-seat pricing → **B2B** → RevenueCat **lagbe na**
- Headspace-style meditation app banale → **B2C** → RevenueCat **valuable**

### Condition 2: Mobile-first — users phone e signup kore

**Definition:** Tomar primary user acquisition flow mobile theke shuru hoy. Users App Store / Play Store theke download kore, app er bitor signup kore, app er bitor subscribe kore.

**Examples of mobile-first products:**
- Tinder, Bumble (dating)
- Headspace, Calm (wellness)
- Strava (fitness)
- TikTok, Instagram (social — no sub but mobile-first)
- Duolingo (education)
- Most casual mobile games

**Examples of NOT mobile-first (web-first):**
- Slack, Notion, Linear, Figma → web e signup, app companion
- ChatGPT — web+mobile dual but web primary
- Google Drive, Dropbox — web primary
- Tomar Team Manager — admin dashboard primary, mobile companion

**Why mobile-first triggers RevenueCat need:**
- User mobile e ache → only payment option = IAP (Apple/Google er rule)
- User onboarding flow e "subscribe" step phone e — payment must work seamlessly
- Web payment pathway secondary or absent
- Apple/Google fee mandatory on this revenue path (unless EU/US external links)
- RevenueCat handles cross-platform: user iOS e subscribe → Android e same access

**Architecture difference:**

```
Web-first (your Team Manager case):
  Web signup → Stripe payment → DB record
  Mobile app → reads DB, no payment UI

Mobile-first (Headspace case):
  iOS signup → Apple IAP → RevenueCat validates → DB record
  Android signup → Google Play → RevenueCat validates → DB record
  Web (optional) → Stripe → RevenueCat aggregates → DB record
```

### Condition 3: App Store discoverability key acquisition channel

**Definition:** Tomar new users er notable % comes from App Store / Play Store search ar browsing — paid ads na, organic ranking + featured apps theke.

**How to know if this applies:**
- Tomar product e App Store Optimization (ASO) significant team hobe
- App Store keywords ranking strategy think korbe
- App Store featured opportunities ke valuable monoy
- App Store reviews ar ratings business-critical
- Mobile app downloads conversion funnel er top-of-funnel

**Examples of products where App Store = main acquisition:**
- **Photo/video editors**: VSCO, Lightroom Mobile — users search "photo editor" on App Store
- **Fitness/wellness**: Calm, Headspace, MyFitnessPal — health category browsing
- **Games**: Pretty much all mobile games — App Store discoverability is everything
- **Utility apps**: 1Password (consumer), CamScanner — App Store search dominant
- **Productivity solo**: Things 3, Bear, Drafts — single-user productivity apps

**Examples where App Store NOT primary acquisition:**
- B2B SaaS — acquisition via content marketing, sales, referrals (Linear, Notion blog/Twitter)
- Enterprise tools — sales team driven (Slack, Asana enterprise sales)
- Word-of-mouth network products — communities, marketplaces
- **Tomar Team Manager** — workspace tool, acquisition will be via team admin sign-up on web, then they invite team members. App Store SEO irrelevant.

**Why this triggers RevenueCat need:**
- App Store discoverability requires app must be **smooth from download to subscription**
- User downloads app → tries it → subscribes — full flow on mobile
- App Store reviews dependent on subscribe flow being perfect
- IAP is the only reliable subscribe path (external links friction = lower conversion)
- A/B testing pricing/offers across iOS/Android/Web requires unified system → RevenueCat

### Decision matrix (use this)

| Question | Yes | No |
|---|---|---|
| Q1. B2C consumer app (single-user accounts)? | Add 1 point | 0 |
| Q2. Primary signup flow on mobile? | Add 1 point | 0 |
| Q3. App Store organic discoverability key channel? | Add 1 point | 0 |

**Score interpretation:**
- **0 points** → Stripe web only (your Team Manager case)
- **1 point** → Stripe web only, mobile companion. RevenueCat probably overkill.
- **2-3 points** → RevenueCat strongly recommended

### What does RevenueCat actually do (concrete)

```
Without RevenueCat (raw IAP integration):
─────────────────────────────────────────
You write:
- iOS StoreKit 2 client code
- Android Google Play Billing client code
- Apple receipt validation backend (with JWS verification)
- Google receipt validation backend
- Webhook listeners for App Store Server Notifications v2
- Webhook listeners for Google Real-time Developer Notifications
- Subscription state machine (intro → active → grace → expired → ...)
- Cross-platform user mapping (one user, two store accounts)
- A/B test infrastructure for pricing
- Dunning recovery
- Refund handling
- Family sharing (iOS specific)
- Subscription offers (intro, win-back, upgrade)
- Customer support tools

Estimated work: 3-6 senior engineer-months. Ongoing maintenance: 20% of one engineer.

With RevenueCat (1% fee):
────────────────────────────
import Purchases from "react-native-purchases";
await Purchases.configure({ apiKey, appUserID });
const offerings = await Purchases.getOfferings();
const { customerInfo } = await Purchases.purchasePackage(pkg);
if (customerInfo.entitlements.active["pro"]) { /* grant access */ }

Estimated work: 1-2 weeks integration. Ongoing: ~0.
```

For B2C subscription apps with mobile primary surface, **RevenueCat = best ROI tool in the industry**. For B2B SaaS like Team Manager, **don't bother**.

---

## Section 7: Decision tree

```
Q1: Tomar product B2B (teams, businesses) na B2C (individual consumers)?
    ├── B2B → Q2
    └── B2C → Q3

Q2: Web e dashboard ache, mobile shudhu companion?
    ├── Yes → Stripe (web only)               ✓ DONE
    └── Mobile-first B2B (rare) → RevenueCat (still B2B exempt)

Q3: Mobile-first user acquisition?
    ├── Yes (App Store ads work) → RevenueCat + IAP primary
    └── No (web signup primary) → Stripe, mobile companion

Q4 (Bangladesh devs only): Stripe access ache?
    ├── Yes (Atlas LLC ba similar) → Stripe
    └── No → Paddle (best for SaaS) ba Lemon Squeezy (simpler)
```

---

## Section 8: Implementation checklist (Stripe + B2B path)

### Backend essentials
- [ ] Stripe account verified (or Paddle for BD)
- [ ] `stripe` SDK installed (`npm install stripe`)
- [ ] Webhook endpoint at `/api/webhooks/stripe`
- [ ] Webhook signature verification (`stripe.webhooks.constructEvent`)
- [ ] DB columns: `stripe_customer_id`, `stripe_subscription_id`, `plan`, `status`, `current_period_end`
- [ ] Webhook handlers:
  - [ ] `customer.subscription.created` → set plan
  - [ ] `customer.subscription.updated` → update plan/status
  - [ ] `customer.subscription.deleted` → mark canceled
  - [ ] `invoice.payment_failed` → set status=past_due
  - [ ] `invoice.payment_succeeded` → log
- [ ] Idempotency — webhooks can be delivered twice; check event.id

### Frontend essentials
- [ ] Stripe Checkout for purchase flow (hosted by Stripe — fastest)
- [ ] OR Stripe Elements for embedded card input (more control, more work)
- [ ] Stripe Customer Portal redirect for "Manage billing" (one API call)
- [ ] Subscription status fetched from your backend, not Stripe directly
- [ ] Loading + error states for billing operations

### Compliance / legal
- [ ] Privacy Policy mentions payment processor
- [ ] Terms of Service includes refund policy
- [ ] PCI compliance — Stripe handles, you NEVER store card data
- [ ] EU customers — Stripe Tax handles VAT (or Paddle/LS as MoR)
- [ ] Subscription cancellation policy clearly disclosed

### Mobile app (when added)
- [ ] **No** Apple StoreKit / Play Billing setup needed
- [ ] App calls `GET /api/me` → returns subscription state
- [ ] "Manage subscription" button opens web in Safari View Controller / Custom Tab
- [ ] App Store Connect: declare under "Business Services" category if asked
- [ ] Privacy nutrition label: declare "Payments data — collected, linked to user"

---

## Section 9: Pricing strategy (proven patterns)

### Tier structure (5-tier max, 4-tier ideal)
```
Free       → No card, limited (anchor + acquisition)
Starter    → $19/mo  (your "starter SMBs")
Pro        → $49/mo  (your highlighted tier — "most popular")
Enterprise → "Contact sales" (custom; targets >$1k MRR deals)
```

**Why these specific psychology hooks:**
- Free tier as growth funnel (Notion, Slack, Linear all freemium)
- "Most popular" badge on middle tier (decoy effect — Pro looks like best value)
- Enterprise hides price → forces sales call → larger ACV

### Annual vs Monthly
- Industry standard: **annual = 2 months free** (~17% discount) OR **20% off**
- Annual conversion = 30-50% of paying users in B2B
- Cash flow benefit huge — you get $470 upfront vs $49/mo

### Trial strategy
- **14-day free trial, card required** = highest conversion (Slack, Vercel use this)
- **No card required** trial → lower conversion but higher signup
- For SMB/PLG products: card required generally wins

### Per-seat pricing (B2B norm)
- Most B2B SaaS uses per-seat: e.g., $10/user/month
- Predictable, scales with customer growth
- Tomar current `seatLimit` model is the right abstraction

### Avoid these traps
- ❌ Negotiable list price → train customers to negotiate (only Enterprise should)
- ❌ Too many tiers (>5) → analysis paralysis
- ❌ Hidden fees → high-trust buyers churn fast
- ❌ Free trial WITHOUT card → freeloaders skew analytics

---

## Section 10: Bangladesh-specific notes

### Stripe access
Stripe direct support **nai** Bangladesh e (as of 2026). Options:

1. **Stripe Atlas LLC** — form US LLC ($500 + ongoing tax)
2. **Paddle** — direct BD support, MoR ✓
3. **Lemon Squeezy** — direct BD support, MoR ✓ (now Stripe-owned)
4. **2Checkout (now Verifone)** — older option, BD support
5. **Razorpay International** — limited
6. **Local: bKash, Nagad, SSLCommerz** — BDT only, useful for BD-customer SaaS

### For global SaaS targeting US/EU customers
**Recommended: Paddle**
- 5% + $0.50 fee
- They handle US/EU/UK VAT, sales tax, GST
- Bank deposit to BD bank in USD via TT
- Subscription support, prorations, dunning
- Used by many BD/India-based SaaS founders

### Tax (BD perspective)
- Income from foreign customers → reportable as service export
- Service export to non-residents: 0% VAT in BD
- Income tax on foreign earning per BD slabs
- Bangladesh Bank: SWIFT/wire transfers >$5K may need declaration

---

## Section 11: Common mistakes to avoid

1. **Storing card data yourself** — illegal without PCI-DSS Level 1. Always use processor's tokens.

2. **Not using webhooks** — if you only update DB on success response, missed events = data drift. Webhook is single source of truth.

3. **Trusting client-side subscription state** — always validate with backend. Client can fake.

4. **Hard delete on cancel** — don't delete user data. Set `canceled_at`, retain grace period.

5. **No proration** — when user upgrades mid-cycle, charge prorated amount. Stripe handles automatically with `proration_behavior: "create_prorations"`.

6. **Annual lock-in without escape** — let users cancel annual, refund prorated, retain trust.

7. **Aggressive dunning** — Stripe Smart Retries handle 4 attempts over 4 weeks. More = chargeback risk.

8. **No grace period** — past-due users locked out instantly = high churn. Industry standard: 7-14 day grace.

9. **Pricing in app store $$ tiers** — Apple uses "tier" pricing ($0.99, $1.99, $2.99... $9.99, $14.99). If using IAP, plan around these tiers.

10. **Forgetting to handle currency** — global SaaS should localize price (Stripe + Paddle support this).

---

## Section 12: Final recommendation for Team Manager

```
✓ Stripe (web-only billing) — current /billing dashboard architecture is correct
✓ B2B exemption — no Apple/Google IAP needed, ever
✓ Mobile app (future) → companion only, "Manage on web" link
✓ Per-seat pricing → already in your `seatLimit` model
✓ Annual = 20% off → already in BILLING_PLANS
✓ Free / Starter / Pro / Enterprise tiers → standard B2B SaaS structure

✗ Don't add RevenueCat — over-engineering for B2B
✗ Don't add IAP — Apple/Google tax = 15-30% revenue lost
✗ Don't show subscribe button in mobile app — Guideline violation risk
```

**Next concrete step when ready to ship:**

Backend service file structure (placeholder paths matching your project):
```
backend/
├── services/
│   └── billing.service.ts      ← Stripe subscription logic
├── webhooks/
│   └── stripe.webhook.ts       ← Webhook handler
├── routes/
│   └── billing.routes.ts       ← /api/checkout, /api/portal, /api/me
└── lib/
    └── stripe.ts               ← Stripe SDK init
```

Frontend changes when wiring real Stripe:
- Replace `lib/mock/billing.ts` with real API calls to `/api/billing/*`
- "Upgrade plan" button → POST `/api/billing/checkout` → returns Stripe Checkout URL → `window.location = url`
- "Manage billing" button → POST `/api/billing/portal` → returns Stripe Customer Portal URL → `window.location = url`
- Subscription state hook fetches from `/api/me` instead of mock store

---

## Section 13: Codebase walkthrough — `/billing` already gives you a Stripe-ready architecture

> **Context:** Claim ta clarify kori — "Stripe = primary billing, jeta tomar already `/billing` page e ache."
> Eta mock data diye banano, but **architecture production-grade** — Stripe wire korte engineering work minimal.

### "Primary billing" mane ki

**Primary billing** = tomar app er **revenue collection main system** — kothay charge hobe, kar account theke, koto, kobe — eshob handle korar central layer.

Industry e 2 ta path:
- **Stripe** (or Paddle/Lemon Squeezy) = primary billing for **web** subscriptions
- **Apple IAP / Google Play Billing** = primary billing for **mobile-first** subscriptions

Tomar Team Manager B2B SaaS → **Stripe = best primary billing choice** (Slack/Notion/Linear all proven).

### Mock-first development (industry pattern)

Successful SaaS startups e common pattern:

```
Phase 1: Build full UI with mock data
   ↓ (validate UX, iterate quickly, no backend cost)
Phase 2: Wire real backend API
   ↓ (frontend mostly unchanged)
Phase 3: Connect to payment processor (Stripe)
   ↓ (frontend completely unchanged — backend just calls real Stripe)
Phase 4: Production
```

**Tomar codebase ekhon Phase 1 complete** — full UI with mock data ready. Phase 2-3 backend kaaj.

### What `/billing` page e already ache

[frontend/src/app/(dashboard)/billing/page.tsx](frontend/src/app/(dashboard)/billing/page.tsx) e:

```
UI Section                        Mock data source                   Production data source (future)
────────────────────────────      ──────────────────────────────     ────────────────────────────────────
SubscriptionStats (MRR/ARR)   ←   computeMetrics()                ←  GET /api/billing/metrics
                                  in lib/mock/billing.ts             (backend computes from Stripe)

MrrTrendChart                 ←   computeMrrTrend() generated     ←  GET /api/billing/mrr-trend
                                                                     (backend reads stripe.subscriptions.list)

PlanDistributionCard          ←   computePlanDistribution()       ←  GET /api/billing/plan-distribution

AttentionAlerts (past_due)    ←   filtered subscriptions array    ←  GET /api/billing/alerts
                                                                     (filter by status=past_due)

SubscriptionsTable            ←   25 hardcoded customer seeds     ←  GET /api/billing/subscriptions
                                                                     (list from Stripe + your DB)

SubscriptionDetailsSheet      ←   same array, individual lookup   ←  GET /api/billing/subscriptions/:id

PlatformInvoicesCard          ←   10 hardcoded invoice seeds      ←  GET /api/billing/invoices
                                                                     (stripe.invoices.list)

Cancel button                 →   cancelSubscription(id) mock     →  POST /api/billing/subscriptions/:id/cancel
                                                                     (stripe.subscriptions.cancel)

Change plan dropdown          →   changeCustomerPlan() mock       →  POST /api/billing/subscriptions/:id/plan
                                                                     (stripe.subscriptions.update)

Retry payment                 →   retryPayment() mock             →  POST /api/billing/subscriptions/:id/retry
                                                                     (stripe.invoices.pay)
```

**UI components, types, hooks — kichu change na korte hobe.** Shudhu data source mock theke real Stripe.

### Concrete transformation example

#### Right now (mock state)

[components/billing/subscriptions-table.tsx](frontend/src/components/billing/subscriptions-table.tsx) e Cancel button:

```tsx
<DropdownMenuItem
  onClick={() => {
    cancelSubscription(sub.id);  // ← mock function
    toast.success(`${sub.customerName} canceled`);
  }}
>
  Cancel subscription
</DropdownMenuItem>
```

`cancelSubscription` function [lib/mock/billing.ts](frontend/src/lib/mock/billing.ts) e ache — local array e status update kore. Page reload e everything reset (mock characteristic).

#### Production version (real Stripe)

```tsx
<DropdownMenuItem
  onClick={async () => {
    const res = await fetch(
      `/api/billing/subscriptions/${sub.id}/cancel`,
      { method: "POST" }
    );
    if (res.ok) {
      toast.success(`${sub.customerName} canceled`);
      // useSubscriptions hook auto-refreshes
    }
  }}
>
  Cancel subscription
</DropdownMenuItem>
```

Backend (separate repo) e:

```ts
// backend
import Stripe from "stripe";
const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!);

app.post("/api/billing/subscriptions/:id/cancel", async (req, res) => {
  const { id } = req.params;

  // Real Stripe API call
  await stripe.subscriptions.cancel(id);

  // Update your DB
  await db.subscriptions.update({
    where: { stripeId: id },
    data: { status: "canceled", canceledAt: new Date() },
  });

  res.json({ ok: true });
});
```

### What's "already there" vs what's missing

**Already built (frontend):**
- ✓ Type definitions ([types/index.ts](frontend/src/types/index.ts))
  - `CustomerSubscription`, `Invoice`, `PlanTier`, `BillingPlan`, `PlatformMetrics`, `MrrTrendPoint`
- ✓ Mock store with reactive subscribe/emit ([lib/mock/billing.ts](frontend/src/lib/mock/billing.ts))
  - 25 fake customers, 10 fake invoices, MRR trend generator, plan distribution computer
- ✓ Hooks abstraction ([hooks/use-billing.ts](frontend/src/hooks/use-billing.ts))
  - `useSubscriptions`, `usePlatformMetrics`, `useMrrTrend`, `usePlanDistribution`, `usePlatformInvoices`
  - Identity-stable caches (no infinite re-renders)
- ✓ All admin UI components
  - `SubscriptionStats` (KPI cards)
  - `MrrTrendChart` (Recharts area)
  - `PlanDistributionCard` (donut + breakdown)
  - `AttentionAlerts` (past-due + trials ending)
  - `SubscriptionsTable` (search + filters + actions + pagination + CSV export)
  - `SubscriptionDetailsSheet` (slide-out drawer with full management)
  - `PlatformInvoicesCard` (recent invoices with customer column)
- ✓ All admin actions wired (cancel, pause, resume, retry, changePlan, extendTrial)
- ✓ Industry-standard UX patterns (row click → drawer, action menu, color-coded alerts, indeterminate checkboxes, etc.)

**Missing for production (backend repo):**
- ✗ Stripe SDK initialization
- ✗ Backend API routes (`/api/billing/*`)
- ✗ Webhook handler with signature verification
- ✗ DB schema for subscriptions, customers, invoices
- ✗ Webhook event handlers (subscription.created, .updated, .deleted; invoice.payment_succeeded, .payment_failed)
- ✗ Stripe Customer Portal redirect endpoint
- ✗ Stripe Checkout session creation endpoint
- ✗ Real Stripe account + product/price IDs

### Mental model — "frontend is the Stripe-shaped contract"

Think like this:

```
Mock world                        Production world
────────────                      ──────────────────────────────────
mock store                  →     Stripe API (via your backend)
fake customer subscriptions →     real customer subscriptions
in-memory mutations         →     API calls + Stripe webhooks
local emit() reactivity     →     SWR/React Query revalidation
seed data                   →     real customer data in DB
```

**Tomar UI tested + ready** — only data layer swap baki. Eta-i industry best practice — **mock-first frontend development**.

### Why this approach valuable

1. **Validate UX before backend cost** — admins use mock /billing, give feedback, you iterate
2. **No payment processor lock-in** — frontend doesn't know if it's Stripe/Paddle/anything
3. **Easier testing** — mock store great for E2E tests
4. **Faster prototyping** — engineering can build new features without waiting for backend
5. **Type safety end-to-end** — TypeScript types match what API will return

### Why "Stripe-shaped"

The mock store mimics Stripe's API model:
- Customer ID + Subscription ID structure
- Invoice with status transitions (paid/pending/failed/refunded)
- Plan tiers + billing cycles
- Webhook-style events (subscribe/emit pattern)

So when wiring real Stripe, the data shape from `stripe.subscriptions.list` will map nearly 1:1 to your existing `CustomerSubscription` type. Minimal transformation needed.

### Visual flow comparison

#### Right now (mock — page reload erases changes)
```
User clicks "Cancel"
  ↓
React calls cancelSubscription(id)  [lib/mock/billing.ts]
  ↓
Local array updated
  ↓
emit() → all hooks re-render
  ↓
UI updated instantly
  ↓
Page refresh = all changes lost (mock characteristic)
```

#### Production (real Stripe — persisted)
```
User clicks "Cancel"
  ↓
React: fetch("/api/billing/cancel", { method: "POST" })
  ↓
Backend → stripe.subscriptions.cancel()
  ↓
Stripe processes → fires webhook back to your backend
  ↓
Webhook handler updates DB
  ↓
Frontend re-fetches subscription list
  ↓
UI updated (this time persisted)
  ↓
Page refresh = changes still there (DB)
```

### TL;DR — "what you already have at /billing"

- **Stripe = main system** for collecting subscription revenue (industry best practice for B2B SaaS)
- **What you already have at /billing** = the **UI shell + state architecture** for this Stripe primary billing system — components, types, hooks, action wiring already done
- **Missing = backend (separate repo)** + Stripe SDK + webhook handler + DB schema
- **Frontend stays ~90% same** when you wire real Stripe — only swap mock store for API calls

When you're ready to ship for real, this `/billing` page becomes a production admin dashboard with no major UI rewrite.

---

## Section 14: Frontend subscription management — complete checklist

> **Purpose:** Industry-standard requirements for the frontend layer of subscription management.
> **Two perspectives:** Customer-facing (workspace admin managing their own sub) + Platform-admin (you, managing all customers).
> **Use as:** Build checklist + audit existing implementation.

### Two perspectives to build for

```
┌──────────────────────────────────────────────────────────────┐
│ Perspective A: Customer-facing                                │
│   Workspace admin manages THEIR subscription                  │
│   → Pages: /billing/customer (or part of /settings)           │
│   → Used by: tenant admin (not platform admin)                │
└──────────────────────────────────────────────────────────────┘
┌──────────────────────────────────────────────────────────────┐
│ Perspective B: Platform-admin                                 │
│   You manage ALL customer subscriptions                       │
│   → Pages: /billing (already built — admin view)              │
│   → Used by: SaaS owner / support team                        │
└──────────────────────────────────────────────────────────────┘
```

---

### A. Customer-facing requirements (workspace admin's own subscription)

> **Industry alternative:** Stripe Customer Portal (pre-built, hosted by Stripe). Just redirect to it for fast path. Custom UI gives control + branding consistency.

#### A1. Current plan section (must)
- [ ] Current plan name + price + billing cycle (monthly/yearly)
- [ ] Status badge (Active / Trial / Past due / Canceled)
- [ ] Next renewal date
- [ ] Trial countdown ("7 days left in trial")
- [ ] "Cancels on renewal" warning if scheduled to cancel
- [ ] Quick CTAs: Upgrade / Downgrade / Manage billing

#### A2. Usage / limits section (must for per-seat or limit-based)
- [ ] Seats: used / limit with progress bar
- [ ] Storage: used / limit
- [ ] API calls or feature-specific quotas
- [ ] Color-coded thresholds: green <75%, amber 75-90%, red ≥90%
- [ ] "Close to limit" upsell prompts

#### A3. Plan comparison / upgrade flow (must)
- [ ] All plans visible side-by-side
- [ ] Monthly/Yearly toggle with discount chip ("-20%" or "Save 2 months")
- [ ] **Proration preview** ("You'll be charged $X.XX today — prorated")
- [ ] "Most Popular" badge on recommended tier
- [ ] Current plan highlighted (ring/border)
- [ ] Feature comparison list with checkmarks
- [ ] Per-seat pricing breakdown if applicable
- [ ] Annual savings disclosure ("$X.XX/month billed annually")

#### A4. Payment method (must)
- [ ] Saved cards list with brand icon (Visa/MC/Amex/Discover)
- [ ] Default badge on primary card
- [ ] Card last 4, expiry date, holder name
- [ ] Add new card button (opens Stripe Elements)
- [ ] Set as default action
- [ ] Remove card (only if not default + has another)
- [ ] Update card details
- [ ] Wallet support (Apple Pay, Google Pay) — Stripe Elements handles
- [ ] **PCI compliance**: never store card details — use Stripe.js tokens only

#### A5. Billing address / tax info (must)
- [ ] Company name / individual name
- [ ] Full address (line 1, line 2, city, state, postal, country)
- [ ] Tax ID field (VAT / EIN / GST / BIN)
- [ ] Edit modal with validation
- [ ] Country-specific tax field labels (auto-switch VAT/GST/EIN based on country)
- [ ] Information shown on all generated invoices

#### A6. Invoice history (must)
- [ ] List of all invoices: invoice#, date, description, amount, status
- [ ] Status badges: Paid / Pending / Failed / Refunded
- [ ] Download PDF button per row
- [ ] Search / filter (status + date range)
- [ ] CSV export of all invoices
- [ ] "View all" pagination
- [ ] Stripe-hosted receipt URL fallback

#### A7. Cancel flow (must — but with retention)
- [ ] Cancel button placed in **"Danger zone"** at bottom (not top)
- [ ] Confirmation modal explains what happens (access until X date, downgrades to Free)
- [ ] **Retention questionnaire** (industry standard): "Why are you canceling?"
  - Too expensive → offer discount
  - Missing features → ask which
  - Switching to competitor → ask which
  - Not using → offer pause
- [ ] Cancel = `cancel_at_period_end: true` (graceful, not immediate)
- [ ] Show "Reactivate" button after cancel scheduled
- [ ] Email confirmation of cancellation

#### A8. Trial-specific UI (must if you offer trials)
- [ ] **Trial countdown banner** at top (more urgent as it nears end)
- [ ] "X days left in your free trial"
- [ ] Card-on-file required vs optional disclosure
- [ ] Auto-convert disclosure ("You'll be charged $X on [date]")
- [ ] One-click "Add payment method" CTA
- [ ] Extend trial admin override (sales hand-holding)

#### A9. Upgrade prompts (engagement / conversion)
- [ ] **Soft limits**: warning banner at 80% usage
- [ ] **Hard limits**: block action with "Upgrade to continue" modal
- [ ] **Feature gates**: lock icon on premium features with tooltip
- [ ] **In-context upgrade**: e.g., 11th seat invite triggers upgrade flow
- [ ] Inline pricing calculator ("Add 5 seats = $X/month more")

#### A10. Coupon / promo code (recommended)
- [ ] Field at checkout: "Have a coupon code?"
- [ ] Apply button with validation
- [ ] Discount preview before commit ("$10 off your first 3 months")
- [ ] Coupon code entry in account settings

---

### B. Platform-admin requirements (you = SaaS owner)

> **Already built mostly at [/billing](frontend/src/app/(dashboard)/billing/page.tsx)** — checking what's done vs what could be added.

#### B1. Revenue overview
- [x] MRR / ARR cards with trend %
- [x] Active subscribers count
- [x] Churn rate
- [ ] Add: **LTV (Lifetime Value)** — average revenue per customer over time
- [ ] Add: **NRR (Net Revenue Retention)** — important for investors
- [ ] Add: **ARPU (Average Revenue Per User)**
- [ ] Add: **Quick ratio** = (New + Expansion MRR) / (Churned + Contraction MRR)

#### B2. Charts
- [x] MRR trend (12-month area chart)
- [x] Plan distribution (donut)
- [ ] Add: **Cohort retention chart** — month-over-month customer retention
- [ ] Add: **Funnel chart** — Signup → Trial → Paid → Expanded

#### B3. Customer subscription list
- [x] All subscriptions with filters
- [x] Search by customer
- [x] Bulk select + actions
- [x] Row actions menu
- [x] Slide-out detail drawer
- [x] CSV export of filtered results
- [ ] Add: **Saved filter views** ("Past due >7 days", "Trial ending tomorrow")

#### B4. Attention alerts
- [x] Past-due payments
- [x] Trials ending soon
- [ ] Add: **Card expiring within 30 days**
- [ ] Add: **Subscriptions with usage > 90%** of limit (upsell opportunity)
- [ ] Add: **Customers without a primary admin** (account orphan risk)

#### B5. Customer details drawer
- [x] Profile info
- [x] MRR / Seats / Cycle stats
- [x] Plan change selector
- [x] Status actions (pause, resume, cancel, retry)
- [ ] Add: **Activity log** — every action on this customer
- [ ] Add: **Support tickets link**
- [ ] Add: **Apply credit / discount** button
- [ ] Add: **Issue refund** button (with reason picker)
- [ ] Add: **Send custom invoice** (for one-off charges)
- [ ] Add: **Impersonate** (admin-as-user) — useful for support

#### B6. Coupons / promo codes management (often missed)
- [ ] Create new coupon: % off, $ off, duration (forever, X months, once)
- [ ] List all coupons with redemption count
- [ ] Activate / deactivate
- [ ] Per-coupon analytics
- [ ] Bulk generate (for partner programs)

#### B7. Plan management (often missed for SaaS)
- [ ] Edit existing plans (price, features, limits)
- [ ] Create new plans / archive old
- [ ] Versioned pricing (grandfather existing customers)
- [ ] Add-ons (extra seats, extra storage as separate SKU)

#### B8. Refunds & disputes (often missed)
- [ ] List of refunds issued
- [ ] Stripe disputes (chargebacks) requiring response
- [ ] Refund reason categorization
- [ ] Stripe dispute evidence upload UI

#### B9. Webhooks debug (engineering)
- [ ] Recent webhook events received
- [ ] Failed webhook retries
- [ ] Manual replay button
- [ ] Webhook health dashboard

---

### C. Cross-cutting UX patterns (must for both A & B)

#### C1. State handling (industry standard)
- [ ] **Loading states**: skeleton for tables, spinner for buttons
- [ ] **Empty states**: contextual icon + message + primary CTA
- [ ] **Error states**: clear message + retry button
- [ ] **Success states**: toast notifications (Sonner)
- [ ] **Optimistic updates**: instant UI change, rollback on failure
- [ ] **Race condition handling**: disable button while submitting

#### C2. Confirmation patterns
- [ ] Destructive actions always have confirmation modal (cancel, delete, refund)
- [ ] **Type-to-confirm** for high-stakes (e.g., "Type CANCEL to confirm")
- [ ] **Cooldown timer** for irreversible actions (Stripe uses for some operations)

#### C3. Real-time sync
- [ ] **Webhook-driven updates** — when Stripe processes async, UI reflects via polling or WebSocket
- [ ] **Stale data warning** — "This page may be out of date — refresh"
- [ ] **Conflict resolution** — if admin and customer modify simultaneously

#### C4. Mobile responsiveness
- [ ] Table → card view on mobile
- [ ] Filters → bottom sheet drawer
- [ ] Charts maintain readability on small screens
- [ ] Action menus repositioned for thumb reach

#### C5. Accessibility (a11y)
- [ ] Keyboard navigation throughout
- [ ] Screen reader labels on all interactive elements
- [ ] Color not sole indicator (icons + text + color)
- [ ] Focus states visible
- [ ] Logical tab order

---

### D. Compliance / legal UI

#### D1. Checkout disclosures (must — legally required in many regions)
- [ ] **Auto-renewal disclosure** prominent: "Renews automatically at $X/month"
- [ ] **Cancellation policy** visible: "Cancel anytime — no refund"
- [ ] **Terms acceptance checkbox** required (or click-through)
- [ ] **Privacy policy link**
- [ ] **Total price clear** (taxes, fees included)
- [ ] **Currency clearly shown**

#### D2. EU / GDPR
- [ ] Tax ID input for EU customers (VAT validation)
- [ ] Right to data export (download all subscription data)
- [ ] Right to deletion (with data retention disclosure)
- [ ] Consent for marketing emails (separate from transactional)

#### D3. US specific
- [ ] **FTC Click-to-Cancel rule (July 2024)** — cancel must be as easy as signup. **No retention obstacles allowed in US.**
- [ ] **Negative option disclosure** — auto-renewal must be explicit
- [ ] State sales tax handling (Stripe Tax does this)

#### D4. India (specific case)
- [ ] **RBI e-mandate** registration for recurring auto-charges
- [ ] **Pre-debit notification** — 24h before each charge
- [ ] Stripe India / Razorpay handles this

#### D5. Bangladesh customers
- [ ] If accepting BDT — local processor (bKash, Nagad, SSLCommerz)
- [ ] BIN (Business Identification Number) field for B2B invoices
- [ ] No specific recurring rule — but verify Bangladesh Bank guidelines

---

### E. Technical / engineering requirements

#### E1. Stripe integration must-haves
- [ ] **Stripe.js loaded** via official `<script>` (not bundled — must update with their server)
- [ ] **Stripe Elements** for card input (not custom form — PCI scope reduction)
- [ ] **PaymentElement** (modern, supports all payment methods)
- [ ] **Setup Intents** for save-card-without-charge flows
- [ ] **3D Secure handling** built-in via Stripe Elements
- [ ] **Webhook signature verification** server-side
- [ ] **Idempotency keys** on all create operations

#### E2. State management
- [ ] **Server is source of truth** — never trust client-side subscription state
- [ ] **Re-fetch on focus** — when user returns to tab, refetch
- [ ] **Use SWR or React Query** for server state (not Redux)
- [ ] **Optimistic UI with rollback** on mutation failures

#### E3. Error recovery
- [ ] **Retry on network errors** (3 attempts with exponential backoff)
- [ ] **Stripe declined codes mapped to user messages**:
  - `insufficient_funds` → "Card has insufficient funds"
  - `card_declined` → "Card declined. Try a different card."
  - `expired_card` → "Card has expired. Please update."
  - `incorrect_cvc` → "Security code is incorrect"
  - `processing_error` → "Something went wrong. Please try again."
- [ ] **Failed payment dunning UI** — "We couldn't process your payment. Update card by [date]."

#### E4. Performance
- [ ] **Lazy load** heavy charts (only when section in view)
- [ ] **Pagination** for invoice/subscription lists (not infinite scroll for admin)
- [ ] **Cached metrics** with revalidation
- [ ] **Debounced search** (300ms)

---

### F. Conversion / engagement patterns (revenue grow)

#### F1. Onboarding
- [ ] **Plan picker during signup** vs after (test which converts better)
- [ ] **Pre-filled trial** (no card → activates 14-day trial automatically)
- [ ] **Setup checklist** (gamified onboarding)
- [ ] **Empty state CTAs** lead to upgrade

#### F2. Trial conversion
- [ ] **Day 1 / Day 7 / Day 13 emails** (handled by Stripe + email service like Resend / Postmark)
- [ ] **In-app countdown banner** day 11+
- [ ] **One-click "Activate now"** before trial ends
- [ ] **Discount on annual** during last 3 days of trial

#### F3. Win-back
- [ ] **Pause subscription** instead of cancel (Stripe supports)
- [ ] **Discounted reactivation offer** for canceled customers
- [ ] **Survey on cancel reason** → trigger personalized follow-up

#### F4. Expansion (upsell within existing customers)
- [ ] **Add-seat prompts** when team grows
- [ ] **Storage upgrade prompts** at 80% usage
- [ ] **Annual switch banner** for monthly subscribers ("Save $X by switching to yearly")
- [ ] **Feature unlock prompts** for higher tiers

---

### G. Analytics / tracking (engineering must)

- [ ] Track key events: `plan_viewed`, `checkout_started`, `payment_succeeded`, `payment_failed`, `subscription_canceled`, `plan_upgraded`, `plan_downgraded`
- [ ] **Funnel analytics** in PostHog / Mixpanel / Amplitude
- [ ] **Stripe webhooks → analytics pipeline** (server-side tracking, source of truth — clients can spoof)
- [ ] **Cohort tracking** by signup date / plan / source
- [ ] **Revenue attribution** — which marketing source brought each paying customer

---

### H. Component-level shadcn ui mapping

For each requirement, the shadcn component you'd use:

| Requirement | shadcn component(s) |
|---|---|
| Plan card | `Card` + `Badge` + `Button` |
| Usage progress | Custom div + Tailwind (or `Progress`) |
| Plan comparison toggle | Custom segmented control + `Badge` |
| Plan selection cards | `Card` + `Badge` (Most Popular) + `Button` |
| Card list | `Card` with rows + `DropdownMenu` |
| Add card form | `Dialog` + Stripe Elements iframe |
| Address edit | `Dialog` + `Input` + `Label` + `Select` |
| Invoice table | `Table` + `Badge` + `Button` |
| Cancel modal | `AlertDialog` + form + `Select` (reason) |
| Trial banner | Custom `<div>` at top + `Button` |
| Limit warning | `Card` with destructive variant + `Button` |
| Upgrade prompt modal | `Dialog` + plan grid |
| Coupon entry | `Input` + `Button` + inline validation |
| Tax ID field | `Input` with country-specific label |
| Refund picker | `Dialog` + `Select` + `Textarea` |
| Plan management form | `Dialog` + form fields + `Switch` |
| Activity log | `Card` + `ScrollArea` + timeline divs |
| Webhook events list | `Table` + status `Badge` |

---

### I. Phased build order (recommended for Team Manager)

```
Phase 1 — Customer-facing MVP (4-6 weeks)
  ✓ Plan picker / upgrade flow
  ✓ Stripe Checkout (hosted) — fastest path
  ✓ Stripe Customer Portal — pre-built, just redirect from app
  ✓ Current plan card on workspace settings
  ✓ Usage indicators with upgrade prompts
  ✓ Trial countdown banner
  ✓ Cancel flow with retention modal
  → Start charging customers

Phase 2 — Admin polish (2-3 weeks)
  ✓ Wire real Stripe to admin /billing (already 90% UI done)
  ✓ Webhook handler in backend
  ✓ Refund issuing UI
  ✓ Coupon management
  ✓ Activity log per customer
  → Smooth ops + support workflow

Phase 3 — Growth features (ongoing)
  - Cohort retention chart
  - Funnel analytics
  - Win-back automation
  - Plan A/B testing
  - LTV / NRR metrics
  - Saved filter views
  → Data-driven optimization
```

---

### J. Team Manager codebase status

#### ✅ Already built (frontend)
- Admin /billing dashboard (most of Section B)
- Type definitions ([types/index.ts](frontend/src/types/index.ts))
- Mock store with reactive subscribe/emit ([lib/mock/billing.ts](frontend/src/lib/mock/billing.ts))
- Hooks abstraction ([hooks/use-billing.ts](frontend/src/hooks/use-billing.ts))
- All admin actions wired (cancel, pause, resume, retry, changePlan, extendTrial)
- Industry-standard UX patterns (drawer pattern, action menus, color-coded alerts)

#### ❌ Missing for production

**Customer-facing (Section A):**
- Workspace admins customer-facing billing UI (`/settings/billing` or similar)
- Stripe Elements card input
- Trial countdown banner component
- Upgrade prompts on usage limits
- Cancel flow with retention modal
- Customer-side invoice history view

**Admin enhancements (Section B):**
- LTV / NRR / ARPU stats (need historical data)
- Cohort retention chart
- Coupons management page
- Plan management page (CRUD plans)
- Refunds / disputes UI
- Webhook debug panel
- Activity log per customer

**Compliance (Section D):**
- Checkout terms / auto-renewal disclosure
- US Click-to-Cancel compliance
- EU GDPR data export

**Technical (Section E):**
- Real Stripe.js integration
- Stripe Elements card form
- Webhook handler (backend)
- Decline code → user message mapping
- SWR/React Query for server state

---

### K. Bottom line for next steps

When ready to ship real billing:
1. **Don't rebuild admin /billing** — frontend ready, just swap mock store with API
2. **Build customer /settings/billing first** (Phase 1) — direct revenue impact
3. **Use Stripe Customer Portal** for payment methods + invoices initially — saves 2 weeks of UI work, can replace with custom UI later if needed
4. **Stripe Checkout (hosted)** for first subscription purchase — fastest, handles 3DS, wallets, taxes out-of-box
5. **Add 5-minute pre-charge email reminder** — RBI India + good UX practice elsewhere

---

## Sources & verification

- Apple App Store Review Guidelines: <https://developer.apple.com/app-store/review/guidelines/>
- Apple Small Business Program: <https://developer.apple.com/app-store/small-business-program/>
- Google Play developer policy: <https://play.google.com/about/monetization-ads/subscriptions/>
- EU Digital Markets Act compliance: <https://developer.apple.com/support/dma-and-apps-in-the-eu>
- Stripe pricing: <https://stripe.com/pricing>
- Paddle pricing: <https://www.paddle.com/pricing>
- Lemon Squeezy pricing: <https://www.lemonsqueezy.com/pricing>
- RevenueCat pricing: <https://www.revenuecat.com/pricing>
- Epic Games v. Apple ruling (2024): forced US external link allowance

> **Disclaimer:** Fees and policies change. Verify before final architecture decisions.
> **Last verified:** April 2026 — based on publicly available developer documentation.
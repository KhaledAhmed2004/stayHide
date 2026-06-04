# Component Registry

> Claude: notun component banar age ei file check koro. Already ache ki na dekho.
> Notun component add korle ei file UPDATE koro.

## Installed shadcn/ui (`@/components/ui/`)
alert-dialog | avatar | badge | button | card | chart | checkbox | dialog | dropdown-menu | field | input | input-otp | label | pagination | progress | scroll-area | select | separator | sheet | sidebar | skeleton | sonner | switch | table | tabs | textarea | tooltip

## Layout Components (`components/layout/`)
| Component | File | Purpose |
|---|---|---|
| Header | `header.tsx` | Top bar — breadcrumbs, search, bell, user menu |
| AppSidebar | `sidebar.tsx` | Sidebar nav — logo, links, user footer |
| DashboardLayout | `dashboard-layout.tsx` | SidebarProvider + Header + content wrapper |

## Shared Components (`components/shared/`)
| Component | File | Purpose |
|---|---|---|
| MetricCard | `metric-card.tsx` | Reusable stat card — title, value, trend change %, icon |
| StatusBadge | `status-badge.tsx` | Auto-colored badge — pass status string, get styled badge |
| PageHeader | `page-header.tsx` | Page title + description + actions slot |
| DataTableCard | `data-table-card.tsx` | Generic TanStack data table in Card — filter, pagination, select, columns toggle |
| ChartCard | `chart-card.tsx` | Card wrapper for Recharts — title, description, children |

## Support Components (`components/support/`)
| Component | File | Purpose |
|---|---|---|
| TicketStatusBadge | `status-badge.tsx` | Color-coded status pill (Open/In progress/Pending/Resolved/Closed) |
| PriorityBadge | `priority-badge.tsx` | Priority indicator (Low/Medium/High/Urgent) with arrow/flame icons |
| SlaIndicator | `sla-indicator.tsx` | SLA countdown — green/amber/red based on time remaining or breach |
| TicketConversation | `ticket-conversation.tsx` | Threaded message view — agent/customer/internal note/system styles |
| TicketReplyForm | `ticket-reply-form.tsx` | Reply composer — toggle agent/internal note, quick templates, post-send status change, optional `quickReplyMode` (Enter-to-send for chat-source) |
| TicketProperties | `ticket-properties.tsx` | Sidebar with status/priority dropdowns + customer context (plan, MRR, seats) |

## Chat Widget Components (`components/chat-widget/`) — Customer-facing
| Component | File | Purpose |
|---|---|---|
| ChatWidget | `chat-widget.tsx` | Top-level floating widget — bubble, panel, brand header, state machine (home/conversation), unread dot |
| WidgetHome | `widget-home.tsx` | Identify form (first-time visitor) + recent conversations list + start-new CTA |
| WidgetConversation | `widget-conversation.tsx` | Active thread — chat bubbles (customer right/agent left), Enter-to-send, presence ping, auto-scroll |

## Profile Components (`components/profile/`)
| Component | File | Purpose |
|---|---|---|
| ProfileHero | `profile-hero.tsx` | Hero card with avatar (upload/remove), name, role badges, 2FA badge |
| PersonalInfoForm | `personal-info-form.tsx` | First/last name, email, phone, job title, department, location, bio with character count, dirty-state save/discard |

## Settings Components (`components/settings/`)
| Component | File | Purpose |
|---|---|---|
| SettingsSection / SettingsRow | `settings-section.tsx` | Layout primitives — section title/description + label/control rows (inline or stacked) |
| GeneralSection | `general-section.tsx` | Timezone, language, date format, week-starts-on selects |
| AppearanceSection | `appearance-section.tsx` | Theme (3-button picker syncing with ThemeProvider), density, email digest |
| NotificationsSection | `notifications-section.tsx` | Per-event Email/Push/In-app switch matrix (6 events × 3 channels) |
| SecuritySection | `security-section.tsx` | Change password dialog, 2FA toggle, active sessions list with revoke + revoke-all, danger zone |

## Notification Components (`components/notifications/`)
| Component | File | Purpose |
|---|---|---|
| NotificationDropdown | `notification-dropdown.tsx` | Header bell dropdown — avatar, title, desc, time, unread dot, request actions |

## Auth Components (`components/auth/` + `components/`)
| Component | File | Purpose |
|---|---|---|
| AuthShell | `auth/auth-shell.tsx` | Shared 2-col layout — brand + gradient right panel with customizable quote |
| LoginForm | `login-form.tsx` | shadcn login-02 form — email/password + GitHub + forgot/signup links, toast + router.push("/") on submit |
| ForgotPasswordForm | `auth/forgot-password-form.tsx` | 4-step OTP flow — email → 6-digit OTP (verify + resend cooldown) → new password → success |
| SignupForm | `auth/signup-form.tsx` | Name/email/password with live rule checks + show/hide + confirm match + terms checkbox |

## Legal Pages Components (`components/legal-pages/`)
| Component | File | Purpose |
|---|---|---|
| RichTextEditor | `rich-text-editor.tsx` | Tiptap-based WYSIWYG editor with toolbar (bold/italic/underline, H1-H3, lists, quote, code, link, undo/redo) |
| LegalPageForm | `legal-page-form.tsx` | Shared create+edit form — title, slug (auto), status, RichTextEditor content |
| getLegalPageColumns | `legal-page-table.tsx` | TanStack column factory with row actions (Edit, Preview, Duplicate, Delete) |

## Billing Components (`components/billing/`) — Admin view
| Component | File | Purpose |
|---|---|---|
| SubscriptionStats | `subscription-stats.tsx` | 4 KPI cards — MRR / ARR / Active subs / Churn with trend arrows |
| MrrTrendChart | `mrr-trend-chart.tsx` | Area chart of MRR over last 12 months (Recharts) |
| PlanDistributionCard | `plan-distribution-card.tsx` | Donut chart — subscribers per tier with MRR breakdown |
| AttentionAlerts | `attention-alerts.tsx` | Dual cards — past-due payments + trials ending soon with inline actions |
| SubscriptionsTable | `subscriptions-table.tsx` | Customer subscriptions list — search, plan/status filters, row actions (pause/resume/cancel/retry), CSV export, pagination |
| SubscriptionDetailsSheet | `subscription-details-sheet.tsx` | Slide-out drawer — customer profile, MRR/seats highlight, plan select, status actions, audit log link |
| PlatformInvoicesCard | `platform-invoices-card.tsx` | Recent platform-wide invoices with customer column |
| AdvancedMetrics | `advanced-metrics.tsx` | LTV / ARPU / NRR card with industry benchmarks + tooltips |
| BillingNav | `billing-nav.tsx` | Tab nav for /billing sub-routes (Overview / Plans / Coupons / Refunds) |
| PlanFormModal | `plan-form-modal.tsx` | Edit plan dialog — name, tagline, prices, seat/storage limits, dynamic feature list |
| CouponFormModal | `coupon-form-modal.tsx` | Create coupon dialog — code, type, amount, duration, limits, expiry |
| IssueRefundModal | `issue-refund-modal.tsx` | Refund dialog — pick paid invoice, partial amount, reason, internal notes |
| ActivityLog | `activity-log.tsx` | Vertical timeline component — type-icon + actor + relative time |

## Medicine Components (`components/medicines/`) — PauseKit catalog
| Component | File | Purpose |
|---|---|---|
| MedicineFormModal | `medicine-form-modal.tsx` | Add/edit modal — identity (brand/generic/manufacturer/status), classification (category/form/Rx switch/strengths chip input), clinical info (indications/side effects chip inputs + description textarea) |

## Symptom Components (`components/symptoms/`) — PauseKit symptom tracker
| Component | File | Purpose |
|---|---|---|
| SymptomFormModal | `symptom-form-modal.tsx` | Add/edit modal — identity (name+aliases+category+status), tracking type picker (severity/frequency/duration/presence), prevalence slider (0-100%), food trigger checkbox grid, related conditions chip input |

## Miranda AI Components (`components/miranda/`) — PauseKit AI coach
| Component | File | Purpose |
|---|---|---|
| ArticleFormModal | `article-form-modal.tsx` | Knowledge base article create/edit — title, category, content (3000 char), citations chip input, status |

## Food Components (`components/foods/`) — PauseKit diet tracker catalog
| Component | File | Purpose |
|---|---|---|
| FoodFormModal | `food-form-modal.tsx` | Add/edit modal — identity (name + alias chip input + category + status), 3-button menopause impact picker (trigger/neutral/supportive), 10 trigger compound checkbox grid (caffeine/alcohol/sugar/spicy/dairy/gluten/soy/phytoestrogen/histamine/MSG), description + serving note |

## Member Management Components (`components/users/`) — PauseKit subscriber model
| Component | File | Purpose |
|---|---|---|
| UserFormModal | `user-form-modal.tsx` | Edit-only modal — profile, health profile (menopause type, HRT, conditions tags input, cancer survivor toggle), account status, comms toggles, admin notes |
| UserDetailsSheet | `user-details-sheet.tsx` | Slide-out drawer — identity hero, trial-ending alert with "Extend trial" button, engagement metrics grid (symptom logs, meal logs, AI sessions, streak), health profile, subscription, contact, admin notes |
| utils | `utils.ts` | `getInitials`, status/subscription/engagement/menopause/HRT badge styles + labels, `ageFromDob`, `relativeTime`, `trialDaysLeft` |

## Dashboard Components (`components/dashboard/`)
| Component | File | Purpose |
|---|---|---|
| DashboardStatCards | `stat-cards.tsx` | 4 stat cards grid (projects, members, seats, completion) |
| RevenueGrowthChart | `revenue-growth-chart.tsx` | Area chart (12-month revenue) + total + MoM delta badge |
| UserGrowthChart | `user-growth-chart.tsx` | Dual area chart (active + new users) + MoM delta |
| RecentActivityCard | `recent-activity-card.tsx` | Activity timeline — avatar + type icon + actor/action/target + relative time |
| SeatStatsBar | `seat-stats-bar.tsx` | Seat dashboard summary stats |
| SeatCard | `seat-card.tsx` | Visual seat card (occupied, available, unassigned) |
| MemberProfileModal | `member-profile-modal.tsx` | Member details view modal |
| MemberFormModal | `member-form-modal.tsx` | Add/Edit member form modal |
| SeatAssignModal | `seat-assign-modal.tsx` | Modal to assign member to an empty seat |
| ConfirmDialog | `confirm-dialog.tsx` | Generic confirmation dialog (delete/unassign) |
| ProjectStatsBar | `project-stats-bar.tsx` | Project dashboard summary stats |
| ProjectCard | `project-card.tsx` | Project overview card with progress & phase |
| PhaseTracker | `phase-tracker.tsx` | Visual stepper for project phases |
| ProjectFormModal | `project-form-modal.tsx` | Create/Edit project form modal |
| MasterTimeline | `master-timeline.tsx` | Dark-themed Gantt chart for project phases |
| ProjectOverviewChart | `project-overview-chart.tsx` | Monthly project status bar chart |
| PhaseDistributionChart | `phase-distribution-chart.tsx` | Projects by phase pie/donut chart |
| Project Todo Card | `project-todo-card.tsx` | Project-specific task management list with Tabs |
| Project Deployment Card | `project-deployment-card.tsx` | Frontend/Backend deployment status display |
| Project Todo Modal | `project-todo-modal.tsx` | Modal for creating and editing project specific tasks |
| Project Deployment Modal | `project-deployment-modal.tsx` | Modal for updating deployment details |
| Project Table | `project-table.tsx` | Professional table-based project list with sorting and pagination |

## Hooks (`hooks/`)
| Hook | File | Purpose |
|---|---|---|
| useDebounce | `use-debounce.ts` | Debounce value changes |
| useIsMobile | `use-mobile.ts` | Mobile breakpoint detection |
| useNotifications | `use-notifications.ts` | Subscribe to notifications mock store (useSyncExternalStore) |
| useUsers | `use-users.ts` | Subscribe to managed users mock store (useSyncExternalStore) |
| useSubscriptions / usePlatformMetrics / useMrrTrend / usePlanDistribution / usePlatformInvoices / useCoupons / useRefunds / usePlans / useActivityForSubscription | `use-billing.ts` | Admin billing hooks — platform-wide subscription store, computed metrics with identity-stable caches, coupons/refunds/plans/activity log |
| useTickets / useTicketStats / useTicket / useTicketMessages | `use-support.ts` | Support ticket hooks — list, stats with cache, single ticket, message thread |
| useMedicines / useMedicineStats / useMedicine | `use-medicines.ts` | Medicine catalog hooks — list, stats with identity-cache, single medicine |
| useFoods / useFoodStats / useFood | `use-foods.ts` | Food catalog hooks — list, stats with identity-cache, single food |
| useSymptoms / useSymptomStats / useSymptom | `use-symptoms.ts` | Symptom catalog hooks — list, stats with identity-cache, single symptom |
| useMirandaSessions / useMirandaSession / useMirandaStats / useKnowledgeArticles / useKnowledgeArticle | `use-miranda.ts` | Miranda AI hooks — sessions, stats, knowledge articles |
| useCustomerSession / useActiveTicketId / useCustomerThreads / useCustomerThread / useCustomerThreadMessages / useWidgetPresence | `use-customer-widget.ts` | Customer chat widget hooks — session (localStorage), active ticket, customer's threads, single thread, messages, presence (Live indicator) |
| useAdminProfile / useAdminPreferences / useNotificationPreferences / useAdminSessions | `use-admin-profile.ts` | Admin user profile + preferences + notification matrix + active sessions (useSyncExternalStore, stable refs) |

## Pages (`app/`)
| Route | File | Status |
|---|---|---|
| `/` | `(dashboard)/page.tsx` | Done — PauseKit overview dashboard (PauseKitStatCards: active subs/MRR/trial-ending/at-risk + Revenue/User growth charts + SubscriberFunnelCard with conversion+churn rates + TopTriggerFoodsCard + TopSymptomsCard + RecentActivity) |
| `/symptoms` | `(dashboard)/symptoms/page.tsx` | Done — Symptom catalog (PauseKit) — KPI stats, status tabs, category+tracking-type filters, search by name/alias/conditions, prevalence bar viz, avg severity color coding, bulk delete, row actions, CSV export, form modal with tracking-type picker + prevalence slider + trigger checkboxes |
| `/miranda` | `(dashboard)/miranda/page.tsx` | Done — Miranda AI Coach (PauseKit) — KPI stats (sessions/helpful rate/flagged/articles), 3 tabs (Sessions table with topic+status filters / Flagged session cards with resolve action / Knowledge base CRUD with citations) |
| `/foods` | `(dashboard)/foods/page.tsx` | Done — Food catalog (PauseKit diet-symptom tracker) — KPI stats (Total/User logs/Trigger/Supportive), tabs by status, category+impact+trigger filters, search by name/alias/description, bulk delete, row actions (edit/duplicate/archive-publish/delete), CSV export, add modal with impact picker + trigger checkboxes |
| `/medicines` | `(dashboard)/medicines/page.tsx` | Done — Medicine catalog (PauseKit) — KPI stats (Total/User logs/Rx/Drafts), tabs by status (All/Published/Draft/Archived), category+Rx-OTC filters, search, bulk delete, row actions (edit/duplicate/archive-publish/delete), CSV export, add modal (identity/classification/clinical info with chip inputs for strengths/indications/side effects) |
| `/users` | `(dashboard)/users/page.tsx` | Done — Members (PauseKit subscriber model) — KPI stats (Total/MRR/Trials ending/At-risk), 7 tabs (All/Paying/Trial/Ending soon/Past due/Cancelled/Free), engagement+subscription filters, search, bulk reactivate/suspend/delete, row actions (edit, flag, cancel/reactivate sub, suspend, delete), CSV export, no invite (users self-register on app) |
| `/legal-pages` | `(dashboard)/legal-pages/page.tsx` | Done — legal pages list + stats + preview |
| `/legal-pages/new` | `(dashboard)/legal-pages/new/page.tsx` | Done — create legal page |
| `/legal-pages/[id]` | `(dashboard)/legal-pages/[id]/page.tsx` | Done — edit legal page |
| `/notifications` | `(dashboard)/notifications/page.tsx` | Done — notifications inbox (tabs, date groups, mark all, clear) |
| `/support` | `(dashboard)/support/page.tsx` | Done — Support inbox (KPI stats, tabs, source/priority filters, bulk actions, SLA indicators, ticket table, demo-chat link) |
| `/support/[id]` | `(dashboard)/support/[id]/page.tsx` | Done — Ticket detail (conversation thread, reply form with templates + internal notes + Enter-to-send for chat tickets, properties sidebar, "Customer is live" badge for active chat-source tickets) |
| `/demo-chat` | `app/demo-chat/page.tsx` | Done — Customer-facing demo page mounting ChatWidget; messages create chat-source tickets visible in admin /support inbox in real-time |
| `/profile` | `(dashboard)/profile/page.tsx` | Done — Admin profile (ProfileHero with avatar upload + PersonalInfoForm + Contact/Account sidebar cards) |
| `/settings` | `(dashboard)/settings/page.tsx` | Done — Settings with sticky sidebar nav + 4 sections (General/Appearance/Notifications/Security) + hash-deeplink support |
| `/billing` | `(dashboard)/billing/page.tsx` | Done — **Admin** Subscriptions & Revenue (MRR/ARR/churn + LTV/ARPU/NRR, MRR trend, plan distribution, attention alerts, customer subscriptions table with actions, platform invoices) |
| `/billing/plans` | `(dashboard)/billing/plans/page.tsx` | Done — Plan management CRUD (edit price, features, limits with grandfathering note) |
| `/billing/coupons` | `(dashboard)/billing/coupons/page.tsx` | Done — Coupons CRUD (% / fixed amount, duration: once/repeating/forever, redemption limits, expiry, archive) |
| `/billing/refunds` | `(dashboard)/billing/refunds/page.tsx` | Done — Refunds list (totals, search, reason badges) |
| `/login` | `(auth)/login/page.tsx` | Done — login (shadcn login-02 + AuthShell) |
| `/forgot-password` | `(auth)/forgot-password/page.tsx` | Done — email → 6-digit OTP → new password |
| `/signup` | `(auth)/signup/page.tsx` | Done — registration (name, email, password with rules, confirm, terms) |

## Types (`types/index.ts`)
Project | ProjectStats | Member | Seat | SeatStats | User | UserRole | ManagedUser | ManagedUserStatus | SubscriptionStatus | SubscriptionPlan | MenopauseType | HrtStatus | EngagementLevel | Medicine | MedicineCategory | MedicineForm | MedicineStatus | MedicineStats | Food | FoodCategory | FoodTrigger | FoodImpact | FoodStatus | FoodStats | Symptom | SymptomCategory | SymptomTrackingType | SymptomStatus | SymptomStats | MirandaSession | MirandaTopicCategory | MirandaSessionStatus | MirandaFlagReason | MirandaStats | KnowledgeArticle | KnowledgeArticleStatus | LegalPage | LegalPageStatus | Notification | NotificationType | BillingCycle | PlanTier | InvoiceStatus | BillingPlan | Invoice | CustomerSubStatus | CustomerSubscription | MrrTrendPoint | PlatformMetrics | Coupon | CouponDuration | CouponType | CouponStatus | Refund | RefundReason | ActivityLog | ActivityLogType | Ticket | TicketStatus | TicketPriority | TicketSource | TicketCategory | TicketMessage | TicketMessageType | TicketStats | AdminProfile | AdminPreferences | NotificationChannel | NotificationPreferences | NotificationEventKey | ApiResponse<T> | PaginatedResponse<T> | ApiError

## Constants (`constants/index.ts`)
PROJECT_STATUSES | PROJECT_PRIORITIES | PROJECT_PHASES | DELIVERY_STATUSES | SEAT_GRID_COLUMNS | LEADER_ROLES | ADMIN_ROLES | DEFAULT_PAGE_SIZE | PHOTO_MAX_SIZE | LEGAL_PAGE_STATUSES | LEGAL_PAGE_TITLE_MAX_LENGTH | LEGAL_PAGE_SLUG_PATTERN | USER_ROLES | MANAGED_USER_STATUSES | SUBSCRIPTION_STATUSES | SUBSCRIPTION_PLANS | MENOPAUSE_TYPES | HRT_STATUSES | ENGAGEMENT_LEVELS | MEDICINE_CATEGORIES | MEDICINE_FORMS | MEDICINE_STATUSES | MEDICINE_NAME_MAX_LENGTH | FOOD_CATEGORIES | FOOD_TRIGGERS | FOOD_IMPACTS | FOOD_STATUSES | FOOD_NAME_MAX_LENGTH | SYMPTOM_CATEGORIES | SYMPTOM_TRACKING_TYPES | SYMPTOM_STATUSES | SYMPTOM_NAME_MAX_LENGTH | MIRANDA_TOPIC_CATEGORIES | MIRANDA_FLAG_REASONS

## Mock Data (`lib/mock/`)
| File | Purpose |
|---|---|
| `legal-pages.ts` | In-memory legal pages store — list/get/create/update/delete/duplicate + slugify helper |
| `notifications.ts` | In-memory notifications store with subscribe/emit (useSyncExternalStore friendly) — list/markRead/markAllRead/delete/clearAll + date grouping + relative time |
| `symptoms.ts` | Symptom catalog store (PauseKit) — 29 seed symptoms across 10 categories (vasomotor, psychological, sleep, cognitive, physical, genitourinary, sexual, metabolic, skin/hair, other) + tracking types + prevalence + common food triggers + computeSymptomStats with cache + CRUD |
| `miranda.ts` | Miranda AI Coach store (PauseKit) — 14 mock sessions across topics/statuses + 10 knowledge articles with citations + computeMirandaStats with cache + flag/resolve session mutations + article CRUD |
| `foods.ts` | Food catalog store (PauseKit diet tracker) — 30 seed foods across drinks/protein/grain/sweet/dairy/fruit/veg/spice/fat/processed + impact (trigger/neutral/supportive) + 10 trigger compounds + aliases for autocomplete + computeFoodStats with cache + CRUD (create/update/delete/deleteMany/archive/publish/duplicate) |
| `medicines.ts` | Medicine catalog store (PauseKit) — 21 seed medicines across HRT/vaginal estrogen/SSRI-SNRI/non-hormonal Rx/supplements/herbal/sleep aid/cancer treatment + computeMedicineStats with cache + CRUD (create/update/delete/deleteMany/archive/publish/duplicate) |
| `users.ts` | App subscriber store (PauseKit model) — 18 mock members across plans/statuses + subscription fields (status/plan/MRR/trial/billing dates) + health profile (menopause type/HRT/cancer survivor/conditions) + engagement metrics (symptom/meal/AI logs/streak/level) + comms prefs + admin notes/flagged + mutations (updateUser/deleteUser/setStatusMany/deleteManyUsers/extendTrial/cancelSubscription/reactivateSubscription) — NO invite (users self-register on app) |
| `billing.ts` | **Admin** billing mock store — 25 customer subscriptions across plans/statuses + 10 invoices + MRR trend generator + computeMetrics/MRR/plan distribution + mutations (cancel/pause/resume/retry/changePlan/extendTrial) + BILLING_PLANS catalog + 5 coupons + 1 refund + 9 activity log entries + cohort retention data + auto-logging on mutations + LTV/ARPU/NRR computation |
| `support.ts` | Support ticket mock store — 13 tickets across statuses/priorities + 18 threaded messages + computeTicketStats with cache (open/awaitingReply/slaBreaching/avg) + mutations (updateTicket/addMessage[customer/agent/internal_note]/bulkUpdateStatus/markRead/createChatTicket/listTicketsByCustomer) — single-admin model, no assignee |
| `chat-widget.ts` | Customer-side helpers (re-uses support store) — visitor session in localStorage (name/email/visitorId), active ticket id, presence ping for Live badge, startNewChat/sendCustomerReply/listCustomerThreads/markThreadSeen + subscribePresence |
| `admin-profile.ts` | Admin user store — profile (name/email/phone/bio/timezone/etc), AdminPreferences (theme/density/digest), NotificationPreferences (6 events × 3 channels matrix), 3 active sessions + subscribe/emit + mutations (updateProfile/updatePreferences/updateNotificationPreferences/toggleTwoFactor/revokeSession/revokeAllOtherSessions) |

---
name: Email Cleanup (Safe Junk Workflow)
slug: email-cleanup
category: productivity
version: 1.0.0
description: Four-stage, approval-gated inbox cleanup that protects critical mail, unsubscribes safely, adds filters, and moves noise to Trash—never permanent delete. Gmail and Outlook supported.
tags:
  - email
  - productivity
  - gmail
  - outlook
  - unsubscribe
  - inbox-zero
safety_level: guided_mutations
platforms:
  - cursor
  - gmail
  - outlook
  - generic
author: SergioTanakAI
license: MIT
requires_approval: true
mcp_integrations:
  - Gmail
  - Outlook
---

# Email Cleanup (Safe Junk Workflow)

Use this skill when the user wants to reduce inbox noise—newsletters, marketing, recurring notifications—**without risking** financial, legal, medical, travel, security, or human-important mail.

**Non‑negotiables**

- **Trash only** — move messages to Trash (recoverable). **Forbidden:** `empty trash`, hard delete, or “delete forever” APIs.
- **Protection first** — when in doubt, **skip** and list for the user.
- **Explicit approval** — no unsubscribe, filter, or trash action until the user approves that group or sender.
- **Phishing-aware unsubscribe** — prefer `List-Unsubscribe` / `List-Unsubscribe-Post`; never click suspicious or URL-shortener-only links without verification.

---

## When to use

- Inbox flooded with newsletters, promos, or automated notifications.
- User asks to “clean junk,” “unsubscribe safely,” or “set up filters” on Gmail or Outlook.
- User wants a **documented audit trail** of what changed.

## When not to use

- User wants to delete mail permanently or wipe the account.
- Legal hold, litigation, or compliance archive scenarios—stop and refer to IT/legal.
- User has not granted mail access (MCP OAuth or equivalent).

---

## Stage 1 — Sender audit & protection list

### Goals

1. Inventory recurring senders (last **30–90 days**, or user-specified window).
2. Classify each sender: `newsletter`, `promo`, `notification`, `social`, `unknown`.
3. Mark **protected** senders that must never be mutated in this run.

### Protection list (never touch)

Always protect messages from or about:

| Domain | Examples / signals |
| --- | --- |
| Financial / banking | Banks, cards, payment processors, “statement,” “payment due” |
| Government / tax | IRS-like, municipal, voting, official `.gov` |
| Legal | Courts, attorneys, contracts, subpoenas |
| Medical | Clinics, labs, insurance EOB, prescriptions |
| Travel / bookings | Airlines, hotels, itineraries, check-in |
| Receipts / invoices | Order confirmations tied to purchases the user may need |
| Security / 2FA | Password resets, OTP, “new sign-in,” account alerts |
| Work / VIP / human 1:1 | Direct colleagues, managers, clients, threads with real replies |
| Uncertain | Ambiguous sender, mixed critical + promo, or user hesitation |

### Audit output format

Present a table or grouped list:

- Sender name + address
- Category guess + confidence
- Approx. message count in window
- 2–3 sample subjects (redact PII if quoting)
- Proposed action: `candidate` | `protect` | `review`
- Protection reason when `protect`

### Gmail implementation notes

- Use MCP `Gmail` search with queries like `category:promotions newer_than:90d` and `label:newsletters` if present.
- Group by `From:` domain and display name.
- Read `List-Unsubscribe` / `List-Unsubscribe-Post` headers when listing candidates (do not act yet).

### Outlook implementation notes

- Search folders: Inbox + Clutter/Focused exclusions as user prefers.
- Group by `from` address; use `internetMessageHeaders` for `List-Unsubscribe` when available via Graph/MCP.

---

## Stage 2 — Grouped review & explicit approval

### Goals

1. Collapse audit into **review groups** (e.g. “Retail promos,” “SaaS marketing,” “Social notifications”).
2. Show sample subjects and estimated impact.
3. Obtain **explicit approval** per group or per sender.

### Approval protocol

For each group, ask:

```text
Group: <name>
Senders: <n> | Messages (est.): <m>
Samples: ...
Proposed: unsubscribe + filter future to Skip Inbox + move existing threads to Trash
Approve? (yes / no / edit)
```

- **yes** — proceed in Stage 3 for that group only.
- **no** — mark skipped; never retry without new approval.
- **edit** — user narrows senders or changes proposed action; re-confirm.

Do **not** batch-approve across unrelated categories in one click unless the user clearly says “approve all listed.”

---

## Stage 3 — Safe execution (unsubscribe + filter + Trash)

Execute **only approved** groups, in small batches.

### 3A — Safe unsubscribe

1. Prefer **`List-Unsubscribe`** / **`List-Unsubscribe-Post`** (one-click unsubscribe per RFC 8058) over scraping HTML links.
2. If only a web link exists:
   - Domain must match sender domain or a known ESP (e.g. `list-manage.com`, `sendgrid.net`) **and** use HTTPS.
   - Reject: mismatched domains, bare IP links, excessive redirects, “confirm account” unrelated pages.
3. After unsubscribe, **verify** with a follow-up search whether new mail from that list slowed (optional, report in Stage 4).

### 3B — Inbox rules / filters

Create filters so future noise does not refill the inbox:

**Gmail (conceptual steps)**

- Filter: `from:(sender OR @domain)` → **Skip Inbox**, apply label `Auto-Archived/Promo` (optional), **never** auto-delete.
- For multiple senders, one filter per domain group to stay under filter limits; document each filter name.

**Outlook (conceptual steps)**

- Inbox rule: from sender/domain → move to folder `Auto-Archived` or mark read + keep in subfolder; **do not** hard-delete.
- Use “stop processing more rules” only when documented.

### 3C — Move existing threads to Trash

- Move **only** messages in approved groups.
- **Batch:** e.g. 50–100 messages per batch with short pauses if API rate limits appear.
- Use trash endpoints:
  - Gmail: `users.messages.trash` (not `delete`).
  - Outlook: `deleteditems` move / soft delete—**not** permanent removal.
- If a thread mixes protected and candidate mail, **split manually** or skip the thread and report.

### Rate limits & edge cases

- On `429` / throttling: exponential backoff, resume where left off.
- Large senders (Amazon, LinkedIn): treat sub-types separately (orders protected, marketing candidate).
- Calendar invites / transactional: default **protect** unless user explicitly approves marketing subdomain only.

---

## Stage 4 — Final summary report

Deliver a structured report:

```markdown
## Email cleanup summary — <date>

### Approved actions
- Unsubscribed: <list with status OK/failed>
- Filters created: <name + criteria>
- Moved to Trash: <count> messages (<senders>)

### Protected / skipped
- <sender> — <reason>

### Failures & manual follow-ups
- <item> — suggested user action

### Recovery
All trashed mail remains recoverable from Trash per provider retention policy.
```

---

## Tools & integrations

- **Gmail MCP** — search, read headers, trash, filters (when exposed); otherwise guide user with exact UI steps.
- **Outlook MCP** — search, move to deleted items, rules via supported operations.

Always log what was done so the user can undo via Trash or filter removal.

---

## Checklist (agent self-audit)

- [ ] Stage 1 protection list applied before any mutations
- [ ] Written approval captured per group
- [ ] No permanent delete APIs called
- [ ] Unsubscribe used header-first, phishing-aware rules
- [ ] Filters documented with names/criteria
- [ ] Final report delivered
# Orqesta — 3-Minute Demo Script
> **Hackathon Judge Demo | Toggle Wars — Track 03: Build on Open Source Flagsmith**

---

## Before You Start (Setup — do this 5 min before demo)

1. Open **https://orqesta.onrender.com** in browser — let it wake up (free tier cold start)
2. Have Flagsmith open in another tab with **Staging** and **Production** environments seeded with drift
3. Have terminal ready at `d:\FlagGuard`
4. Seed demo data if not already done:
   ```bash
   ORQUESTA_API_TOKEN=your_token npx tsx scripts/seed-demo-data.ts
   ```
   This creates 4 flags with intentional drift:
   - `checkout_redesign` → Staging ON, Production OFF
   - `hero_text` → different values in each env
   - `new_user_onboarding` → Staging ON, Production OFF
   - `dark_mode` → same in both (no drift)

---

## THE SCRIPT

---

### ⏱ 0:00 – 0:20 | THE HOOK (Problem Statement)

> *"Every engineering team using feature flags has hit this moment — it's 2am, your app is broken in Production, and nobody can figure out why. You check Flagsmith and realise Staging and Production have been out of sync for weeks. That's the problem Orqesta solves."*

**[Show the landing page — https://orqesta.onrender.com]**

> *"Orqesta is a configuration safety layer on top of Flagsmith. It gives you drift detection, audit forensics, policy enforcement, and safe sync — all in one tool."*

---

### ⏱ 0:20 – 0:50 | FEATURE 1 — Environment Drift Detection

**[Click → Dashboard → Compare tab]**

> *"First — drift detection. I'll compare Staging and Production right now."*

- Select **Staging** as source, **Production** as target
- Click **Compare**

> *"In seconds it shows me exactly what's different. Three flags are drifting — `checkout_redesign` is enabled in Staging but OFF in Production. `hero_text` has different values. `new_user_onboarding` exists in Staging but not Production. `dark_mode` is clean — no drift."*

> *"This is what your team is flying blind without. Every diff, categorised, with the actual values side by side."*

---

### ⏱ 0:50 – 1:20 | FEATURE 2 — Safe Sync with Stale-Plan Protection

**[Click → Sync tab]**

> *"Now I want to sync. But I don't want to blindly overwrite Production."*

- Click **Generate Plan**

> *"Orqesta creates a typed plan — 3 operations. I can deselect anything I don't want. Let's say I only want to sync `checkout_redesign`."*

- Deselect the other two operations
- Click **Dry Run**

> *"Dry run first — it previews exactly what will change without touching Flagsmith. Zero writes."*

- Click **Apply**

> *"Now here's the safety feature judges love — stale-plan protection. When I generated this plan, Orqesta took a snapshot of Production's state. Before applying, it re-checks. If someone else changed Production in the meantime, those operations are skipped — no silent overwrites. This is the kind of thing that prevents 2am incidents."*

---

### ⏱ 1:20 – 1:50 | FEATURE 3 — Policy Engine

**[Click → Policy tab]**

> *"Third — governance. Teams need standards. I've defined a policy file with 5 rules."*

- Click **Run Policy Check** on Production

> *"It checks: naming convention — are flags snake_case? Do Production flags have descriptions? Are any archived flags still enabled? Do multivariate allocations sum to 100%? Are Staging flags also enabled in Production?"*

> *"Right now I have 2 violations — `hero_text` has no description in Production, and `new_user_onboarding` violates the parity rule. These exit with code 1 in CI. Put `orqesta lint Production` in your GitHub Actions and broken configs never reach Production."*

---

### ⏱ 1:50 – 2:10 | FEATURE 4 — Audience Guard

**[Click → Audience tab]**

> *"Fourth — audience safety. When you change multivariate flag allocations, real users get affected. Orqesta's Audience Guard compares allocation percentages between environments and flags shifts over 10 percentage points as critical."*

> *"You can also run identity evaluation — give it synthetic user profiles and it tells you exactly which users would lose access to which features. `ENABLEMENT_REGRESSION` caught before it hits real users."*

---

### ⏱ 2:10 – 2:30 | FEATURE 5 — MCP + VS Code Extension

**[Show /mcp page briefly, then /vscode page]**

> *"But we didn't stop at the web dashboard. Orqesta ships an MCP server — meaning your AI assistant in Claude, Cursor, or Kiro can run environment comparisons and policy checks directly in a conversation."*

> *"And a full VS Code extension — 6 sidebar panels, inline code intelligence that puts yellow squiggles on flag references that don't exist in Flagsmith, and release readiness scoring. All without leaving your editor."*

---

### ⏱ 2:30 – 2:50 | THE CLI (For the developers in the room)

**[Switch to terminal]**

```bash
orqesta compare Staging Production
```

> *"Everything in the dashboard is also a CLI command. CI-safe exit codes. JSON output for scripting. The CLI, the web dashboard, the MCP server, and the VS Code extension all use the same core engine."*

```bash
orqesta lint Production --policy ./examples/policy.yml
```

> *"One policy file. One command. Fails your CI build if Production is out of spec."*

---

### ⏱ 2:50 – 3:00 | CLOSE

> *"Orqesta is open source, self-hostable, ships with Docker Compose that includes Flagsmith, and is live right now at orqesta.onrender.com."*

> *"We built it because feature flag drift is a real problem that causes real incidents — and nobody had built a proper safety layer for Flagsmith until now. That's Orqesta."*

**[End on the landing page — https://orqesta.onrender.com]**

---

## Key Lines to Memorise

| Moment | Line |
|---|---|
| Opening | *"It's 2am, your app is broken, and your flags are out of sync."* |
| Compare | *"Every diff, categorised, with actual values side by side."* |
| Stale-plan | *"If someone changed Production in the meantime — no silent overwrites."* |
| Policy | *"Put `orqesta lint` in GitHub Actions and broken configs never reach Production."* |
| Audience | *"ENABLEMENT_REGRESSION caught before it hits real users."* |
| Close | *"Nobody had built a proper safety layer for Flagsmith — until now."* |

---

## URLs to Have Open

| Tab | URL |
|---|---|
| Landing | https://orqesta.onrender.com |
| Dashboard | https://orqesta.onrender.com/app |
| MCP page | https://orqesta.onrender.com/mcp |
| VS Code page | https://orqesta.onrender.com/vscode |
| Docs | https://orqesta.onrender.com/docs |
| GitHub | https://github.com/sohansarkar07/orqesta |

---

## If Something Goes Wrong

| Problem | Recovery |
|---|---|
| Render cold start (site loading slowly) | *"Free tier — waking up — takes 30 seconds"* — keep talking, fill with problem statement |
| Compare returns no drift | Re-run seed script: `ORQUESTA_API_TOKEN=token npx tsx scripts/seed-demo-data.ts` |
| Not connected to Flagsmith | Go to Settings → paste token → Connect |
| CLI not found | Use `npx tsx src/cli/index.ts compare Staging Production` |
| Forensics shows "paid plan required" | *"Audit trail requires Flagsmith paid plan — but the architecture is there"* — skip to Policy |

# Orqesta

<div align="center">

<img src="web/public/orqesta-logo.jpg" alt="Orqesta" width="80" style="border-radius:12px"/>

### Configuration Safety for Flagsmith

*Detect drift. Sync safely. Enforce policy. Ship with confidence.*

🌐 **Live App:** [orqesta.onrender.com](https://orqesta.onrender.com)

[![Demo Video](https://img.shields.io/badge/▶%20DEMO%20VIDEO-red?style=for-the-badge&logo=youtube&logoColor=white)](https://youtu.be/vXoIKF1MvlU?si=Rv6_Lz7esBsuwP_5)
[![Live App](https://img.shields.io/badge/🌐%20LIVE%20APP-0066FF?style=for-the-badge)](https://orqesta.onrender.com)
[![Follow on X](https://img.shields.io/badge/𝕏%20FOLLOW-000000?style=for-the-badge&logo=x&logoColor=white)](https://x.com/orqesta_flag)
[![GitHub](https://img.shields.io/badge/GITHUB-1A1916?style=for-the-badge&logo=github&logoColor=white)](https://github.com/sohansarkar07/orqesta)

![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=flat-square&logo=typescript&logoColor=white)
![Flagsmith](https://img.shields.io/badge/Flagsmith-6B9E78?style=flat-square)
![Docker](https://img.shields.io/badge/Docker-2496ED?style=flat-square&logo=docker&logoColor=white)
![Express](https://img.shields.io/badge/Express-000000?style=flat-square&logo=express&logoColor=white)
![React](https://img.shields.io/badge/React-61DAFB?style=flat-square&logo=react&logoColor=black)
![VS Code](https://img.shields.io/badge/VS%20Code%20Extension-007ACC?style=flat-square&logo=visualstudiocode&logoColor=white)
![MCP](https://img.shields.io/badge/MCP%20Server-8B5CF6?style=flat-square)
![License](https://img.shields.io/badge/License-MIT-green?style=flat-square)
![Tests](https://img.shields.io/badge/Tests-112%20passing-brightgreen?style=flat-square)

</div>

---

## 🔴 Problem Statement

Feature flag teams using Flagsmith across multiple environments face silent, compounding risks every day:

```
THE FLAGSMITH DRIFT CRISIS — BY THE NUMBERS

• Staging and Production flags silently diverge — with no alert, no diff, no audit
• "Who enabled this in Production?" takes 30+ minutes to answer manually
• Archived flags stay enabled — serving users with ghost configurations
• Multivariate allocations shift between environments — user exposure changes undetected
• No naming conventions enforced — flag names become inconsistent overnight
• CI pipelines have no gate for flag policy violations
```

**Core Pain Points:**

1. 🔀 **Drift is invisible** — Flagsmith has no native environment comparison. Teams discover divergence only when Production breaks.

2. 🔍 **Forensics are manual** — The audit log exists but has no field-level before/after diffing. Finding who changed what takes too long.

3. 🚫 **No policy enforcement** — Nothing stops a developer from naming flags incorrectly, shipping without descriptions, or leaving archived flags enabled.

4. ⚠️ **Sync is dangerous** — Blindly copying flags from Staging to Production can silently overwrite concurrent changes made by another engineer.

5. 👥 **User exposure is untracked** — Multivariate allocation shifts between environments change what percentage of users sees each variant — with no warning.

---

## 🟢 What Is Orqesta?

**Orqesta** is an open-source configuration safety layer built on top of [Flagsmith](https://flagsmith.com). It bridges the gap between raw feature flag management and the safety, governance, and observability that production teams actually need.

Unlike the Flagsmith dashboard alone, Orqesta is a **complete configuration safety ecosystem**:

| Capability | Description |
|---|---|
| 🔀 **Environment Compare** | Field-level diff between any two environments — enabled state, values, MV allocations |
| 🔄 **Selective Sync** | Typed plan with dry-run, selective apply, and stale-plan protection against concurrent overwrites |
| 🔍 **Configuration Forensics** | Structured audit history with before/after field values, actor, timestamp, and change type |
| 📋 **Policy Engine** | 5 built-in YAML rules — naming, descriptions, archived flags, MV allocations, parity — with CI exit codes |
| 👥 **Audience Guard** | Detects multivariate allocation shifts and identity-level evaluation regressions before deployment |
| 🤖 **MCP Server** | AI clients (Claude, Cursor, Kiro) can run comparisons and policy checks in a conversation |
| 🖥️ **VS Code Extension** | 6 sidebar panels — live flags, code intelligence, drift view, safety findings, release readiness |

> Give it two environments — and within seconds it tells you: *what's different, who changed it, whether it violates your policy, and whether any users would lose access.*

---

## 🟢 The Solution — Orqesta

Orqesta solves each problem with a targeted, production-ready solution:

| Problem | Orqesta's Solution |
|---|---|
| Silent drift | `orqesta compare` — categorised field-level diff, exits 1 if drift found |
| Dangerous sync | Stale-plan protection — snapshots target state, skips ops if concurrent change detected |
| No forensics | `orqesta inspect` — structured before/after audit with actor and timestamp |
| No policy enforcement | `orqesta lint` — 5 YAML rules, CI-safe exit codes, blocks deployments on violations |
| User exposure shifts | `orqesta guard` — MV allocation diff, critical if shift ≥10pp |
| No IDE integration | VS Code extension — inline squiggles on broken flag references, 6 sidebar panels |
| No AI integration | MCP server — `compare_environments`, `run_policy_check` as AI agent tools |

**The Orqesta Difference:**

```
Traditional Flagsmith workflow:        Orqesta workflow:

Flagsmith Dashboard                    orqesta compare Dev Production
→ manually check each flag        →    → typed drift report in seconds
→ copy values by hand             →    orqesta plan Dev Production
→ hope nothing was missed         →    → review plan, dry-run, selective apply
→ discover drift during incident  →    → stale-plan check before every write
→ dig through audit log manually  →    orqesta inspect checkout_redesign
→ no policy, no CI gate           →    orqesta lint Production --policy ./rules.yml

REACTIVE                               PROACTIVE
```

---


---

## Quick Start

### Option A — npm (global install)

```bash
npm install -g orqesta

export ORQUESTA_API_TOKEN="your_flagsmith_org_token"
orqesta doctor
orqesta compare Staging Production
```

### Option B — Docker (self-hosted Flagsmith + Orqesta, 5 minutes)

```bash
git clone https://github.com/sohansarkar07/orqesta.git
cd orqesta
docker compose up -d

# Wait ~30 seconds, then:
# 1. Open Flagsmith:  http://localhost:8000  — create account + API key
# 2. Open Orqesta:    http://localhost:3001  — paste API key in Settings
```

**→ [Full Docker guide](./QUICKSTART.md)**

### Option C — Flagsmith Cloud + local dev

```bash
git clone https://github.com/sohansarkar07/orqesta.git
cd orqesta && npm install

# Terminal 1 — API server
export ORQUESTA_API_TOKEN="your_flagsmith_org_token"
npm run server         # http://localhost:3001

# Terminal 2 — Web dashboard
cd web && npm run dev  # http://localhost:5173
```

### Option D — CLI from source

```bash
git clone https://github.com/sohansarkar07/orqesta.git
cd orqesta && npm install && npm run build && npm link

export ORQUESTA_API_TOKEN="your_flagsmith_org_token"
orqesta doctor
orqesta compare Staging Production
```

---

## Credentials

Orqesta needs a **Flagsmith Organisation API Token** (Management API).

**Get it from:** Flagsmith dashboard → click your organisation name → **API Access** tab → **Create API Key**.

| Variable | Purpose | Required |
|---|---|---|
| `ORQUESTA_API_TOKEN` | Management API token | Yes |
| `ORQUESTA_API_URL` | Management API base URL | No (default: `https://api.flagsmith.com/api/v1`) |
| `ORQUESTA_ENVIRONMENT_KEY` | Server-side env key (`ser.` prefix) for Flags API | No |
| `ORQUESTA_FLAGS_API_URL` | Flags API base URL | No (default: `https://edge.api.flagsmith.com/api/v1`) |
| `FLAGSMITH_API_KEY` | Legacy alias for `ORQUESTA_API_TOKEN` | No |
| `FLAGSMITH_API_URL` | Legacy alias for `ORQUESTA_API_URL` | No |

Copy `.env.example` to `.env` and fill in your values. Never commit `.env`.

### Self-hosted Flagsmith

```bash
export ORQUESTA_API_TOKEN="your_user_token"
export ORQUESTA_API_URL="http://localhost:8000/api/v1"
export ORQUESTA_FLAGS_API_URL="http://localhost:8000/api/v1"
orqesta doctor
```

> **Note on auth headers:** Flagsmith Cloud Organisation API keys use `Authorization: Api-Key <token>`. Self-hosted Flagsmith user tokens use `Authorization: Token <token>`. Orqesta detects this automatically based on the API URL.

---

## Features

### 1. Environment Drift Detection

Compare any two Flagsmith environments. Every difference is categorised:

| Category | Meaning |
|---|---|
| `enabled_state` | Flag enabled in one env, disabled in the other |
| `value_change` | Remote config value differs |
| `multivariate_allocation` | MV percentage allocation differs |
| `missing_in_target` | Flag exists in source but not target |
| `missing_in_source` | Flag exists in target but not source |

```bash
orqesta compare Staging Production
# exits 0 if in sync, 1 if drift found — CI-safe
```

### 2. Selective Synchronisation with Stale-Plan Protection

Generate a typed plan from drift. Preview with dry-run. Choose which operations to apply. A snapshot of the target state taken at plan-creation time is compared before every apply — concurrent changes are detected and skipped rather than silently overwritten.

```bash
orqesta plan Staging Production
orqesta apply --dry-run          # preview — no writes
orqesta apply                    # interactive y/N gate
orqesta verify Staging Production
```

### 3. Configuration Forensics

Inspect audit history for any feature flag with structured before/after field values.

```bash
orqesta inspect checkout_redesign
orqesta inspect checkout_redesign --with-changes
```

> **Note:** The Flagsmith audit API requires a paid plan. On free-tier Cloud, Orqesta shows a clear message and suggests the CLI fallback.

### 4. Policy Engine

Define standards as YAML, run them in CI.

```bash
orqesta lint Production
orqesta lint Production --policy ./orqesta-policy.yml
# exits 0 if no errors, 1 on violations
```

Five built-in rules: `naming_convention`, `require_description`, `no_archived_flags_enabled`, `multivariate_allocations_sum`, `environment_parity`.

### 5. Audience Regression Guard

Detects multivariate flag allocation shifts between environments that could change what percentage of users sees each variant.

```bash
orqesta guard Staging Production
# critical: shift ≥10pp  → exits 1 (CI-safe)
# warning:  shift 1–9pp
```

### 6. Identity Evaluation

Evaluates synthetic user identities against two environments via the Flagsmith Flags API and classifies any differences in evaluation results.

```bash
# Create a fixture file
orqesta eval Development Production --init

# Edit orqesta-identities.yml, then run:
orqesta eval Development Production

# Output per identity:
#   [ENABLEMENT_REGRESSION] dark_mode — user loses access
#   [VALUE_CHANGE]          hero_text — value changed
```

Fixture file format (`orqesta-identities.yml`):

```yaml
version: 1
identities:
  - identifier: user_standard
    traits: []
  - identifier: user_premium
    traits:
      - key: plan
        value: premium
      - key: country
        value: India
```

Supported regression types: `ENABLEMENT_REGRESSION`, `ENABLEMENT_CHANGE`, `VARIANT_CHANGE`, `VALUE_CHANGE`, `MISSING_FEATURE`, `EVALUATION_ERROR`.

---

## CLI Reference

```
orqesta doctor                                # health check
orqesta environments                          # list projects + environments
orqesta compare <source> <target>             # drift detection
orqesta plan <source> <target>                # generate sync plan
orqesta apply [--dry-run] [--yes]             # apply plan
orqesta verify <source> <target>              # post-sync check
orqesta inspect <feature> [--with-changes]    # audit history
orqesta history <feature>                     # full change history
orqesta lint <environment> [--policy <path>]  # policy checks
orqesta guard <source> <target>               # audience guard (MV allocations)
orqesta eval <source> <target>                # identity-level evaluation
orqesta eval <source> <target> --init         # create starter fixture file
orqesta report <source> <target>              # export report
orqesta config show                           # view config (key masked)
orqesta config set-key <token>                # store token
orqesta config set-url <url>                  # set API URL
orqesta config set-project <id>               # set default project
orqesta config clear                          # remove all stored config
```

---

## Policy Configuration

Create `.orqesta-policy.yml` in your project root:

```yaml
version: 1

policies:
  - id: naming-convention
    description: Flag names must be lowercase snake_case.
    severity: warning
    rule: naming_convention
    pattern: "^[a-z][a-z0-9_]*$"

  - id: production-descriptions
    description: Production flags must have a description.
    severity: error
    rule: require_description
    environments:
      - Production

  - id: no-archived-enabled
    description: Archived flags must not be enabled.
    severity: error
    rule: no_archived_flags_enabled

  - id: mv-allocations
    description: Multivariate allocations must sum to exactly 100%.
    severity: error
    rule: multivariate_allocations_sum

  - id: staging-production-parity
    description: Features enabled in Staging must also be enabled in Production.
    severity: warning
    rule: environment_parity
    parity_source: Staging
    environments:
      - Production
```

---

## Demo Data

Seed a fresh Flagsmith instance with intentional drift for demonstration:

```bash
export ORQUESTA_API_TOKEN="your_token"
export ORQUESTA_API_URL="http://localhost:8000/api/v1"  # self-hosted
npx tsx scripts/seed-demo-data.ts
```

This creates four flags with intentional drift between Staging and Production:

| Flag | Staging | Production | Drift type |
|---|---|---|---|
| `checkout_redesign` | enabled | disabled | enabled_state |
| `hero_text` | "Save 20% Today" | "Free Shipping" | value_change |
| `dark_mode` | disabled | disabled | — (no drift) |
| `new_user_onboarding` | enabled | disabled | enabled_state |

---

## Architecture

```
src/
├── cli/commands/           12 CLI commands
├── flagsmith/client.ts     Management API + Flags API HTTP client (dual auth)
├── drift/comparator.ts     Cross-environment diff engine
├── sync/
│   ├── planner.ts          Drift → SyncPlan with snapshot + checksum
│   └── executor.ts         Stale detection, apply, post-sync verification
├── policies/               Policy engine — schema, loader, runner, 5 built-in rules
├── audience/               Audience Regression Guard + identity evaluation engine
├── mcp/server.ts           MCP server — 5 tools for AI clients
├── config/index.ts         ConfigManager — env vars + local store
└── types/                  Flagsmith, drift, sync types

server/
├── index.ts                Express API server
└── routes/                 settings, environments, compare, sync,
                            forensics, policy, audience, eval

web/src/
├── pages/app/              Dashboard: Overview, Compare, Sync, Forensics,
│                           Policy, Audience, Settings
├── lib/api.ts              Typed fetch client
└── lib/hooks.ts            React data hooks
```

### Flagsmith API endpoints used

| Operation | Endpoint | Auth |
|---|---|---|
| Test connectivity | `GET /organisations/` | Management API |
| List projects | `GET /projects/?organisation=<id>` | Management API |
| List environments | `GET /environments/?project=<id>` | Management API |
| Fetch feature states | `GET /environments/<key>/featurestates/` | Management API |
| Update feature state | `PATCH /environments/<key>/featurestates/<id>/` | Management API |
| Audit log | `GET /audit/?project=<id>` | Management API |
| Audit entry detail | `GET /audit/<id>/` | Management API |
| Project features | `GET /projects/<id>/features/` | Management API |
| Segments | `GET /projects/<id>/segments/` | Management API |
| Identity evaluation | `POST /identities/` | Flags API (`ser.` or client key) |
| Environment document | `GET /environment-document/` | Flags API (`ser.` key) |

Authentication:
- **Flagsmith Cloud** — `Authorization: Api-Key <org_token>`
- **Self-hosted** — `Authorization: Token <user_token>`
- **Flags API** — `X-Environment-Key: <env_key>`

Orqesta detects Cloud vs self-hosted automatically based on the API URL.

---

## Self-Hosted Setup

```bash
# Start Flagsmith + Orqesta together
docker compose up -d

# Check status
docker compose ps

# View logs
docker compose logs -f flagsmith

# Create admin account (first time)
# Open http://localhost:8000 and register
# OR use the API:
# POST http://localhost:8000/api/v1/auth/users/
# {"email":"admin@example.com","first_name":"Admin","last_name":"User","password":"yourpassword"}

# Seed demo data
export ORQUESTA_API_TOKEN="your_user_token"
export ORQUESTA_API_URL="http://localhost:8000/api/v1"
npx tsx scripts/seed-demo-data.ts

# Verify
orqesta doctor
```

The `docker-compose.yml` runs:
- **Flagsmith** on port `8000` (API + Admin UI)
- **PostgreSQL** on port `5432`
- **Orqesta** on port `3001` (API + web dashboard)

---

## MCP Server

Orqesta ships an MCP (Model Context Protocol) server that exposes its core tools to AI clients (Claude Desktop, Cursor, Kiro, VS Code, etc.).

### Configuration

Add to your MCP client config (replace `/path/to/orqesta`):

```json
{
  "mcpServers": {
    "orqesta": {
      "command": "node",
      "args": ["/path/to/orqesta/dist/src/mcp/server.js"],
      "env": {
        "ORQUESTA_API_TOKEN": "your_flagsmith_org_token",
        "ORQUESTA_API_URL": "https://api.flagsmith.com/api/v1"
      }
    }
  }
}
```

For self-hosted Flagsmith, also set `ORQUESTA_FLAGS_API_URL` to your instance URL.

### Available tools

| Tool | Description |
|---|---|
| `get_environments` | List all projects and environments |
| `compare_environments` | Detect drift between two environments |
| `run_policy_check` | Run policy rules against an environment |
| `run_audience_guard` | Compare MV allocation shifts |
| `eval_identities` | Identity-level evaluation across two environments |

All tools use the same core logic as the CLI — no duplicate business logic.

---

## Tests

```bash
npm test         # 112 tests across 10 test files
```

All tests are pure unit tests — no live API calls. Flagsmith responses are mocked.

| File | Tests | Coverage |
|---|---|---|
| `tests/drift.comparator.test.ts` | 9 | Drift detection, all 5 categories |
| `tests/sync.planner.test.ts` | 8 | Plan generation, checksums |
| `tests/sync.stale.test.ts` | 8 | Stale-plan detection |
| `tests/forensics.test.ts` | 14 | Audit entry parsing |
| `tests/policy.test.ts` | 37 | All 5 policy rules |
| `tests/audience.guard.test.ts` | 11 | Audience Regression Guard |
| `tests/audience.evaluator.test.ts` | 6 | Identity evaluation engine |
| `server/tests/compare.test.ts` | 6 | Compare API route |
| `server/tests/sync.test.ts` | 6 | Sync plan + apply routes |
| `server/tests/settings.test.ts` | 7 | Credentials + secret masking |

---

## Known Limitations

1. **Audit log** — Requires a paid Flagsmith plan. Free-tier Cloud returns 500; Orqesta shows a clear message.
2. **Segment rule diffing** — Cross-environment segment comparison is not implemented. Only environment-default feature state drift is detected.
3. **`missing_in_target` sync** — Flags absent from the target are shown but not auto-created. Create the feature in Flagsmith first, then sync the state.
4. **Identity overrides** — Out of scope. Identity-level overrides are per-environment by design.
5. **Change Requests** — Flagsmith's built-in four-eyes approval (Scale-Up/Enterprise) is not integrated. Orqesta provides its own interactive confirmation gate.

---

## License

MIT

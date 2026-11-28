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

## 🏗️ System Architecture

### 1. High-Level System Overview

```mermaid
graph TB
    subgraph Clients["Client Interfaces"]
        CLI["🖥️ CLI<br/>11 commands"]
        WEB["🌐 Web Dashboard<br/>React SPA"]
        VSC["💻 VS Code Extension<br/>6 sidebar panels"]
        MCP["🤖 MCP Server<br/>AI agent tools"]
    end

    subgraph Core["Orqesta Core — Express API :3001"]
        SETTINGS["/api/settings"]
        COMPARE["/api/compare"]
        SYNC["/api/sync"]
        FORENSICS["/api/forensics"]
        POLICY["/api/policy"]
        AUDIENCE["/api/audience"]
        EVAL["/api/audience/eval"]
        ENV["/api/environments"]
    end

    subgraph Engines["Core Engines — TypeScript Modules"]
        DRIFT["Drift Engine<br/>comparator + normaliser"]
        PLANNER["Sync Engine<br/>planner + executor"]
        FORENSICS_E["Forensics Engine<br/>audit + change_details"]
        POLICY_E["Policy Engine<br/>5 rules + YAML loader"]
        AUDIENCE_E["Audience Guard<br/>allocations + identity eval"]
    end

    subgraph Flagsmith["Flagsmith — Management API"]
        FS_CLOUD["☁️ Flagsmith Cloud<br/>api.flagsmith.com"]
        FS_SELF["🐳 Self-hosted Flagsmith<br/>localhost:8000"]
    end

    CLI --> Core
    WEB --> Core
    VSC --> Core
    MCP --> Core

    COMPARE --> DRIFT
    SYNC --> PLANNER
    FORENSICS --> FORENSICS_E
    POLICY --> POLICY_E
    AUDIENCE --> AUDIENCE_E
    EVAL --> AUDIENCE_E

    DRIFT --> Flagsmith
    PLANNER --> Flagsmith
    FORENSICS_E --> Flagsmith
    POLICY_E --> Flagsmith
    AUDIENCE_E --> Flagsmith

    style Clients fill:#1A1916,stroke:#6B9E78,color:#fff
    style Core fill:#1E3A2A,stroke:#6B9E78,color:#fff
    style Engines fill:#2D5F3F,stroke:#A8C49A,color:#fff
    style Flagsmith fill:#F5F0E6,stroke:#7A6B4A,color:#1A1916
```

---

### 2. Docker Compose Infrastructure

```mermaid
graph LR
    subgraph Docker["docker compose up -d"]
        subgraph Network["orqesta-network (bridge)"]
            PG["🐘 postgres:14-alpine<br/>:5432<br/>flagsmith DB"]
            FS["🚩 flagsmith/flagsmith:latest<br/>:8000<br/>Self-hosted Flagsmith"]
            OQ["⚙️ orqesta (built)<br/>:3001<br/>API + React frontend"]
        end
    end

    BROWSER["🌐 Browser"] -->|localhost:8000| FS
    BROWSER -->|localhost:3001| OQ
    FS -->|DATABASE_URL| PG
    OQ -->|http://flagsmith:8000/api/v1| FS

    style Docker fill:#1A2634,stroke:#2496ED,color:#fff
    style Network fill:#1E2D3D,stroke:#2496ED,color:#fff
    style PG fill:#336791,stroke:#336791,color:#fff
    style FS fill:#2D5F3F,stroke:#6B9E78,color:#fff
    style OQ fill:#1A1916,stroke:#A8C49A,color:#fff
```

---

### 3. Drift Detection Pipeline

```mermaid
sequenceDiagram
    participant U as User / CI
    participant API as Orqesta API
    participant DC as DriftComparator
    participant FS as Flagsmith API

    U->>API: POST /api/compare {source, target, projectId}
    API->>FS: GET /environments/{srcKey}/featurestates/
    FS-->>API: source feature states []
    API->>FS: GET /environments/{tgtKey}/featurestates/
    FS-->>API: target feature states []
    API->>DC: compare(sourceStates, targetStates)
    DC->>DC: normalise enabled_state
    DC->>DC: normalise value_change
    DC->>DC: normalise multivariate_allocation
    DC->>DC: detect missing_in_target
    DC->>DC: detect missing_in_source
    DC-->>API: DriftReport {drifts[], summary}
    API-->>U: drift report (exits 1 if drift found)
```

---

### 4. Sync Pipeline with Stale-Plan Protection

```mermaid
sequenceDiagram
    participant U as User
    participant API as Orqesta API
    participant P as SyncPlanner
    participant E as SyncExecutor
    participant FS as Flagsmith API

    U->>API: POST /api/sync/plan {source, target}
    API->>FS: fetch source + target states
    FS-->>API: states
    API->>P: generatePlan(drift)
    P-->>API: SyncPlan {operations[], targetSnapshot}
    API-->>U: plan (stored server-side)

    Note over API: Plan + snapshot held in memory

    U->>API: POST /api/sync/apply {selectedOps[]}
    API->>FS: re-fetch target states
    FS-->>API: current target states
    API->>API: compare with targetSnapshot
    
    alt Target unchanged
        API->>E: execute selected operations
        E->>FS: PATCH /featurestates/{id}/ (per op)
        FS-->>E: updated
        E-->>API: results[]
        API-->>U: ✅ apply summary
    else Target changed since plan
        API-->>U: ⚠️ stale ops skipped — re-run plan
    end
```

---

### 5. Policy Engine Pipeline

```mermaid
flowchart TD
    START([orqesta lint Production]) --> LOAD[Load policy YAML]
    LOAD --> FETCH[Fetch all feature states\nfrom Flagsmith API]
    FETCH --> RULES

    subgraph RULES["Run 5 Built-in Rules"]
        R1["naming_convention\nRegex match on flag names"]
        R2["require_description\nFlags must have descriptions"]
        R3["no_archived_flags_enabled\nArchived flags cannot be enabled"]
        R4["multivariate_allocations_sum\nMV % must sum to 100"]
        R5["environment_parity\nSource flags must exist in target"]
    end

    RULES --> COLLECT[Collect violations]
    COLLECT --> SCORE[Calculate compliance score]
    SCORE --> CHECK{Any errors?}
    CHECK -->|Yes| FAIL["❌ Exit code 1\nCI build fails"]
    CHECK -->|No warnings| PASS["✅ Exit code 0\nCI build passes"]
    CHECK -->|Warnings only| WARN["⚠️ Exit code 0\nWarnings shown"]

    style RULES fill:#2D3748,stroke:#6B9E78,color:#fff
    style FAIL fill:#742A2A,stroke:#FC8181,color:#fff
    style PASS fill:#1A3A2A,stroke:#6B9E78,color:#fff
    style WARN fill:#3D3010,stroke:#D69E2E,color:#fff
```

---

### 6. VS Code Extension Architecture

```mermaid
graph TB
    subgraph VSCode["VS Code Extension"]
        ACT["Activity Bar\nORQESTA icon"]
        subgraph Panels["6 Sidebar Panels"]
            OV["🏠 Overview"]
            FF["🚩 Feature Flags"]
            CI["🔍 Code Intelligence"]
            DR["⇄ Environment Drift"]
            SF["🛡️ Safety Findings"]
            RR["🚀 Release Readiness"]
        end
        SS["SecretStorage\n(API token — never in settings.json)"]
        SCAN["FlagScanner\nworkspace TS/JS scan"]
        DIAG["DiagnosticsProvider\nyellow squiggles"]
    end

    subgraph API["Orqesta API Server"]
        EP["/api/* endpoints"]
    end

    subgraph FS["Flagsmith"]
        FSAPI["Management API"]
    end

    ACT --> Panels
    FF --> EP
    DR --> EP
    SF --> EP
    RR --> EP
    CI --> SCAN
    SCAN --> DIAG
    SS -->|token| EP
    EP --> FSAPI

    style VSCode fill:#1A1A2E,stroke:#007ACC,color:#fff
    style Panels fill:#16213E,stroke:#007ACC,color:#fff
    style API fill:#1E3A2A,stroke:#6B9E78,color:#fff
    style FS fill:#F5F0E6,stroke:#7A6B4A,color:#1A1916
```

---

### 7. MCP Server Architecture

```mermaid
graph LR
    subgraph AI["AI Clients"]
        CLAUDE["Claude Desktop"]
        CURSOR["Cursor"]
        KIRO["Kiro IDE"]
        VSCODE_AI["VS Code Copilot"]
    end

    subgraph MCP["MCP Server\ndist/src/mcp/server.js"]
        T1["get_environments"]
        T2["compare_environments"]
        T3["run_policy_check"]
        T4["run_audience_guard"]
        T5["eval_identities"]
    end

    subgraph API["Orqesta API :3001"]
        EP["/api/* endpoints"]
    end

    AI -->|stdio / MCP protocol| MCP
    T1 --> EP
    T2 --> EP
    T3 --> EP
    T4 --> EP
    T5 --> EP

    style AI fill:#1A1916,stroke:#8B5CF6,color:#fff
    style MCP fill:#2D1F4E,stroke:#8B5CF6,color:#fff
    style API fill:#1E3A2A,stroke:#6B9E78,color:#fff
```

---

### 8. CI/CD Integration Pipeline

```mermaid
flowchart LR
    PR["👨‍💻 Developer\nopens PR"] --> GH["GitHub Actions\nworkflow runs"]
    GH --> LINT["orqesta lint Production\n--policy ./rules.yml"]
    LINT --> CHECK{Exit code?}
    CHECK -->|0 — no errors| PASS["✅ Check passes\nPR can merge"]
    CHECK -->|1 — violations| BLOCK["❌ Check fails\nPR blocked"]
    BLOCK --> FIX["Developer fixes\nflag configuration"]
    FIX --> PR

    style PR fill:#1A1916,stroke:#6B9E78,color:#fff
    style GH fill:#24292E,stroke:#6B9E78,color:#fff
    style PASS fill:#1A3A2A,stroke:#6B9E78,color:#fff
    style BLOCK fill:#742A2A,stroke:#FC8181,color:#fff
```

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

## 💻 VS Code Extension

Orqesta ships a native VS Code extension that brings all its tools directly into your editor — no terminal required.

```
code --install-extension packages/vscode-extension/orqesta-vscode-0.1.0.vsix
```

### Activity Bar — 6 Panels

| Panel | What it shows |
|---|---|
| 🏠 **Overview** | Connection status, org name, project, environment summary |
| 🚩 **Feature Flags** | Live Flagsmith flag browser — search and copy flag names |
| 🔍 **Code Intelligence** | Scans TS/JS workspace — yellow squiggles on missing/archived flag references |
| ⇄ **Environment Drift** | Runs the compare engine — results grouped by category |
| 🛡️ **Safety Findings** | Aggregated issues from all checks in one panel |
| 🚀 **Release Readiness** | Consolidated pass/warn/fail — READY only when checks actually pass |

### Code Intelligence

The extension scans your TypeScript and JavaScript workspace for Flagsmith SDK usage patterns:

```ts
flagsmith.isFeatureEnabled('checkout_redesign')  // ← squiggle if flag doesn't exist
flagsmith.getValue('hero_text')                   // ← squiggle if flag is archived
```

Detects:
- **Missing flags** — referenced in code but not in Flagsmith
- **Unused flags** — in Flagsmith but not referenced in code
- **Archived flags** — code still references a flag marked archived in Flagsmith

### Commands

| Command | Description |
|---|---|
| `ORQESTA: Connect to Flagsmith` | Set Organisation API token (stored in SecretStorage) |
| `ORQESTA: Refresh Feature Flags` | Reload flags from Flagsmith |
| `ORQESTA: Scan Workspace` | Scan for flag references in your code |
| `ORQESTA: Compare Environments` | Run environment drift detection |
| `ORQESTA: Run Audience Guard` | Check MV allocation shifts |
| `ORQESTA: Evaluate Identities` | Identity-level regression evaluation |
| `ORQESTA: Run Policy Check` | Governance policy rules |
| `ORQESTA: Review Sync Plan` | Generate and selectively apply a sync plan |
| `ORQESTA: Open Dashboard` | Open Orqesta web dashboard in browser |

### Setup

**Prerequisites:** Orqesta API server must be running (`npm run server` or Docker).

```bash
# Step 1 — Start the API server
npm run server         # http://localhost:3001

# Step 2 — Install the extension
code --install-extension packages/vscode-extension/orqesta-vscode-0.1.0.vsix

# Step 3 — Reload VS Code, then connect
# Ctrl+Shift+P → ORQESTA: Connect to Flagsmith → paste your Org API token

# Step 4 — Click the ORQESTA icon in the Activity Bar
```

**Custom server URL** (e.g. Render deployment):
```
Settings → search "orqesta" → Server URL → https://orqesta.onrender.com
```

### Configuration

| Setting | Default | Description |
|---|---|---|
| `orqesta.serverUrl` | `http://localhost:3001` | Orqesta API server URL |
| `orqesta.autoScan` | `true` | Auto-scan workspace on file save |
| `orqesta.scanInclude` | `["**/*.ts","**/*.tsx","**/*.js","**/*.jsx"]` | Files to scan |
| `orqesta.defaultProject` | — | Default Flagsmith project ID |
| `orqesta.defaultSourceEnv` | — | Default source environment |
| `orqesta.defaultTargetEnv` | — | Default target environment |

### Security

- API tokens stored in **VS Code SecretStorage only** — never in `settings.json` or logs
- All Flagsmith communication goes through the **Orqesta API server** — the extension never talks to Flagsmith directly
- Source code is scanned **locally** — never sent to any external service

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

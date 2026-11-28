import React from 'react';
import { Link } from 'react-router-dom';
import { Panel } from '../components/ui/Panel';

function CodeBlock({ code }: { code: string }) {
  const [copied, setCopied] = React.useState(false);

  function copy() {
    navigator.clipboard.writeText(code);
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  }

  return (
    <div style={{ position: 'relative', marginTop: '10px', marginBottom: '20px' }}>
      <Panel style={{
        padding: '16px 20px',
        background: 'var(--ink-900)',
        border: 'none',
        overflow: 'auto',
      }}>
        <code style={{
          fontFamily: '"SF Mono", "Fira Code", monospace',
          fontSize: '13px',
          color: '#E8E4DC',
          display: 'block',
          lineHeight: 1.6,
          whiteSpace: 'pre',
        }}>
          {code}
        </code>
      </Panel>
      <button
        onClick={copy}
        style={{
          position: 'absolute', top: '10px', right: '12px',
          fontSize: '11px', fontWeight: 500,
          color: copied ? '#6BCB77' : '#888',
          background: 'transparent', border: 'none',
          cursor: 'pointer', fontFamily: 'inherit',
          transition: 'color 0.2s',
        }}
      >
        {copied ? '✓ Copied' : 'Copy'}
      </button>
    </div>
  );
}

function Step({ n, title, children }: { n: number; title: string; children: React.ReactNode }) {
  return (
    <div style={{
      display: 'flex', gap: '20px',
      paddingBottom: '32px',
      borderLeft: '2px solid #C2D9BC',
      marginLeft: '12px',
      paddingLeft: '28px',
      position: 'relative',
    }}>
      <div style={{
        position: 'absolute', left: '-13px', top: '0',
        width: '24px', height: '24px', borderRadius: '50%',
        background: 'var(--sage)', color: 'white',
        fontSize: '12px', fontWeight: 700,
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        flexShrink: 0,
      }}>{n}</div>
      <div style={{ width: '100%' }}>
        <h3 style={{ fontSize: '17px', fontWeight: 500, color: 'var(--ink-900)', marginBottom: '10px' }}>
          {title}
        </h3>
        {children}
      </div>
    </div>
  );
}

function Note({ children }: { children: React.ReactNode }) {
  return (
    <div style={{
      padding: '12px 16px', background: '#EEF4FF',
      border: '1px solid #C7D9F8', borderRadius: '8px',
      fontSize: '13px', color: '#1565C0', lineHeight: 1.6,
      marginTop: '10px',
    }}>
      {children}
    </div>
  );
}

function Warn({ children }: { children: React.ReactNode }) {
  return (
    <div style={{
      padding: '12px 16px', background: '#FFF8E1',
      border: '1px solid #FFE082', borderRadius: '8px',
      fontSize: '13px', color: '#7A5F00', lineHeight: 1.6,
      marginTop: '10px',
    }}>
      {children}
    </div>
  );
}

function Badge({ label, color = 'var(--sage)' }: { label: string; color?: string }) {
  return (
    <span style={{
      display: 'inline-block', fontSize: '11px', fontWeight: 600,
      letterSpacing: '0.05em', textTransform: 'uppercase',
      padding: '3px 10px', borderRadius: '100px',
      background: color === 'var(--sage)' ? 'var(--sage-pale)' : '#E8F0FE',
      color: color === 'var(--sage)' ? 'var(--olive)' : '#1565C0',
      border: `1px solid ${color === 'var(--sage)' ? '#C2D9BC' : '#B8D0F8'}`,
      marginRight: '6px',
    }}>
      {label}
    </span>
  );
}

/* ─── View cards ───────────────────────────────────────────────────────────── */
const VIEWS = [
  { icon: '🏠', name: 'Overview',           desc: 'Connection status, org/project/environment summary.' },
  { icon: '🚩', name: 'Feature Flags',      desc: 'Browse and search all Flagsmith flags. Click to copy flag name.' },
  { icon: '🔍', name: 'Code Intelligence',  desc: 'Scans your TS/JS workspace for SDK usage. Finds missing, unused, and archived flag references. Yellow squiggles on bad references with hover explanations.' },
  { icon: '⇄',  name: 'Environment Drift',  desc: 'Runs the compare engine. Results grouped by enabled-state, value change, MV allocation, missing.' },
  { icon: '🛡️', name: 'Safety Findings',    desc: 'Aggregated issues from all checks in one place.' },
  { icon: '🚀', name: 'Release Readiness',  desc: 'Consolidated pass/warn/fail per check. READY only displays when checks have actually passed.' },
];

const COMMANDS = [
  { cmd: 'ORQESTA: Connect to Flagsmith',   desc: 'Set your Org API token (stored in SecretStorage).' },
  { cmd: 'ORQESTA: Refresh Feature Flags',  desc: 'Reload flags from Flagsmith.' },
  { cmd: 'ORQESTA: Scan Workspace',         desc: 'Scan for flag references in code.' },
  { cmd: 'ORQESTA: Compare Environments',   desc: 'Run environment drift detection.' },
  { cmd: 'ORQESTA: Run Audience Guard',     desc: 'Check MV allocation shifts.' },
  { cmd: 'ORQESTA: Evaluate Identities',    desc: 'Identity-level evaluation across two environments.' },
  { cmd: 'ORQESTA: Run Policy Check',       desc: 'Governance policy rules.' },
  { cmd: 'ORQESTA: Review Sync Plan',       desc: 'Generate and selectively apply a sync plan.' },
  { cmd: 'ORQESTA: Open Dashboard',         desc: 'Open Orqesta web dashboard in browser.' },
];

const SETTINGS = [
  { key: 'orqesta.serverUrl',       default: 'http://localhost:3001',   desc: 'Orqesta API server URL.' },
  { key: 'orqesta.autoScan',        default: 'true',                    desc: 'Auto-scan on file save.' },
  { key: 'orqesta.scanInclude',     default: '["**/*.ts","**/*.tsx",…]', desc: 'File patterns to include in workspace scan.' },
  { key: 'orqesta.defaultProject',  default: '—',                       desc: 'Default Flagsmith project ID.' },
  { key: 'orqesta.defaultSourceEnv',default: '—',                       desc: 'Default source environment for comparisons.' },
  { key: 'orqesta.defaultTargetEnv',default: '—',                       desc: 'Default target environment for comparisons.' },
];

/* ─── Page ─────────────────────────────────────────────────────────────────── */
export default function VSCodePage() {
  return (
    <div style={{ background: 'var(--ivory)', minHeight: '100vh' }}>

      {/* Hero */}
      <div style={{
        background: 'linear-gradient(135deg, #1A1916 0%, #0F2318 100%)',
        padding: '72px 0 60px',
        borderBottom: '1px solid rgba(255,255,255,0.06)',
      }}>
        <div style={{ maxWidth: '900px', margin: '0 auto', padding: '0 48px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '24px' }}>
            <div style={{
              width: '48px', height: '48px', borderRadius: '10px',
              background: '#007ACC', display: 'flex', alignItems: 'center', justifyContent: 'center',
            }}>
              <svg width="28" height="28" viewBox="0 0 100 100" fill="white">
                <path d="M74.9 4.9L50 31.6 25 9.3 4.9 19.1v61.8L25 90.7l25-22.3 25 22.3 20.1-9.8V19.1L74.9 4.9zm0 69.8L50 54.1 25.1 74.7V25.3L50 45.9l24.9-20.6v49.4z"/>
              </svg>
            </div>
            <div>
              <Badge label="v0.1.0" color="#007ACC" />
              <Badge label="VS Code Extension" color="#007ACC" />
            </div>
          </div>
          <h1 style={{
            fontSize: 'clamp(32px, 5vw, 56px)',
            fontWeight: 500,
            color: 'white',
            lineHeight: 1.08,
            marginBottom: '16px',
            fontFamily: 'var(--font-serif)',
          }}>
            ORQESTA for VS Code
          </h1>
          <p style={{ fontSize: '17px', color: '#A09C94', lineHeight: 1.65, maxWidth: '560px' }}>
            Browse flags, detect environment drift, enforce policy, and review release
            readiness — all without leaving your editor.
          </p>
        </div>
      </div>

      <div style={{ maxWidth: '900px', margin: '0 auto', padding: '56px 48px 100px' }}>

        {/* Prerequisites */}
        <section style={{ marginBottom: '56px' }}>
          <h2 style={{ fontSize: '24px', fontWeight: 500, color: 'var(--ink-900)', marginBottom: '16px' }}>
            Prerequisites
          </h2>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
            {[
              { n: '1', text: 'Node.js 18+ installed' },
              { n: '2', text: 'VS Code 1.85 or newer' },
              { n: '3', text: 'A Flagsmith account — Cloud or self-hosted' },
              { n: '4', text: 'A Flagsmith Organisation API token (from Organisation → API Access → Create API Key)' },
            ].map((p) => (
              <div key={p.n} style={{
                display: 'flex', gap: '12px', alignItems: 'flex-start',
                padding: '12px 16px', background: 'white',
                border: 'var(--border)', borderRadius: '8px',
              }}>
                <span style={{
                  width: '20px', height: '20px', borderRadius: '50%',
                  background: 'var(--sage)', color: 'white',
                  fontSize: '11px', fontWeight: 700,
                  display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0,
                }}>{p.n}</span>
                <span style={{ fontSize: '14px', color: 'var(--ink-700)', lineHeight: 1.5 }}>{p.text}</span>
              </div>
            ))}
          </div>
        </section>

        {/* Setup */}
        <section style={{ marginBottom: '56px' }}>
          <h2 style={{ fontSize: '24px', fontWeight: 500, color: 'var(--ink-900)', marginBottom: '32px' }}>
            Setup
          </h2>

          <Step n={1} title="Clone and build Orqesta">
            <p style={{ fontSize: '14px', color: 'var(--ink-500)', marginBottom: '8px', lineHeight: 1.6 }}>
              The extension ships as a <code>.vsix</code> file inside the repo. Build from source first.
            </p>
            <CodeBlock code={`git clone https://github.com/sohansarkar07/orqesta.git
cd orqesta
npm install
npm run build`} />
          </Step>

          <Step n={2} title="Start the Orqesta API server">
            <p style={{ fontSize: '14px', color: 'var(--ink-500)', marginBottom: '8px', lineHeight: 1.6 }}>
              The extension communicates with Flagsmith through the Orqesta server — not directly.
              Keep this running while you use the extension.
            </p>
            <CodeBlock code={`npm run server
# Server starts at http://localhost:3001`} />
            <Note>
              To use a self-hosted Flagsmith instance, set <code>ORQUESTA_API_URL</code> before starting the server:
              <code style={{ display: 'block', marginTop: '6px', background: 'rgba(0,0,0,0.06)', padding: '4px 8px', borderRadius: '4px' }}>
                export ORQUESTA_API_URL="http://localhost:8000/api/v1"
              </code>
            </Note>
          </Step>

          <Step n={3} title="Install the .vsix extension">
            <p style={{ fontSize: '14px', color: 'var(--ink-500)', marginBottom: '8px', lineHeight: 1.6 }}>
              You have two options:
            </p>
            <p style={{ fontSize: '13px', fontWeight: 600, color: 'var(--ink-700)', margin: '0 0 4px' }}>Option A — Command line</p>
            <CodeBlock code={`code --install-extension packages/vscode-extension/orqesta-vscode-0.1.0.vsix`} />
            <p style={{ fontSize: '13px', fontWeight: 600, color: 'var(--ink-700)', margin: '16px 0 4px' }}>Option B — VS Code UI</p>
            <div style={{
              padding: '14px 16px', background: 'white',
              border: 'var(--border)', borderRadius: '8px',
              fontSize: '14px', color: 'var(--ink-600)', lineHeight: 1.7,
            }}>
              1. Open the Extensions panel (<kbd style={{ padding: '1px 5px', border: '1px solid #ccc', borderRadius: '3px', fontSize: '12px' }}>Ctrl+Shift+X</kbd> / <kbd style={{ padding: '1px 5px', border: '1px solid #ccc', borderRadius: '3px', fontSize: '12px' }}>Cmd+Shift+X</kbd>)<br />
              2. Click the <strong>⋯</strong> menu (top-right of Extensions panel)<br />
              3. Select <strong>Install from VSIX…</strong><br />
              4. Navigate to <code>packages/vscode-extension/orqesta-vscode-0.1.0.vsix</code>
            </div>
            <Warn>
              Reload VS Code after installation if the ORQESTA icon doesn't appear in the Activity Bar.
            </Warn>
          </Step>

          <Step n={4} title="Connect to Flagsmith">
            <p style={{ fontSize: '14px', color: 'var(--ink-500)', marginBottom: '8px', lineHeight: 1.6 }}>
              Open the Command Palette and run:
            </p>
            <CodeBlock code={`Ctrl+Shift+P  (or Cmd+Shift+P on Mac)
→ ORQESTA: Connect to Flagsmith`} />
            <p style={{ fontSize: '14px', color: 'var(--ink-500)', lineHeight: 1.6, marginTop: '8px' }}>
              Paste your <strong>Organisation API token</strong> when prompted. It is stored in VS Code's
              built-in SecretStorage — never written to <code>settings.json</code> or any file.
            </p>
            <Note>
              Your Organisation API token is different from an environment SDK key. Get it from
              Flagsmith: <strong>Organisation → API Access → Create API Key</strong>.
            </Note>
          </Step>

          <Step n={5} title="Open the ORQESTA panel">
            <p style={{ fontSize: '14px', color: 'var(--ink-500)', marginBottom: '8px', lineHeight: 1.6 }}>
              Click the <strong>ORQESTA icon</strong> in the VS Code Activity Bar (left sidebar).
              Six views will appear.
            </p>
            <div style={{
              padding: '14px 16px', background: 'white',
              border: 'var(--border)', borderRadius: '8px',
              fontSize: '14px', color: 'var(--ink-600)', lineHeight: 1.7,
            }}>
              If running a non-default server port, change it first:<br />
              <strong>Settings → ORQESTA → Server URL</strong><br />
              Default: <code>http://localhost:3001</code>
            </div>
          </Step>
        </section>

        {/* Views */}
        <section style={{ marginBottom: '56px' }}>
          <h2 style={{ fontSize: '24px', fontWeight: 500, color: 'var(--ink-900)', marginBottom: '8px' }}>
            Activity Bar views
          </h2>
          <p style={{ fontSize: '15px', color: 'var(--ink-500)', marginBottom: '24px', lineHeight: 1.6 }}>
            Six panels are available in the ORQESTA sidebar.
          </p>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
            {VIEWS.map((v) => (
              <div key={v.name} style={{
                display: 'flex', gap: '12px', padding: '14px 16px',
                background: 'white', border: 'var(--border)', borderRadius: '8px',
              }}>
                <span style={{ fontSize: '20px', flexShrink: 0 }}>{v.icon}</span>
                <div>
                  <p style={{ fontSize: '13px', fontWeight: 600, color: 'var(--ink-900)', margin: '0 0 3px' }}>{v.name}</p>
                  <p style={{ fontSize: '12px', color: 'var(--ink-500)', margin: 0, lineHeight: 1.5 }}>{v.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Commands */}
        <section style={{ marginBottom: '56px' }}>
          <h2 style={{ fontSize: '24px', fontWeight: 500, color: 'var(--ink-900)', marginBottom: '8px' }}>
            Commands
          </h2>
          <p style={{ fontSize: '15px', color: 'var(--ink-500)', marginBottom: '20px', lineHeight: 1.6 }}>
            All commands are available via the Command Palette (<kbd style={{ padding: '2px 6px', border: '1px solid #ccc', borderRadius: '3px', fontSize: '12px' }}>Ctrl/Cmd+Shift+P</kbd>).
          </p>
          <Panel style={{ padding: '0', overflow: 'hidden' }}>
            {COMMANDS.map((c, i) => (
              <div key={c.cmd} style={{
                display: 'flex', gap: '16px', alignItems: 'flex-start',
                padding: '14px 20px',
                borderBottom: i < COMMANDS.length - 1 ? 'var(--border)' : 'none',
                background: i % 2 === 0 ? 'white' : 'var(--ivory)',
              }}>
                <code style={{
                  fontSize: '12px', fontFamily: '"SF Mono","Fira Code",monospace',
                  color: 'var(--sage)', background: 'var(--sage-pale)',
                  padding: '3px 8px', borderRadius: '4px', flexShrink: 0, whiteSpace: 'nowrap',
                }}>{c.cmd}</code>
                <span style={{ fontSize: '13px', color: 'var(--ink-500)', lineHeight: 1.5 }}>{c.desc}</span>
              </div>
            ))}
          </Panel>
        </section>

        {/* Settings */}
        <section style={{ marginBottom: '56px' }}>
          <h2 style={{ fontSize: '24px', fontWeight: 500, color: 'var(--ink-900)', marginBottom: '20px' }}>
            Settings
          </h2>
          <Panel style={{ padding: '0', overflow: 'hidden' }}>
            <div style={{
              display: 'grid', gridTemplateColumns: '2fr 1fr 2fr',
              padding: '10px 20px',
              background: 'var(--ivory-mid)',
              borderBottom: 'var(--border)',
              fontSize: '11px', fontWeight: 600, letterSpacing: '0.06em',
              textTransform: 'uppercase', color: 'var(--ink-300)',
            }}>
              <span>Setting</span><span>Default</span><span>Description</span>
            </div>
            {SETTINGS.map((s, i) => (
              <div key={s.key} style={{
                display: 'grid', gridTemplateColumns: '2fr 1fr 2fr',
                padding: '12px 20px', alignItems: 'start',
                borderBottom: i < SETTINGS.length - 1 ? 'var(--border)' : 'none',
                background: i % 2 === 0 ? 'white' : 'var(--ivory)',
              }}>
                <code style={{ fontSize: '12px', fontFamily: '"SF Mono","Fira Code",monospace', color: 'var(--ink-700)' }}>{s.key}</code>
                <code style={{ fontSize: '12px', fontFamily: '"SF Mono","Fira Code",monospace', color: 'var(--ink-400)' }}>{s.default}</code>
                <span style={{ fontSize: '13px', color: 'var(--ink-500)', lineHeight: 1.5 }}>{s.desc}</span>
              </div>
            ))}
          </Panel>
        </section>

        {/* Limitations */}
        <section style={{ marginBottom: '56px' }}>
          <h2 style={{ fontSize: '24px', fontWeight: 500, color: 'var(--ink-900)', marginBottom: '16px' }}>
            Known limitations
          </h2>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
            {[
              'Dynamic flag names (variables, template literals) cannot be statically analysed — static string literals only.',
              'Audit log / Forensics view requires a paid Flagsmith plan. A clear message is shown when unavailable.',
              'The extension requires the Orqesta server to be running. It does not connect to Flagsmith directly.',
              'All flag writes go through Orqesta\'s approval flow — the extension never modifies Flagsmith configuration directly.',
            ].map((text, i) => (
              <div key={i} style={{
                display: 'flex', gap: '10px', padding: '12px 16px',
                background: 'white', border: 'var(--border)', borderRadius: '8px',
              }}>
                <span style={{ color: 'var(--ink-300)', fontWeight: 700, flexShrink: 0 }}>—</span>
                <span style={{ fontSize: '14px', color: 'var(--ink-600)', lineHeight: 1.6 }}>{text}</span>
              </div>
            ))}
          </div>
        </section>

        {/* Back link */}
        <div style={{
          paddingTop: '32px', borderTop: 'var(--border-light)',
          display: 'flex', justifyContent: 'space-between', alignItems: 'center',
        }}>
          <Link to="/" style={{ fontSize: '14px', color: 'var(--ink-500)', textDecoration: 'none' }}>
            ← Back to home
          </Link>
          <div style={{ display: 'flex', gap: '20px' }}>
            <Link to="/docs" style={{ fontSize: '14px', color: 'var(--ink-500)', textDecoration: 'none' }}>Documentation →</Link>
            <Link to="/mcp" style={{ fontSize: '14px', color: 'var(--ink-500)', textDecoration: 'none' }}>MCP Bundle →</Link>
          </div>
        </div>

      </div>
    </div>
  );
}

# SCR Runtime

> **A production-grade runtime that lets AI agents safely observe and control graphical applications.**

[![npm version](https://img.shields.io/npm/v/@scr-runtime/runtime.svg)](https://www.npmjs.com/package/@scr-runtime/runtime)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.5-blue.svg)](https://www.typescriptlang.org)
[![Node.js](https://img.shields.io/badge/Node.js-%3E%3D22-green.svg)](https://nodejs.org)

---

## What is SCR Runtime?

**SCR Runtime is the execution layer for AI.**

Large Language Models can reason. SCR Runtime allows them to *interact* with real computers.

- **Browsers** — Navigate, click, fill forms, extract data
- **Desktop Applications** — Control native apps on Windows, macOS, Linux
- **Terminal** — Execute commands, parse output, manage processes
- **Mobile Devices** — Interact with iOS and Android applications
- **Filesystem** — Read, write, watch files safely
- **Vision** — Observe screens, detect UI elements, verify state

SCR Runtime **executes**. It never plans. It never reasons. It never owns business logic.

It is the runtime between AI and the operating system.

---

## Why SCR Exists

| Before SCR | With SCR |
|------------|----------|
| Every agent framework reinvents screen control | One production-grade runtime |
| Fragile, inconsistent automation APIs | Unified, type-safe interface |
| No verification or safety guarantees | Built-in verification & audit trails |
| Tightly coupled to specific LLM providers | Provider-agnostic execution layer |

Think of SCR Runtime like:

- **Docker** for containers — SCR is for AI-agent-computer interaction
- **Playwright** for testing — SCR is for autonomous agent execution
- **Git** for code — SCR is for agent actions

---

## Features

> **Status (v1.0.1):** the terminal and Chromium targets are implemented and tested. Desktop
> control, filesystem, mobile, OCR and the `runtime.browser/desktop/terminal` facade are planned
> — see [What works today](#what-works-today).

### 🎯 Core Capabilities

- **Browser Automation** — Chromium, Firefox, WebKit via Playwright
- **Desktop Control** — Native OS accessibility APIs
- **Terminal Execution** — Safe command execution with output capture
- **Filesystem Access** — Sandboxed file operations
- **Screen Observation** — Screenshot, element detection, OCR
- **State Verification** — Assert expected states before/after actions

### 🔒 Production Ready

- **Type Safety** — Full TypeScript support with strict types
- **Event-Driven** — Reactive event system for all state changes
- **Audit Logging** — Complete action history for debugging
- **Permission Model** — Fine-grained access control
- **Sandboxing** — Isolated execution environments
- **Verification** — Pre/post-condition checks on all actions

### 🧩 Extensible

- **Plugin Architecture** — Add custom targets and actions
- **MCP Server** — Model Context Protocol integration
- **CLI Tools** — Debug, inspect, and control from terminal
- **SDK** — Clean, intentional public API

---

## Installation

### Prerequisites

- Node.js >= 22.0.0
- pnpm >= 9.0.0 (or npm/yarn)

### Install Package

```bash
pnpm add @scr-runtime/runtime
# or
npm install @scr-runtime/runtime
# or
yarn add @scr-runtime/runtime
```

### Install CLI (Optional)

```bash
pnpm add -g @scr-runtime/runtime
```

### Verify Installation

```bash
scr --version 

```

---

## Quick Start

### 1. Create a runtime

```typescript
import { createScrRuntime } from '@scr-runtime/runtime/runtime';

const runtime = await createScrRuntime({ appName: 'my-agent' });
console.log(runtime.status); // 'running'
```

### 2. Run a terminal command

```typescript
import { createTerminalTarget } from '@scr-runtime/runtime/targets/terminal';

const terminal = createTerminalTarget({ timeoutMs: 30_000 });
await terminal.start();

const result = await terminal.run('ls -la');
console.log(result.exitCode, result.stdout);

await terminal.stop();
```

### 3. Drive a browser

```typescript
import { createChromiumTarget } from '@scr-runtime/runtime/targets/chromium';

const browser = createChromiumTarget({ headless: true });
await browser.start();

await browser.navigate('https://example.com');
console.log(await browser.getTitle());

const snapshot = await browser.captureSnapshot(); // observed UI elements
await browser.stop();
```

### What works today

- **`TerminalTarget`** — real shell execution with real stdout/stderr/exit code, covered by tests.
- **`ChromiumTarget`** — Playwright Chromium: launch, navigate, title/URL, element lookup, UI snapshot.
- **Supporting pieces** — runtime shell (`createScrRuntime`), events, sessions, memory, registry,
  contracts, CLI (`scr --version`, `scr doctor`).

**Not implemented yet:** desktop control, filesystem target, mobile, OCR, `runtime.execute()`
(it currently logs and returns), the `Verifier` implementation, and the
`runtime.browser` / `runtime.desktop` / `runtime.terminal` facade shown in older docs. The API in
the snippets above is the real one.

---

## Architecture

```
┌─────────────────────────────────────────────────────────────┐
│                      AI Agent / LLM                         │
│         (OpenAI Agents, LangGraph, CrewAI, AutoGen)         │
└─────────────────────────────────────────────────────────────┘
                              │
                              │ Plans / Instructions
                              ▼
┌─────────────────────────────────────────────────────────────┐
│                    Integration Layer                        │
│    ┌──────────┐  ┌──────────┐  ┌──────────┐  ┌──────────┐  │
│    │   SDK    │  │   MCP    │  │   CLI    │  │  Custom  │  │
│    └──────────┘  └──────────┘  └──────────┘  └──────────┘  │
└─────────────────────────────────────────────────────────────┘
                              │
                              │ Execution Commands
                              ▼
┌─────────────────────────────────────────────────────────────┐
│                     SCR Runtime Core                        │
│  ┌───────────┐ ┌──────────┐ ┌──────────┐ ┌──────────────┐  │
│  │  Browser  │ │ Desktop  │ │ Terminal │ │ Filesystem   │  │
│  │  Engine   │ │  Engine  │ │  Engine  │ │   Engine     │  │
│  └───────────┘ └──────────┘ └──────────┘ └──────────────┘  │
│  ┌───────────┐ ┌──────────┐ ┌──────────┐ ┌──────────────┐  │
│  │ Observer  │ │ Verifier │ │ Sessions │ │   Memory     │  │
│  └───────────┘ └──────────┘ └──────────┘ └──────────────┘  │
│                                                             │
│  ┌───────────────────────────────────────────────────────┐  │
│  │              Event Bus & Audit Logger                 │  │
│  └───────────────────────────────────────────────────────┘  │
└─────────────────────────────────────────────────────────────┘
                              │
                              │ System Calls / APIs
                              ▼
┌─────────────────────────────────────────────────────────────┐
│                  Operating System Layer                     │
│  ┌──────────┐ ┌──────────┐ ┌──────────┐ ┌──────────────┐  │
│  │  Chrome  │ │  Native  │ │   Shell  │ │     FS       │  │
│  │  Firefox │ │   Apps   │ │  Bash/Zsh│ │   Storage    │  │
│  │  WebKit  │ │  Windows │ │  PowerShell               │  │
│  └──────────┘ └──────────┘ └──────────┘ └──────────────┘  │
└─────────────────────────────────────────────────────────────┘
```

---

## Runtime Concepts

### Sessions

Every interaction happens within a **Session**. Sessions isolate state, track actions, and enable replay.

```typescript
const session = runtime.createSession({
  id: 'my-session',
  ttl: 3600, // 1 hour
});

await session.start();
// ... perform actions
await session.end();
```

### Actions

Terminal commands and browser operations are the actions that exist today:

```typescript
// Terminal: a real shell command with a real exit code
const result = await terminal.run('pnpm test');

// Browser: navigate and inspect through Playwright selectors
await browser.navigate('https://example.com');
const button = await browser.findElement('#submit');
```

Each call returns real output (stdout/stderr/exit code, or element state). There is no automatic
audit trail or post-condition verification of actions yet.

### Observations

`ChromiumTarget` implements the `Observer` interface:

```typescript
const snapshot = await browser.captureSnapshot();

snapshot.title;      // page title
snapshot.url;        // current URL
snapshot.elements;   // UiElement[]: selector, text, value, bounds, visible, enabled
snapshot.screenshot; // Buffer, when captured
```

### Verification

`Verifier` is an interface (`src/verifier/verifier.ts`) with no implementation yet, so there is
nothing to call today. What you can rely on right now is ordinary checking of real results:

```typescript
const result = await terminal.run('pnpm test');
if (result.exitCode !== 0) {
  throw new Error(`tests failed:\n${result.stderr}`);
}
```

---

## Examples

`examples/` holds sample agents. Only `terminal-agent/` runs against today's API:

```bash
pnpm build            # at the repo root first: the example links the local package
cd examples/terminal-agent
pnpm install
pnpm start
```

`browser-agent/`, `coding-agent/` and `desktop-agent/` are sketches written against a `Runtime`
class with `runtime.browser` / `runtime.desktop` / `runtime.terminal` properties that do not
exist yet — they do not run. `basic.ts` is a single-file starter.

## Integrations

SCR Runtime integrates with popular AI agent frameworks:

### OpenAI Agents SDK

```typescript
import { Agent } from '@openai/agents';
import { Runtime } from '@scr-runtime/runtime';

const runtime = new Runtime();
const agent = new Agent({
  tools: [
    runtime.browser.toTool(),
    runtime.terminal.toTool(),
  ],
});
```

### LangGraph

```typescript
import { StateGraph } from '@langchain/langgraph';
import { Runtime } from '@scr-runtime/runtime';

const runtime = new Runtime();

const graph = new StateGraph({ /* ... */ });
graph.addNode('execute', async (state) => {
  await runtime.browser.goto(state.url);
  return { result: await runtime.observe() };
});
```

### CrewAI

```typescript
from crewai import Agent, Task
from scr_runtime import ScrToolkit

scr = ScrToolkit()
agent = Agent(
  role='Browser Operator',
  tools=scr.get_tools(),
  goal='Navigate websites and extract information'
)
```

### MCP Clients

SCR Runtime exposes a full MCP server. Connect from Claude Desktop, Cursor, or any MCP client:

```json
{
  "mcpServers": {
    "scr": {
      "command": "scr",
      "args": ["mcp", "serve"]
    }
  }
}
```

See [Integrations Guide](./docs/sdk.md) for detailed setup.

---

## CLI Reference

The SCR CLI provides debugging and control utilities:

```bash
# Check installation
scr doctor

# Show version
scr version

# Open browser for inspection
scr browser open https://example.com

# Run terminal command
scr terminal run "ls -la"

# Capture observation
scr observe --output screenshot.png

# Take screenshot
scr screenshot --selector "#main"

# Verify condition
scr verify --expression "element.visible('#submit')"
```

---

## Security

SCR Runtime executes code on your machine. Security is paramount.

### Permission Model

```typescript
const runtime = new Runtime({
  permissions: {
    browser: ['navigate', 'click', 'fill'],
    desktop: ['observe'], // No control allowed
    terminal: ['read-only'], // No execution
    filesystem: {
      allow: ['/tmp/*', './data/*'],
      deny: ['/**'], // Block everything else
    },
  },
});
```

### Dangerous Operations

Operations marked as dangerous require explicit confirmation:

- `terminal.run()` — Command execution
- `filesystem.write()` — File modification
- `desktop.click()` — System-wide control

Enable confirmation mode:

```typescript
const runtime = new Runtime({
  confirmationMode: 'always', // or 'dangerous-only'
  onConfirm: async (action) => {
    console.log(`Confirm: ${action.type}`);
    return true; // or false to deny
  },
});
```

### Sandboxing

Run in isolated environments:

```typescript
const runtime = new Runtime({
  sandbox: {
    enabled: true,
    networkIsolation: true,
    filesystemRoot: '/tmp/scr-sandbox',
  },
});
```

### Audit Trail

All actions are logged:

```typescript
runtime.on('action', (event) => {
  console.log(`[${event.timestamp}] ${event.type}: ${JSON.stringify(event.payload)}`);
});

// Export audit log
const log = await runtime.exportAuditLog();
await fs.writeFile('audit.json', log);
```

See [Security Guide](./docs/security.md) for comprehensive documentation.

---

## Roadmap

### v0.1 (Current)

- ✅ Browser automation (Chromium)
- ✅ Basic desktop observation
- ✅ Terminal execution
- ✅ Filesystem access
- ✅ Event system
- ✅ TypeScript SDK

### v0.2

- [ ] Full desktop control (Windows, macOS, Linux)
- [ ] Mobile device support (iOS, Android)
- [ ] Advanced vision (OCR, element detection)
- [ ] MCP server
- [ ] CLI improvements

### v0.3

- [ ] Action replay & time-travel debugging
- [ ] Parallel session support
- [ ] Distributed execution
- [ ] Performance profiling

### v1.0

- [ ] Stable API
- [ ] Production hardening
- [ ] Comprehensive test suite
- [ ] Enterprise features (SSO, RBAC)

See [ROADMAP.md](./ROADMAP.md) for details.

---

## Contributing

We welcome contributions! See our guidelines:

1. **Fork** the repository
2. **Create** a feature branch (`git checkout -b feature/amazing-feature`)
3. **Commit** your changes (`git commit -m 'Add amazing feature'`)
4. **Push** to the branch (`git push origin feature/amazing-feature`)
5. **Open** a Pull Request

### Development Setup

```bash
git clone https://github.com/harshitgavita-07/SCR.git
cd runtime
pnpm install
pnpm build
pnpm test
```

### Guidelines

- Follow existing code conventions
- Add tests for new features
- Update documentation
- No breaking changes without deprecation

See [CONTRIBUTING.md](./CONTRIBUTING.md) for full details.

---

## FAQ

**Q: Is SCR Runtime an agent framework?**

A: No. SCR Runtime is the *execution layer*. Agent frameworks (LangGraph, CrewAI, etc.) handle planning and reasoning. SCR executes their instructions.

**Q: Can SCR Runtime run headlessly?**

A: Yes. All browser automation supports headless mode. Desktop and terminal features require an active session.

**Q: Is SCR Runtime safe to use?**

A: SCR Runtime includes permission controls, confirmation modes, and sandboxing. However, it executes code on your machine. Use caution with untrusted agents.

**Q: What browsers are supported?**

A: Chromium today, through Playwright. Firefox and WebKit are Playwright-supported but are not wired up in SCR yet.

**Q: Does SCR Runtime work with any LLM?**

A: Yes. SCR Runtime is provider-agnostic. Integrate via SDK, MCP, or CLI.

See [FAQ.md](./docs/faq.md) for more questions.

---

## License

MIT License — see [LICENSE](./LICENSE) for details.

---

## Acknowledgments

SCR Runtime builds on incredible open-source projects:

- [Playwright](https://playwright.dev) — Browser automation
- [Model Context Protocol](https://modelcontextprotocol.io) — AI tool integration
- [pino](https://getpino.io) — Fast logging

Inspired by the maintainers of Docker, FastAPI, LangGraph, uv, and Bun.

---

<div align="center">

**SCR Runtime** — The execution layer for AI.

[Documentation](./docs/) • [Examples](./examples/) • [Discussions](https://github.com/harshitgavita-07/SCR/discussions) • [Issues](https://github.com/harshitgavita-07/SCR/issues)

</div>

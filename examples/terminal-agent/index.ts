/**
 * Terminal Agent Example
 *
 * Demonstrates real command execution through SCR Runtime's TerminalTarget.
 *
 * Run: pnpm install && pnpm start
 */

import { createTerminalTarget } from '@scr-runtime/runtime/targets/terminal';

async function main(): Promise<void> {
  console.log('Starting terminal agent example\n');

  const terminal = createTerminalTarget({ timeoutMs: 10_000 });
  await terminal.start();

  try {
    const result = await terminal.run('echo "hello from SCR Runtime"');
    console.log(`command: ${result.command}`);
    console.log(`exit code: ${result.exitCode}`);
    console.log(`stdout: ${result.stdout.trim()}`);
    console.log(`took: ${result.durationMs}ms`);

    const failed = await terminal.run('node -e "process.exit(3)"');
    console.log(`\nsecond command exit code: ${failed.exitCode} (nonzero is reported, not hidden)`);
  } finally {
    await terminal.stop();
  }
}

void main();

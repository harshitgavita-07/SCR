import { readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

import { describe, expect, it } from 'vitest';

import { VERSION } from '../src/version.js';

describe('VERSION', () => {
  it('matches package.json so the CLI cannot report a stale version', () => {
    const root = join(dirname(fileURLToPath(import.meta.url)), '..');
    const pkg = JSON.parse(readFileSync(join(root, 'package.json'), 'utf-8')) as { version: string };
    expect(VERSION).toBe(pkg.version);
  });
});

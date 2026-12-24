/// <reference types="node" />
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { test } from 'node:test';
import { fileURLToPath } from 'node:url';

test('the generated iPhone settings ask for no permission the app does not use', () => {
  const app = fileURLToPath(new URL('../..', import.meta.url));
  const cli = fileURLToPath(new URL('../../node_modules/expo/bin/cli', import.meta.url));
  const generated = JSON.parse(execFileSync(process.execPath, [cli, 'config', '--type', 'introspect', '--json'], { cwd: app, encoding: 'utf8', env: { ...process.env, EXPO_NO_TELEMETRY: '1' } }));
  const infoPlist: Record<string, unknown> = generated.ios.infoPlist;
  assert.equal(infoPlist.CFBundleDisplayName, 'Design Vault');
  assert.deepEqual(Object.keys(infoPlist).filter((key) => key.endsWith('UsageDescription')), []);
});

import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import ts from 'typescript';

const source = readFileSync(new URL('../src/lib/validation.ts', import.meta.url), 'utf8');
const compiled = ts.transpileModule(source, { compilerOptions: { module: ts.ModuleKind.CommonJS } }).outputText;
const exports = {};
const { createRequire } = await import('node:module');
new Function('require', 'exports', compiled)(createRequire(import.meta.url), exports);

test('Zod 4 accepts the contact defaults and timestamp coercion', () => {
  const value = { email: 'test@example.org', formStarted: Date.now(), currentTools: [], workflowAreas: [] };
  assert.ok(exports.contactApiSchema.safeParse(value).success);
  assert.equal(exports.contactApiSchema.parse({ ...value, formStarted: String(value.formStarted) }).formStarted, value.formStarted);
});

test('invalid contact fields still produce structured validation issues', () => {
  for (const value of [{ email: 'invalid', formStarted: 1 }, { email: 'test@example.org', formStarted: 'invalid' }, { email: 'test@example.org', formStarted: 1, assistantWish: 'x'.repeat(1201) }]) {
    const result = exports.contactApiSchema.safeParse(value);
    assert.equal(result.success, false);
    assert.ok(result.error.issues.length);
  }
});

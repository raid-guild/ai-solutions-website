import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import vm from 'node:vm';

const source = readFileSync(new URL('../src/lib/site-identity.ts', import.meta.url), 'utf8');
const identity = vm.runInNewContext(source.replace('export const siteIdentity =', 'globalThis.siteIdentity ='));
const organization = identity['@graph'].find((entry) => entry['@type'] === 'Organization');

test('Organization uses the exact owner-approved entity description', () => {
  assert.equal(organization.description, 'RaidGuild is a fully remote builder collective working in web3 and applied AI, run as a DAO since 2019. Small senior teams build smart contracts, dApps, DAOs, and AI products for protocols, DAOs, and startups.');
});

test('AI property references the shared main-site Organization identity', () => {
  assert.equal(organization['@id'], 'https://www.raidguild.org/#organization');
  assert.equal(organization.url, 'https://www.raidguild.org/');
  assert.ok(organization.sameAs.includes('https://ai.raidguild.org/'));
  assert.equal(identity['@graph'].find((entry) => entry['@type'] === 'WebSite').publisher['@id'], organization['@id']);
});

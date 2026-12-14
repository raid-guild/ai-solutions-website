import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const read = (path) => readFileSync(new URL(`../${path}`, import.meta.url), 'utf8');

test('home includes both engagement paths and clearly labels illustrative examples', () => {
  const sections = read('src/components/WorkflowLandingSections.tsx');
  for (const text of ['AI Bootstrap', 'Custom AI Engineering', 'not client case studies', 'Is ongoing maintenance included?', 'Use a non-sensitive example']) {
    assert.ok(sections.includes(text), text);
  }
  assert.ok(read('src/views/HomePage.tsx').includes('<WorkflowLandingSections />'));
});

test('inquiry CTAs do not invent a scheduling destination', () => {
  const hero = read('src/components/HeroSection.tsx');
  assert.match(hero, /href="\/contact">Request a free 20-minute call/);
  assert.ok(read('src/views/ContactPage.tsx').includes('follow up to arrange'));
  assert.ok(read('src/views/ContactPage.tsx').includes('<ContactForm />'));
});

test('homepage metadata reflects both offers', () => {
  const page = read('src/app/page.tsx');
  assert.ok(page.includes('AI Workflows & Custom Engineering'));
  assert.ok(page.includes('openGraph:'));
  assert.ok(page.includes('twitter:'));
  assert.ok(page.includes('canonical: "https://ai.raidguild.org/"'));
  assert.ok(page.includes('url: "https://ai.raidguild.org/"'));
});

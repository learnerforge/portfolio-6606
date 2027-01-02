import test from 'node:test';
import assert from 'node:assert/strict';
import { PROFILE } from '../../src/data/profile.ts';
import {
  ALL_PROJECTS,
  FEATURED_PROJECTS,
  LAB_BUILDS,
  COLLABORATIVE_FORKS,
} from '../../src/data/projects.ts';
import { CAPABILITY_GROUPS } from '../../src/data/capabilities.ts';

test('profile has verified identity and excludes institutional email', () => {
  assert.equal(PROFILE.name, 'Ganesh Bakkera');
  assert.equal(PROFILE.handle, 'learnerforge');
  const serialized = JSON.stringify(PROFILE);
  assert.ok(!serialized.includes('mgit.ac.in'), 'Institutional email must not be published');
  assert.ok(!serialized.includes('bakkeraganesh@gmail.com'), 'Unconfirmed email held back per PD-04');
  for (const link of PROFILE.links) {
    assert.ok(link.href.startsWith('https://'), `Invalid link: ${link.href}`);
  }
});

test('all projects have unique IDs, valid HTTPS URLs, and explicit fork attribution', () => {
  const ids = new Set();
  for (const p of ALL_PROJECTS) {
    assert.ok(!ids.has(p.id), `Duplicate project id: ${p.id}`);
    ids.add(p.id);
    assert.ok(p.repoUrl.startsWith('https://github.com/learnerforge/'), p.repoUrl);
    if (p.liveUrl) assert.ok(p.liveUrl.startsWith('https://'), p.liveUrl);
    if (p.ownership === 'collaborative-fork') {
      assert.ok(p.upstreamRepo && p.upstreamRepo.includes('/'), `Missing upstreamRepo on ${p.id}`);
      assert.ok(p.contributorNote && p.contributorNote.length > 0, `Missing contributorNote on ${p.id}`);
    }
  }
  assert.equal(FEATURED_PROJECTS.length, 5);
  assert.equal(LAB_BUILDS.length, 4);
  assert.equal(COLLABORATIVE_FORKS.length, 4);
});

test('capability groups link to valid evidence repositories', () => {
  assert.equal(CAPABILITY_GROUPS.length, 4);
  for (const g of CAPABILITY_GROUPS) {
    assert.ok(g.items.length >= 4);
    assert.ok(g.evidenceRepos.length >= 1);
    for (const r of g.evidenceRepos) {
      assert.ok(r.url.startsWith('https://github.com/learnerforge/'), r.url);
    }
  }
});

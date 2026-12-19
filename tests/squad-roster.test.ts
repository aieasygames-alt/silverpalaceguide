import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { emptySquadRoster, findSquadDuplicate, validateSquadRoster, SQUAD_TEMPLATES } from '../src/lib/squad-roster.ts';

const profiles = JSON.parse(readFileSync(new URL('../src/data/character-profiles.json', import.meta.url), 'utf8')) as { id: string }[];
const allowedIds = new Set(profiles.map((profile) => profile.id));

test('all squad starter templates use valid unique character IDs', () => {
  assert.equal(SQUAD_TEMPLATES.length, 3);
  for (const template of SQUAD_TEMPLATES) {
    const roster = validateSquadRoster({
      type: 'spg-squad-roster',
      schemaVersion: 1,
      teamA: [...template.teamA],
      teamB: [...template.teamB],
    }, allowedIds);
    assert.equal(roster.teamA.length, 4);
    assert.equal(roster.teamB.length, 4);
    assert.equal(new Set([...roster.teamA, ...roster.teamB]).size, 8);
  }
});

test('squad roster preserves null slots and round-trips JSON backups', () => {
  const empty = emptySquadRoster();
  assert.deepEqual(validateSquadRoster(JSON.parse(JSON.stringify(empty)), allowedIds), empty);
  const partial = {
    type: 'spg-squad-roster',
    schemaVersion: 1,
    teamA: ['detective', 'cynthia-ii', null, null],
    teamB: ['rex', null, null, 'gratia'],
  };
  assert.deepEqual(validateSquadRoster(JSON.parse(JSON.stringify(partial)), allowedIds), partial);
});

test('squad roster rejects duplicates within one team and across both teams', () => {
  assert.equal(findSquadDuplicate(['rex', 'tinsley', null, null], ['gratia', 'rex', null, null]), 'rex');
  assert.equal(findSquadDuplicate(['rex', 'tinsley', null, null], ['gratia', 'cinderella', null, null]), null);
  assert.throws(() => validateSquadRoster({
    type: 'spg-squad-roster',
    schemaVersion: 1,
    teamA: ['cinderella', 'cinderella', null, null],
    teamB: [null, null, null, null],
  }, allowedIds), /duplicate/);
  assert.throws(() => validateSquadRoster({
    type: 'spg-squad-roster',
    schemaVersion: 1,
    teamA: ['gratia', null, null, null],
    teamB: ['rex', 'tinsley', 'grimm', 'gratia'],
  }, allowedIds), /duplicate/);
});

test('squad roster rejects unknown character IDs, wrong lengths and invalid schema metadata', () => {
  assert.throws(() => validateSquadRoster({
    type: 'spg-squad-roster',
    schemaVersion: 1,
    teamA: ['unknown-hero', null, null, null],
    teamB: [null, null, null, null],
  }, allowedIds), /character/);
  assert.throws(() => validateSquadRoster({
    type: 'spg-squad-roster',
    schemaVersion: 1,
    teamA: ['rex', 'tinsley', 'grimm'],
    teamB: [null, null, null, null],
  }, allowedIds), /format/);
  assert.throws(() => validateSquadRoster({
    type: 'spg-material-plan',
    schemaVersion: 1,
    teamA: [null, null, null, null],
    teamB: [null, null, null, null],
  }, allowedIds), /format/);
  assert.throws(() => validateSquadRoster({
    type: 'spg-squad-roster',
    schemaVersion: 2,
    teamA: [null, null, null, null],
    teamB: [null, null, null, null],
  }, allowedIds), /format/);
});

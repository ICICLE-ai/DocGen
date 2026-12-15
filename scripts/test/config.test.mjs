// The hub's own repo is detected from the clone's origin remote, so local runs skip it
// like CI does, and doctor can tell the DocGen repo itself from a hub made from it.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { parseGitRemote } from '../lib/config.mjs';

test('origin remote is parsed in https, ssh and scp forms', () => {
  const want = { owner: 'acme', name: 'docs-hub' };
  assert.deepEqual(parseGitRemote('https://github.com/acme/docs-hub.git\n'), want);
  assert.deepEqual(parseGitRemote('https://github.com/acme/docs-hub'), want);
  assert.deepEqual(parseGitRemote('git@github.com:acme/docs-hub.git'), want);
  assert.deepEqual(parseGitRemote('ssh://git@github.com/acme/docs-hub'), want);
  assert.deepEqual(parseGitRemote('https://github.com/acme/acme.github.io.git'), { owner: 'acme', name: 'acme.github.io' });
});

test('non-GitHub or missing remotes give null', () => {
  assert.equal(parseGitRemote(''), null);
  assert.equal(parseGitRemote(undefined), null);
  assert.equal(parseGitRemote('https://gitlab.com/acme/docs-hub.git'), null);
});

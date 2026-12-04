// OWNER: Vinoth | PLAN: docs/PLAN.md — USP 3 (Safe Rollout), hours 5–12
// STUB: not wired into the app. Replaces the stop-then-start flow in scripts/deploy.sh.

function notImplemented(name) {
  throw new Error(`safeRollout.${name}: not implemented`);
}

/** Start the new version on a spare port next to the live one. Returns { containerName, port }. */
function startCandidate(repoName, imageTag) {
  return notImplemented('startCandidate');
}

/** Switch the nginx upstream to the candidate after health checks pass; keep the old container warm. */
function promoteCandidate(repoName, candidate) {
  return notImplemented('promoteCandidate');
}

/** Instant rollback: switch nginx back to the warm previous container (no rebuild). */
function switchBack(repoName) {
  return notImplemented('switchBack');
}

/** Versions available to roll back to. Returns [{ deployment_id, image, commit_hash, deployed_at, warm }]. */
function listVersions(repoName) {
  return notImplemented('listVersions');
}

/** Signed, expiring token embedded in alert links so one click rolls back. */
function createRollbackToken(repoName, deploymentId) {
  return notImplemented('createRollbackToken');
}

function verifyRollbackToken(token) {
  return notImplemented('verifyRollbackToken');
}

module.exports = {
  startCandidate,
  promoteCandidate,
  switchBack,
  listVersions,
  createRollbackToken,
  verifyRollbackToken,
};

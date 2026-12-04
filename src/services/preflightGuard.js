// OWNER: Vinoth | PLAN: docs/PLAN.md — USP 2 (Pre-flight Guard), hours 1–5
// STUB: not wired into the app. Call it from scripts/pipeline.sh (via the API) before the build step.

function notImplemented(name) {
  throw new Error(`preflightGuard.${name}: not implemented`);
}

/**
 * Scan source for leaked secrets (API keys, tokens, private keys).
 * Returns [{ rule, file, line, message }]. Never include the secret value itself.
 */
function scanSecrets(sourceDir) {
  return notImplemented('scanSecrets');
}

/**
 * Lint the Dockerfile: root user, `curl | sh`, remote ADD, privileged/host flags.
 * Returns [{ rule, file, line, message }].
 */
function scanDockerfile(sourceDir) {
  return notImplemented('scanDockerfile');
}

/**
 * Run all checks. Returns { passed, blocking: [], warnings: [] }.
 * Secrets are blocking; Dockerfile findings are warnings unless configured otherwise.
 */
function runPreflight(sourceDir) {
  return notImplemented('runPreflight');
}

module.exports = { scanSecrets, scanDockerfile, runPreflight };

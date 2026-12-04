// OWNER: Vinoth | PLAN: docs/PLAN.md — USP 2 (Pre-flight Guard), hours 1–5
// STUB: not wired into the app. Used by the log stream, runtime logs and autopsies.

function notImplemented(name) {
  throw new Error(`logRedaction.${name}: not implemented`);
}

/** Mask known secret values (from the app's encrypted env vars) and secret-looking patterns in one line. */
function redactLine(line, secretValues = []) {
  return notImplemented('redactLine');
}

/** Redact an array of lines. */
function redactLines(lines, secretValues = []) {
  return notImplemented('redactLines');
}

module.exports = { redactLine, redactLines };

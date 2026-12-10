import { spawnSync } from 'node:child_process';
import path from 'node:path';
import process from 'node:process';

const root = process.cwd();
const timeoutMs = Number(process.env.CI_TEST_TIMEOUT_MS ?? 120_000);

const standardTasks = [
  ['ai_tutor', 'scripts/test-ai-tutor.mjs'],
  ['learning_flow', 'scripts/test-learning-flow.mjs'],
  ['table_titles', 'scripts/test-table-titles.mjs'],
  ['reading_lifecycle', 'scripts/test-reading-lifecycle.mjs'],
  ['mnu307_tm01_canonical', 'scripts/test-mnu307-tm01-canonical.mjs'],
  ['mnu307_tm02_canonical', 'scripts/test-mnu307-tm02-canonical.mjs'],
  ['mnu307_tm03_canonical', 'scripts/test-mnu307-tm03-canonical.mjs'],
  ['mnu307_tm04_canonical', 'scripts/test-mnu307-tm04-canonical.mjs'],
  ['mnu307_tm05_canonical', 'scripts/test-mnu307-tm05-canonical.mjs'],
  ['mnu307_tm06_canonical', 'scripts/test-mnu307-tm06-canonical.mjs'],
  ['mnu307_tm07_canonical', 'scripts/test-mnu307-tm07-canonical.mjs'],
  ['mnu307_tm09_canonical', 'scripts/test-mnu307-tm09-canonical.mjs'],
  ['mnu307_cases_canonical', 'scripts/test-mnu307-cases-canonical.mjs'],
  ['mnu307_pr4_text_paths', 'scripts/test-mnu307-pr4-text-paths.mjs'],
  ['mnu307_render_rules', 'scripts/test-mnu307-render-rules.mjs'],
  ['akk203_renderer', 'scripts/test-akk203-renderer.mjs'],
  ['akk203_tm01_canonical', 'scripts/test-akk203-tm01-canonical.mjs'],
  ['akk203_tm02_canonical', 'scripts/test-akk203-tm02-canonical.mjs'],
  ['akk203_tm03_canonical', 'scripts/test-akk203-tm03-canonical.mjs'],
  ['akk203_tm04_canonical', 'scripts/test-akk203-tm04-canonical.mjs'],
  ['akk203_tm05_canonical', 'scripts/test-akk203-tm05-canonical.mjs'],
  ['akk203_tm06_canonical', 'scripts/test-akk203-tm06-canonical.mjs'],
  ['akk203_tm07_canonical', 'scripts/test-akk203-tm07-canonical.mjs'],
  ['akk203_render_rules', 'scripts/test-akk203-render-rules.mjs'],
  ['akk203_pra_uas_elaboration', 'scripts/test-akk203-pra-uas-elaboration.mjs'],
  ['data_validation', 'scripts/validate-data.mjs'],
  ['sia_canonical_readings', 'scripts/test-sia-canonical.mjs'],
  ['sia_pra_uas_rps', 'scripts/test-sia-pra-uas.mjs'],
  ['sia_rmk_traceability', 'scripts/test-sia-rmk-traceability.mjs'],
  ['aks301_alignment', 'scripts/test-aks301-alignment.mjs'],
  ['akk202_canonical_readings', 'scripts/test-akk202-canonical.mjs'],
  ['akk202_alignment', 'scripts/test-akk202-alignment.mjs'],
  ['akk202_post_uts', 'scripts/test-akk202-post-uts.mjs'],
  ['sem3_generator_guard', 'scripts/test-sem3-generators.mjs'],
  ['sem3_generator_drift', 'scripts/test-sem3-generator-drift.mjs'],
  ['pjk301_rename', 'scripts/test-pjk301-rename.mjs'],
  ['pjk301_canonical_readings', 'scripts/test-pjk301-canonical.mjs'],
  ['pjk301_alignment', 'scripts/test-pjk301-alignment.mjs'],
  ['pjk301_uas', 'scripts/test-pjk301-uas.mjs'],
  ['pjk301_practice_render', 'scripts/test-pjk301-practice-render.mjs'],
  ['aka201_layered', 'scripts/test-aka201-layered.mjs'],
  ['aka201_practice', 'scripts/test-aka201-practice.mjs'],
  ['aka201_reading_nav', 'scripts/test-aka201-reading-nav.mjs'],
  ['reading_frame', 'scripts/test-reading-frame.mjs'],
  ['reading_outline', 'scripts/test-reading-outline.mjs'],
  ['heading_inline', 'scripts/test-heading-inline.mjs'],
  ['page_offsets', 'scripts/test-page-offsets.mjs'],
  ['sii306_rename', 'scripts/test-sii306-rename.mjs'],
  ['mnu108_rename', 'scripts/test-mnu108-rename.mjs'],
  ['semester3_codes', 'scripts/test-semester3-codes.mjs'],
  ['accounting_handbook', 'scripts/test-accounting-handbook.mjs'],
  ['mnk102_canonical', 'scripts/test-mnk102-canonical.mjs'],
  ['finance_graph_semantics', 'scripts/test-finance-graph-semantics.mjs'],
  ['source_audit_revisions', 'scripts/test-source-audit-revisions.mjs'],
  ['foundation_source_audit', 'scripts/test-foundation-source-audit.mjs'],
  ['audit_pre_uts_preservation', 'scripts/test-audit-pre-uts-preservation.mjs'],
  ['flashcard_source_alignment', 'scripts/test-flashcard-source-alignment.mjs'],
  ['mas122_practice', 'scripts/test-mas122-practice.mjs'],
  ['manstrat_source_audit', 'scripts/test-manstrat-source-audit.mjs'],
  ['mnk102_uas', 'scripts/test-mnk102-uas.mjs'],
  ['mnk102_practice_render', 'scripts/test-mnk102-practice-render.mjs'],
  ['mnu307_rename', 'scripts/test-mnu307-rename.mjs'],
  ['mnu108_tm01_canonical', 'scripts/test-mnu108-tm01-canonical.mjs'],
  ['mnu108_render_rules', 'scripts/test-mnu108-render-rules.mjs'],
  ['mnu108_tm02_canonical', 'scripts/test-mnu108-tm02-canonical.mjs'],
  ['mnu108_tm03_canonical', 'scripts/test-mnu108-tm03-canonical.mjs'],
  ['mnu108_tm04_canonical', 'scripts/test-mnu108-tm04-canonical.mjs'],
  ['mnu108_tm05_canonical', 'scripts/test-mnu108-tm05-canonical.mjs'],
  ['mnu108_tm06_canonical', 'scripts/test-mnu108-tm06-canonical.mjs'],
  ['mnu108_tm07_canonical', 'scripts/test-mnu108-tm07-canonical.mjs'],
  ['mnu108_practice', 'scripts/test-mnu108-practice.mjs'],
  ['mnu108_pra_uas_source', 'scripts/test-mnu108-pra-uas.mjs'],
  ['mnu108_pra_uas_render', 'scripts/test-mnu108-pra-uas-render.mjs'],
  ['akk203_pra_uas_source', 'scripts/test-akk203-pra-uas.mjs'],
  ['akk203_pra_uas_render', 'scripts/test-akk203-pra-uas-render.mjs'],
  ['essay_bank_breaks', 'scripts/test-essay-bank-breaks.mjs'],
  ['render_s1_guard', 'scripts/test-render-s1.mjs'],
  ['flashcard_behavior', 'scripts/test-flashcard-behavior.mjs'],
  ['pte_bank_validation', 'scripts/validate-pte-bank.mjs'],
  ['pte_bank_alignment', 'scripts/validate-pte-bank-alignment.mjs'],
  ['pte_bank_registry', 'scripts/validate-pte-bank-registry.mjs'],
  ['pte_bank_behavior', 'scripts/test-pte-bank-behavior.mjs'],
  ['pte_simulator_validation', 'scripts/validate-pte-simulator.mjs'],
  ['pte_simulator_integrity', 'scripts/test-pte-simulator-integrity.mjs'],
  // Historical UX pilot and editorial home tests remain runnable directly,
  // but their CSS/classes are no longer mounted by the current application.
  ['current_ui_foundation', 'scripts/test-current-ui-foundation.mjs'],
  ['uts_ui_dom', 'scripts/test-uts-ui-dom.mjs'],
];

const extendedTasks = [
  ['table_titles', 'scripts/test-table-titles.mjs'],
  ['reading_lifecycle', 'scripts/test-reading-lifecycle.mjs'],
  ['data_validation', 'scripts/validate-data.mjs'],
  ['sia_canonical_readings', 'scripts/test-sia-canonical.mjs'],
  ['sia_pra_uas_rps', 'scripts/test-sia-pra-uas.mjs'],
  ['sia_rmk_traceability', 'scripts/test-sia-rmk-traceability.mjs'],
  ['aks301_alignment', 'scripts/test-aks301-alignment.mjs'],
  ['akk202_canonical_readings', 'scripts/test-akk202-canonical.mjs'],
  ['akk202_alignment', 'scripts/test-akk202-alignment.mjs'],
  ['akk202_post_uts', 'scripts/test-akk202-post-uts.mjs'],
  ['sem3_generator_guard', 'scripts/test-sem3-generators.mjs'],
  ['sem3_generator_drift', 'scripts/test-sem3-generator-drift.mjs'],
  ['pjk301_rename', 'scripts/test-pjk301-rename.mjs'],
  ['pjk301_canonical_readings', 'scripts/test-pjk301-canonical.mjs'],
  ['pjk301_alignment', 'scripts/test-pjk301-alignment.mjs'],
  ['pjk301_uas', 'scripts/test-pjk301-uas.mjs'],
  ['pjk301_practice_render', 'scripts/test-pjk301-practice-render.mjs'],
  ['aka201_layered', 'scripts/test-aka201-layered.mjs'],
  ['aka201_practice', 'scripts/test-aka201-practice.mjs'],
  ['aka201_reading_nav', 'scripts/test-aka201-reading-nav.mjs'],
  ['reading_frame', 'scripts/test-reading-frame.mjs'],
  ['reading_outline', 'scripts/test-reading-outline.mjs'],
  ['heading_inline', 'scripts/test-heading-inline.mjs'],
  ['page_offsets', 'scripts/test-page-offsets.mjs'],
  ['sii306_rename', 'scripts/test-sii306-rename.mjs'],
  ['mnu108_rename', 'scripts/test-mnu108-rename.mjs'],
  ['semester3_codes', 'scripts/test-semester3-codes.mjs'],
  ['accounting_handbook', 'scripts/test-accounting-handbook.mjs'],
  ['mnk102_canonical', 'scripts/test-mnk102-canonical.mjs'],
  ['mnk102_uas', 'scripts/test-mnk102-uas.mjs'],
  ['mnk102_practice_render', 'scripts/test-mnk102-practice-render.mjs'],
  ['mnu307_rename', 'scripts/test-mnu307-rename.mjs'],
  ['mnu108_tm01_canonical', 'scripts/test-mnu108-tm01-canonical.mjs'],
  ['mnu108_render_rules', 'scripts/test-mnu108-render-rules.mjs'],
  ['mnu108_tm02_canonical', 'scripts/test-mnu108-tm02-canonical.mjs'],
  ['mnu108_tm03_canonical', 'scripts/test-mnu108-tm03-canonical.mjs'],
  ['mnu108_tm04_canonical', 'scripts/test-mnu108-tm04-canonical.mjs'],
  ['mnu108_tm05_canonical', 'scripts/test-mnu108-tm05-canonical.mjs'],
  ['mnu108_tm06_canonical', 'scripts/test-mnu108-tm06-canonical.mjs'],
  ['mnu108_tm07_canonical', 'scripts/test-mnu108-tm07-canonical.mjs'],
  ['mnu108_practice', 'scripts/test-mnu108-practice.mjs'],
  ['essay_bank_breaks', 'scripts/test-essay-bank-breaks.mjs'],
  ['render_s1_guard', 'scripts/test-render-s1.mjs'],
  ['flashcard_behavior', 'scripts/test-flashcard-behavior.mjs'],
  ['e2e_policy_detection', 'scripts/test-e2e-policy-detection.mjs'],
  ['pte_bank_validation', 'scripts/validate-pte-bank.mjs'],
  ['pte_bank_alignment', 'scripts/validate-pte-bank-alignment.mjs'],
  ['pte_bank_registry', 'scripts/validate-pte-bank-registry.mjs'],
  ['pte_bank_competencies', 'scripts/validate-pte-bank-competencies.mjs'],
  ['pte_bank_graphs', 'scripts/validate-pte-bank-graphs.mjs'],
  ['pte_bank_behavior', 'scripts/test-pte-bank-behavior.mjs'],
  ['pte_bank_graph_renderer_dom', 'scripts/test-pte-bank-graph-renderer-dom.mjs'],
  ['pte_bank_interactions', 'scripts/test-pte-bank-interactions.mjs'],
  ['pte_bank_dom_focus', 'scripts/test-pte-bank-dom-focus.mjs'],
  ['pte_simulator_validation', 'scripts/validate-pte-simulator.mjs'],
  ['pte_simulator_integrity', 'scripts/test-pte-simulator-integrity.mjs'],
  ['pte_simulator_dom', 'scripts/test-pte-simulator-dom.mjs'],
  ['current_ui_foundation', 'scripts/test-current-ui-foundation.mjs'],
  ['uts_ui_dom', 'scripts/test-uts-ui-dom.mjs'],
  ['ux10c1_state_persistence', 'scripts/test-ux10c1-state-persistence.mjs'],
  ['ux10d1_focus', 'scripts/test-ux10d1-focus.mjs'],
  ['ux10d2_focus_stability', 'scripts/test-ux10d2-focus-stability.mjs'],
  ['ux10e1_findings', 'scripts/test-ux10e1-findings.mjs'],
];

const mutationTasks = [
  ['pte_bank_competency_mutations', 'scripts/test-pte-bank-competency-mutations.mjs'],
  ['pte_bank_graph_mutations', 'scripts/test-pte-bank-graph-mutations.mjs'],
  ['pte_bank_graph_renderer_mutations', 'scripts/test-pte-bank-graph-renderer-mutations.mjs'],
  ['pte_bank_focus_mutation', 'scripts/test-pte-bank-focus-mutation.mjs'],
  ['pte_simulator_mutations', 'scripts/test-pte-simulator-mutations.mjs'],
  ['ux10a_mutations', 'scripts/test-ux10a-mutations.mjs'],
  ['ux10b_mutations', 'scripts/test-ux10b-mutations.mjs'],
  ['ux10c_mutations', 'scripts/test-ux10c-mutation-matrix.mjs'],
  ['ux10c1_mutations', 'scripts/test-ux10c1-mutations.mjs'],
  ['ux10d_mutations', 'scripts/test-ux10d-mutations.mjs'],
  ['ux10d1_mutations', 'scripts/test-ux10d1-mutations.mjs'],
  ['ux10d2_mutations', 'scripts/test-ux10d2-mutations.mjs'],
  ['ux10e_mutations', 'scripts/test-ux10e-mutations.mjs'],
  ['ux10e1_mutations', 'scripts/test-ux10e1-mutations.mjs'],
  ['ux10e2_mutations', 'scripts/test-ux10e2-mutations.mjs'],
];

const mode = process.env.CI_TEST_MODE ?? 'standard';
const tasks = mode === 'full'
  ? [...extendedTasks, ...mutationTasks]
  : mode === 'extended'
    ? extendedTasks
    : mode === 'mutations'
      ? mutationTasks
      : standardTasks;

function trimOutput(value, size = 4000) {
  const text = String(value ?? '').trim();
  return text.length > size ? text.slice(-size) : text;
}

function runTask([id, script, extraEnv = {}]) {
  const start = Date.now();
  const result = spawnSync(process.execPath, [path.join(root, script)], {
    cwd: root,
    env: { ...process.env, ...extraEnv },
    timeout: timeoutMs,
    killSignal: 'SIGKILL',
    stdio: ['ignore', 'pipe', 'pipe'],
    maxBuffer: 16 * 1024 * 1024,
  });
  const durationMs = Date.now() - start;
  const timedOut = result.error?.code === 'ETIMEDOUT' || result.signal === 'SIGTERM' || result.signal === 'SIGKILL';
  return {
    id,
    script,
    pass: result.status === 0 && !timedOut && !result.error,
    exitCode: result.status,
    signal: result.signal,
    timedOut,
    durationMs,
    stdoutTail: result.status === 0 ? '' : trimOutput(result.stdout),
    stderrTail: trimOutput(result.error ? result.error.stack ?? result.error.message : result.status === 0 ? '' : result.stderr),
  };
}

const runStartedAt = Date.now();
const results = [];
for (const task of tasks) {
  const result = runTask(task);
  results.push(result);
  const seconds = (result.durationMs / 1000).toFixed(2);
  console.log(`${result.pass ? 'PASS' : 'FAIL'} ${result.id} ${seconds}s`);
  if (!result.pass) {
    if (result.stdoutTail) console.log(`--- ${result.id} stdout tail ---\n${result.stdoutTail}`);
    if (result.stderrTail) console.error(`--- ${result.id} stderr tail ---\n${result.stderrTail}`);
    break;
  }
}

const failed = results.filter((result) => !result.pass);
const summary = {
  pass: failed.length === 0,
  total: results.length,
  passed: results.length - failed.length,
  failed: failed.length,
  concurrency: 1,
  timeoutMs,
  mode,
  wallDurationMs: Date.now() - runStartedAt,
  maxTaskDurationMs: results.reduce((max, result) => Math.max(max, result.durationMs), 0),
  failures: failed.map(({ id, script, exitCode, signal, timedOut, durationMs, stdoutTail, stderrTail }) => ({
    id, script, exitCode, signal, timedOut, durationMs, stdoutTail, stderrTail,
  })),
};
console.log(JSON.stringify(summary, null, 2));
if (failed.length) {
  process.exit(1);
}

// Force a clean successful termination for CI runners. Some imported test helpers
// can leave timers or jsdom handles behind even after all child tasks pass.
process.exit(0);

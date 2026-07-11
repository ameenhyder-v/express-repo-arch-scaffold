module.exports = {
  extends: ['@commitlint/config-conventional'],
  rules: {
    // ── Type ──────────────────────────────────────────────────────────────
    // Allowed commit types (conventional commits)
    'type-enum': [
      2,
      'always',
      ['feat', 'fix', 'docs', 'style', 'refactor', 'perf', 'test', 'build', 'ci', 'chore', 'revert'],
    ],
    'type-empty': [2, 'never'],
    'type-case': [2, 'always', 'lower-case'],

    // ── Scope ─────────────────────────────────────────────────────────────
    // Scope is required: e.g. feat(user): add CRUD endpoints
    'scope-empty': [2, 'never'],
    'scope-case': [2, 'always', 'lower-case'],
    // Allowed scopes for THE_Backend
    'scope-enum': [
      2,
      'always',
      [
        'example',
        'auth',
        'health',
        'config',
        'api',
        'middleware',
        'repository',
        'service',
        'controller',
        'dto',
        'deps',
        'ci',
        'husky',
        'docs',
        'release',
      ],
    ],

    // ── Subject (header) ──────────────────────────────────────────────────
    'subject-empty': [2, 'never'],
    'subject-case': [2, 'always', 'lower-case'],
    'subject-full-stop': [2, 'never', '.'],
    'header-max-length': [2, 'always', 100],

    // ── Body ──────────────────────────────────────────────────────────────
    // Body is optional
    'body-empty': [0],
    // Blank line between subject and body
    'body-leading-blank': [2, 'always'],
    'body-max-line-length': [2, 'always', 120],

    // ── Footer ────────────────────────────────────────────────────────────
    'footer-leading-blank': [2, 'always'],
    'footer-max-line-length': [2, 'always', 120],
  },
};

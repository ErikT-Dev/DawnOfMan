export const RELEASE_SETTINGS = {
  secretVariable: "SITE_SECRET",
  secretFile: ".env.site-secret",
  branch: "master",
  deployWorkflow: ".github/workflows/deploy.yml",
  siteSecretWorkflow: ".github/workflows/site-secret.yml",
  switchOffCommand: "npm run maintenance:off",
  requestTimeoutMs: 30_000,
  requestAttempts: 5,
  pauseBetweenAttemptsMs: 3_000,
  commandTimeoutMs: 120_000,
} as const;

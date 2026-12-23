export const COUNT_SITE_EMAILS_TODAY =
  "SELECT COUNT(*) AS emails FROM sent_emails WHERE day_ends_at > ?1";

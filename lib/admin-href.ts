/**
 * Links from the API (notifications, audit log) look like /admin/members/12. The site is
 * plain files, so a record's page is /admin/members/view?id=12. nginx redirects the old
 * form for full page loads; links followed inside the app go through here.
 */
export function adminHref(url: string): string {
  return url.replace(/^\/admin\/(members|transactions|audit-log)\/(\d+)(?=$|[?#])/, '/admin/$1/view?id=$2');
}

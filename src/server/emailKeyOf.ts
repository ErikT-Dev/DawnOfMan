const GMAIL = "gmail.com";
const GMAIL_DOMAINS: ReadonlyArray<string> = [GMAIL, "googlemail.com"];

export function emailKeyOf(email: string): string {
  const [name = "", domain = ""] = email.toLowerCase().split("@");
  const [nameWithoutPlusPart = ""] = name.split("+");
  return GMAIL_DOMAINS.includes(domain)
    ? `${nameWithoutPlusPart.replaceAll(".", "")}@${GMAIL}`
    : `${nameWithoutPlusPart}@${domain}`;
}

const JAKARTA_DATE = new Intl.DateTimeFormat("en-CA", { timeZone: "Asia/Jakarta" });

export function jakartaDateISO(now: Date = new Date()): string {
  return JAKARTA_DATE.format(now);
}

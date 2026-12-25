export function fill(template: string, values: Record<string, string | number>) {
  return template.replace(/\{(\w+)\}/g, (match, key: string) => (key in values ? String(values[key]) : match))
}

/** Whole years elapsed since a 'YYYY-MM' month. */
export function yearsSince(start: string, now = new Date()) {
  const [year, month] = start.split('-').map(Number)
  return now.getFullYear() - year - (now.getMonth() + 1 < month ? 1 : 0)
}

export function formatMonth(value: string, language: string) {
  const [year, month] = value.split('-').map(Number)
  const text = new Intl.DateTimeFormat(language, { month: 'short', year: 'numeric' }).format(new Date(year, month - 1, 1))
  return text.charAt(0).toUpperCase() + text.slice(1).replace('.', '')
}

export function formatPeriod(from: string, to: string | null, language: string, present: string) {
  return `${formatMonth(from, language)} – ${to ? formatMonth(to, language) : present}`
}

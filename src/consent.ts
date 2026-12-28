export type ConsentChoice = 'granted' | 'denied'

const STORAGE_KEY = 'tangos-a-la-parrilla:analytics-consent'
const DAY = 24 * 60 * 60 * 1000

export const CONSENT_VALIDITY = 180 * DAY

export const serializeChoice = (choice: ConsentChoice, now: number) => `${choice}@${now}`

export function parseChoice(stored: string | null, now: number): ConsentChoice | undefined {
  const [choice, savedAt] = stored?.split('@') ?? []
  const hasExpired = !(now - Number(savedAt) < CONSENT_VALIDITY)
  if (!hasExpired && (choice === 'granted' || choice === 'denied')) return choice
}

export function rememberedChoice() {
  try {
    return parseChoice(localStorage.getItem(STORAGE_KEY), Date.now())
  } catch {
    return undefined
  }
}

export function rememberChoice(choice: ConsentChoice) {
  try {
    localStorage.setItem(STORAGE_KEY, serializeChoice(choice, Date.now()))
  } catch {
    // Storage can be blocked or full. The choice still applies to this page, and the next one asks again.
  }
}

// vercel.json answers by country. Anything but a clear "no" asks first: an unknown country, a failed request or the dev server.
export async function isConsentRequired() {
  try {
    const response = await fetch('/consent-required.json')
    return (await response.json()) !== false
  } catch {
    return true
  }
}

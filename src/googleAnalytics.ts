import { CONSENT_VALIDITY } from './consent.ts'

declare global {
  interface Window {
    dataLayer?: unknown[]
    [disableFlag: `ga-disable-${string}`]: boolean
  }
}

const TAG_MANAGER_URL = 'https://www.googletagmanager.com/gtm.js?id=GTM-TSBVR983'

let isLoaded = false

// Google reads `arguments` objects from the queue and ignores plain arrays.
function gtag(..._command: unknown[]) {
  window.dataLayer ??= []
  window.dataLayer.push(arguments)
}

export function startGoogleAnalytics() {
  if (isLoaded) return
  isLoaded = true

  gtag('consent', 'default', {
    analytics_storage: 'granted',
    ad_storage: 'denied',
    ad_user_data: 'denied',
    ad_personalization: 'denied',
  })
  gtag('set', { cookie_expires: CONSENT_VALIDITY / 1000 })
  gtag('js', new Date())
  document.head.append(Object.assign(document.createElement('script'), { src: TAG_MANAGER_URL, async: true }))
}

const analyticsCookies = () =>
  document.cookie
    .split('; ')
    .map((cookie) => cookie.split('=')[0])
    .filter((name) => /^_ga(_|$)/.test(name))

// Each property keeps a `_ga_<id>` cookie, which names the property to silence in a page that already loaded it.
export function stopGoogleAnalytics() {
  for (const name of analyticsCookies()) {
    window[`ga-disable-${name.replace('_ga_', 'G-')}`] = true
    for (const domain of ['', `; Domain=${location.hostname}`]) {
      document.cookie = `${name}=; Path=/; Max-Age=0${domain}`
    }
  }
}

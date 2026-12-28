import { useEffect, useState } from 'react'
import { isConsentRequired, rememberChoice, rememberedChoice, type ConsentChoice } from './consent.ts'
import { startGoogleAnalytics, stopGoogleAnalytics } from './googleAnalytics.ts'

type ConsentStatus = ConsentChoice | 'pending' | 'not-required'

export function useConsent() {
  const [status, setStatus] = useState<ConsentStatus>()

  useEffect(() => {
    async function findStatus() {
      setStatus(rememberedChoice() ?? ((await isConsentRequired()) ? 'pending' : 'not-required'))
    }

    findStatus()
  }, [])

  useEffect(() => {
    if (!status) return
    if (status === 'granted' || status === 'not-required') startGoogleAnalytics()
    else stopGoogleAnalytics()
  }, [status])

  function choose(choice: ConsentChoice) {
    rememberChoice(choice)
    setStatus(choice)
  }

  return { status, choose }
}

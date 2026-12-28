import assert from 'node:assert/strict'
import { test } from 'node:test'
import vercel from '../vercel.json' with { type: 'json' }
import { CONSENT_VALIDITY, parseChoice, serializeChoice } from './consent.ts'

const NOW = Date.UTC(2026, 11, 28)

test('remembers a choice until it expires', () => {
  for (const choice of ['granted', 'denied'] as const) {
    const stored = serializeChoice(choice, NOW)
    assert.equal(parseChoice(stored, NOW), choice)
    assert.equal(parseChoice(stored, NOW + CONSENT_VALIDITY - 1), choice)
    assert.equal(parseChoice(stored, NOW + CONSENT_VALIDITY), undefined)
  }
})

test('asks again when there is no choice it can trust', () => {
  for (const stored of [null, '', 'granted', 'granted@', 'granted@yesterday', `maybe@${NOW}`]) {
    assert.equal(parseChoice(stored, NOW), undefined, String(stored))
  }
})

test('skips the consent notice only in countries known not to require it', () => {
  const [exemption, fallback] = vercel.rewrites
  const isExempt = (country: string) => new RegExp(`^${exemption.has![0].value}$`).test(country)
  const EUROPEAN_UNION = 'AT BE BG HR CY CZ DK EE FI FR DE GR HU IE IT LV LT LU MT NL PL PT RO SK SI ES SE'
  const TERRITORIES_WITH_THEIR_OWN_CODE = 'AX GF GP MQ RE YT MF'
  const EUROPEAN_ECONOMIC_AREA = 'IS LI NO'
  const SIMILAR_LAWS = 'GB CH'

  for (const country of [EUROPEAN_UNION, TERRITORIES_WITH_THEIR_OWN_CODE, EUROPEAN_ECONOMIC_AREA, SIMILAR_LAWS].join(' ').split(' ')) {
    assert.equal(isExempt(country), false, country)
  }
  for (const unknown of ['', 'XX', 'T1']) assert.equal(isExempt(unknown), false, unknown)
  for (const country of ['AR', 'UY', 'US', 'MX', 'BR', 'JP']) assert.equal(isExempt(country), true, country)
  assert.equal(fallback.destination, '/consent/required.json')
})

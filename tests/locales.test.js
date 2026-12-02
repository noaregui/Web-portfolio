import { describe, expect, it } from 'vitest'
import en from '@/locales/en.json'
import es from '@/locales/es.json'
import { LOCALES } from '@/i18n'

function keys(object, prefix = '') {
  return Object.entries(object).flatMap(([key, value]) =>
    value && typeof value === 'object' && !Array.isArray(value)
      ? keys(value, `${prefix}${key}.`)
      : [`${prefix}${key}`],
  )
}

describe('locales', () => {
  it('English and Spanish have exactly the same keys', () => {
    expect(keys(es).sort()).toEqual(keys(en).sort())
  })

  it('every enabled language has a locale file', () => {
    expect(LOCALES.map((locale) => locale.code)).toEqual(['en', 'es'])
  })

  it('has a navbar label for every Home section', async () => {
    const { SECTIONS } = await import('@/composables/useSections')
    for (const messages of [en, es]) {
      for (const id of SECTIONS) expect(messages.nav[id], `nav.${id}`).toBeTruthy()
    }
  })
})

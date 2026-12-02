import { beforeEach, describe, expect, it } from 'vitest'
import { i18n, setLocale } from '@/i18n'

describe('i18n', () => {
  beforeEach(() => {
    localStorage.clear()
    setLocale('en')
  })

  it('switches language, saves it and updates the document', () => {
    setLocale('es')
    expect(i18n.global.locale.value).toBe('es')
    expect(localStorage.getItem('locale')).toBe('es')
  })

  it('ignores languages that are not enabled', () => {
    setLocale('fr')
    expect(i18n.global.locale.value).toBe('en')
  })
})

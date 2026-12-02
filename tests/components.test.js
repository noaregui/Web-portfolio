import { mount } from '@vue/test-utils'
import { beforeEach, describe, expect, it, vi } from 'vitest'
import { h, nextTick } from 'vue'
import HighlightedText from '@/components/HighlightedText.vue'

vi.mock('@emailjs/browser', () => ({ default: { send: vi.fn(() => Promise.resolve()) } }))
vi.mock('vue-router', () => ({ useRoute: () => ({ query: {} }) }))

describe('HighlightedText', () => {
  it('highlights the words wrapped in double asterisks', () => {
    // Rendered inside a <p>, as in the app (the component has several root nodes)
    const wrapper = mount({
      render: () => h('p', h(HighlightedText, { text: 'I build **AI** products' })),
    })
    expect(wrapper.element.textContent).toBe('I build AI products')
    expect(wrapper.find('.highlight').text()).toBe('AI')
  })
})

describe('ContactCard', () => {
  let emailjs, ContactCard, i18n

  beforeEach(async () => {
    emailjs = (await import('@emailjs/browser')).default
    emailjs.send.mockClear()
    ContactCard = (await import('@/components/ContactCard.vue')).default
    i18n = (await import('@/i18n')).i18n
    i18n.global.locale.value = 'en'
  })

  it('sends the form with the picked topics at the top of the message', async () => {
    const wrapper = mount(ContactCard, { global: { plugins: [i18n] } })

    await wrapper.findAll('.topic input')[0].setValue(true)
    await wrapper.find('#name').setValue('Jane')
    await wrapper.find('#email').setValue('jane@example.com')
    await wrapper.find('#message').setValue('Hello')
    await wrapper.find('form').trigger('submit')
    await nextTick()

    expect(emailjs.send).toHaveBeenCalledOnce()
    const params = emailjs.send.mock.calls[0][2]
    expect(params).toMatchObject({ name: 'Jane', email: 'jane@example.com' })
    expect(params.topics).toBe('Career opportunity')
    expect(params.message).toBe('Topics: Career opportunity\n\nHello')
  })
})

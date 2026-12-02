import { describe, expect, it } from 'vitest'
import router from '@/router'

async function resolve(path) {
  await router.push(path)
  return router.currentRoute.value
}

describe('router', () => {
  it('opens a project page by its slug', async () => {
    const route = await resolve('/projects/vapi')
    expect(route.name).toBe('project')
    expect(route.params.slug).toBe('vapi')
  })

  it('redirects old top-level project URLs', async () => {
    const route = await resolve('/botpress')
    expect(route.fullPath).toBe('/projects/botpress')
  })

  it('redirects old pages to their Home section', async () => {
    expect((await resolve('/about')).hash).toBe('#stack')
    expect((await resolve('/services')).hash).toBe('#services')
    expect((await resolve('/contact')).hash).toBe('#contact')
    expect((await resolve('/projects')).hash).toBe('#projects')
  })

  it('shows the 404 page for unknown projects and paths', async () => {
    expect((await resolve('/projects/does-not-exist')).name).toBe('not-found')
    expect((await resolve('/nothing/here')).name).toBe('not-found')
  })
})

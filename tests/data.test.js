import { describe, expect, it } from 'vitest'
import { artPalette } from '@/data/artPalettes'
import { findJobForProject } from '@/data/experience'
import { getProject, localizeProject, projects } from '@/data/projects'
import { services } from '@/data/services'
import { skills } from '@/data/skills'

const LANGUAGES = ['en', 'es']

describe('projects', () => {
  it('have unique slugs', () => {
    const slugs = projects.map((project) => project.slug)
    expect(new Set(slugs).size).toBe(slugs.length)
  })

  it.each(projects.map((project) => [project.slug, project]))(
    '%s has complete texts in every language',
    (slug, project) => {
      for (const language of LANGUAGES) {
        const content = project.content[language]
        expect(content, `${slug}.${language}`).toBeDefined()
        expect(content.title).toBeTruthy()
        expect(content.card.name).toBeTruthy()
        expect(content.card.summary).toBeTruthy()
        expect(content.sections.length).toBeGreaterThan(0)
        // One diagram step per icon
        expect(content.flow).toHaveLength(project.flowIcons.length)
      }
    },
  )

  it('have an illustration with its own palette and some tags', () => {
    for (const project of projects) {
      expect(project.art, project.slug).toBeTruthy()
      expect(artPalette(project.art).a).toMatch(/^#[0-9a-f]{6}$/i)
      expect(project.tags.length).toBeGreaterThan(0)
    }
  })

  it('are all linked to the job they were done in', () => {
    for (const project of projects)
      expect(findJobForProject(project.slug), project.slug).toBeDefined()
  })

  it('fall back to English when a translation is missing', () => {
    const localized = localizeProject(projects[0], 'fr')
    expect(localized.title).toBe(projects[0].content.en.title)
    expect(localized.slug).toBe(projects[0].slug)
  })
})

describe('services and skills', () => {
  it('only link to projects that exist', () => {
    for (const service of services) {
      for (const slug of service.projects) expect(getProject(slug), slug).toBeDefined()
    }
  })

  it('every skill group lists some technologies', () => {
    for (const group of skills) expect(group.items.length, group.id).toBeGreaterThan(0)
  })
})

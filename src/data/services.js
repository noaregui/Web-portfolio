/**
 * Kinds of project I build (Home "services" section).
 *
 * Texts are translated in src/locales/*.json under `services.items.<id>`
 * (short, title, description, solutions[]). `icon` is a ProjectIcon name. `projects` lists
 * project slugs (src/data/projects/) that prove the service; they render as
 * links to the project pages.
 */

export const services = [
  {
    id: 'web',
    icon: 'globe',
    projects: [],
  },
  {
    id: 'apps',
    icon: 'code',
    projects: ['nativeappfront', 'nativeappback'],
  },
  {
    id: 'assistants',
    icon: 'sparkles',
    projects: ['ai-medical-reports', 'ai-procurement-copilot'],
  },
  {
    id: 'automation',
    icon: 'link',
    projects: ['meta', 'chatgpt'],
  },
  {
    id: 'voice',
    icon: 'mic',
    projects: ['vapi', 'botpress'],
  },
]

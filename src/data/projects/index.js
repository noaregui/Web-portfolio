/**
 * Portfolio projects.
 *
 * Each project lives in its own file in this folder. It shows as a card in
 * the Home "projects" section (in the order below) and as a page at
 * /projects/:slug.
 *
 * To add a project: copy an existing file, change the slug and the
 * texts in every language (`content.en`, `content.es`, `content.eu`), then
 * add it to the `projects` list.
 *
 * Home card: `art` picks the illustration (src/components/ProjectArt.vue);
 * `featured` projects get a bigger card; `ai` adds an "AI" badge; `tags` are
 * the main technologies (the full list is `technologies`, per language).
 *
 * Project page: `icon` (src/components/ProjectIcon.vue) and `accent` color for
 * the header, `card.highlights` in the sidebar, and `flowIcons` +
 * `content.<lang>.flow` (same length) for the "How it works" diagram.
 *
 * Section `content` items:
 * - a string renders as a paragraph
 * - an array of strings renders as a bullet list
 * Wrap words in **double asterisks** to highlight them.
 */

import { DEFAULT_LOCALE } from '@/i18n'
import aiProcurementCopilot from './ai-procurement-copilot'
import aiMedicalReports from './ai-medical-reports'
import botpress from './botpress'
import chatgpt from './chatgpt'
import meta from './meta'
import nativeappback from './nativeappback'
import nativeappfront from './nativeappfront'
import vapi from './vapi'

export const projects = [
  aiMedicalReports,
  aiProcurementCopilot,
  vapi,
  botpress,
  meta,
  chatgpt,
  nativeappback,
  nativeappfront,
]

export function getProject(slug) {
  return projects.find((project) => project.slug === slug)
}

/**
 * Returns the project with its texts in `locale`, falling back to the default
 * language when a translation is missing.
 */
export function localizeProject(project, locale) {
  const { content, ...rest } = project
  return { ...rest, ...(content[locale] ?? content[DEFAULT_LOCALE]) }
}

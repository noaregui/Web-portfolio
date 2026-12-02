/**
 * Work experience, newest first. Each project page shows the role of the job
 * it was done in (`projects` lists those project slugs). Company names are
 * deliberately left out.
 */

import { DEFAULT_LOCALE } from '@/i18n'

const experience = [
  {
    id: 'ai-platforms',
    projects: ['ai-medical-reports', 'ai-procurement-copilot'],
    content: {
      en: {
        role: 'Full Stack Developer',
        description:
          'AI-powered SaaS platforms for different sectors: RAG over knowledge bases, agents with tools, real-time voice and multi-tenant backends, from design to production.',
      },
      es: {
        role: 'Full Stack Developer',
        description:
          'Plataformas SaaS con IA para distintos sectores: RAG sobre bases de conocimiento, agentes con herramientas, voz en tiempo real y backends multi-tenant, desde el diseño hasta producción.',
      },
      eu: {
        role: 'Full Stack garatzailea',
        description:
          'Hainbat sektoretarako AA bidezko SaaS plataformak: RAG ezagutza-baseen gainean, tresnadun agenteak, denbora errealeko ahotsa eta multi-tenant backendak, diseinutik produkziora.',
      },
    },
  },
  {
    id: 'real-estate',
    projects: ['vapi', 'botpress', 'meta', 'chatgpt', 'nativeappback', 'nativeappfront'],
    content: {
      en: {
        role: 'Full Stack Developer',
        description:
          'REST APIs, internal process automation and AI conversational assistants, plus the migration of the backend to a cloud-native architecture with Docker.',
      },
      es: {
        role: 'Full Stack Developer',
        description:
          'APIs REST, automatización de procesos internos y asistentes conversacionales con IA, además de la migración del backend a una arquitectura cloud-native con Docker.',
      },
      eu: {
        role: 'Full Stack garatzailea',
        description:
          'REST APIak, barne-prozesuen automatizazioa eta AA bidezko laguntzaile konbertsazionalak, baita backendaren migrazioa Docker bidezko cloud-native arkitektura batera ere.',
      },
    },
  },
]

/** Returns the job in which the project with this slug was done, if any. */
export function findJobForProject(slug) {
  return experience.find((job) => job.projects.includes(slug))
}

/** Returns an entry with its texts in `locale` (falls back to the default language). */
export function localizeEntry(entry, locale) {
  const { content, ...rest } = entry
  return { ...rest, ...(content[locale] ?? content[DEFAULT_LOCALE]) }
}

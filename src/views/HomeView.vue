<template>
  <div class="home">
    <!-- Hero: fills the first screen, so the next band starts at its bottom edge -->
    <section id="home" class="hero-screen">
      <div class="hero">
        <div class="hero-text">
          <p class="greeting">
            <i18n-t keypath="home.greeting" scope="global">
              <template #name><span class="name">Ainhoa</span></template>
            </i18n-t>
          </p>
          <h1 class="headline">{{ t('home.headline') }}</h1>
          <p class="lead">{{ t('home.lead') }}</p>
          <!-- Technical detail line: quick to skip, useful for engineers -->
          <ul class="tech" :aria-label="t('home.techLabel')">
            <li v-for="item in tech" :key="item">{{ item }}</li>
          </ul>
          <div class="actions">
            <a href="#projects" class="btn" @click.prevent="scrollToSection('projects')">
              {{ t('home.ctaProjects') }} <span class="btn-arrow" aria-hidden="true">→</span>
            </a>
            <a href="#contact" class="btn btn-quiet" @click.prevent="scrollToSection('contact')">
              {{ t('home.ctaContact') }}
            </a>
            <a v-if="cv" :href="cv" class="btn btn-quiet cv-button" download>
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M12 3v12m0 0-5-5m5 5 5-5M5 21h14" />
              </svg>
              {{ t('home.downloadCv') }}
            </a>
          </div>
          <SocialLinks class="hero-social" />
        </div>
        <div class="hero-image">
          <div class="avatar-ring">
            <img src="@/assets/Avatar_web_sin_fondo.jpg" :alt="t('home.avatarAlt')" />
          </div>
        </div>
      </div>
    </section>

    <!--
      Sections alternate dark (page) and light bands, starting and ending dark:
      home · services · stack · projects · contact.
      data-theme="light" swaps every color token inside (theme.css).
    -->
    <section id="services" class="section band" data-theme="light">
      <ServicesSection />
    </section>

    <section id="stack" class="section">
      <StackSection />
    </section>

    <section id="projects" class="section band" data-theme="light">
      <h2 class="block-title">{{ t('home.featured') }}</h2>
      <!-- First PROJECTS_SHOWN projects (full rows: 2 featured + 3); the rest on demand -->
      <TransitionGroup tag="div" name="tile" class="project-grid">
        <ProjectTile v-for="project in shownProjects" :key="project.slug" :project="project" />
      </TransitionGroup>
      <!-- Reveal control: divider with a preview of the hidden projects -->
      <button
        v-if="hiddenCount > 0"
        type="button"
        class="reveal"
        :class="{ open: showAllProjects }"
        :aria-expanded="showAllProjects"
        @click="showAllProjects = !showAllProjects"
      >
        <span class="reveal-line" aria-hidden="true"></span>
        <span class="reveal-pill">
          <span v-if="!showAllProjects" class="reveal-stack" aria-hidden="true">
            <span
              v-for="(project, index) in hiddenProjects"
              :key="project.slug"
              class="reveal-chip"
              :style="{ '--a': artPalette(project.art).a, '--i': index }"
            >
              <ProjectIcon :name="project.icon" />
            </span>
          </span>
          <span class="reveal-label">
            {{ showAllProjects ? t('home.showLess') : t('home.showMore') }}
          </span>
          <svg class="reveal-chevron" viewBox="0 0 24 24" aria-hidden="true">
            <path d="m6 9 6 6 6-6" />
          </svg>
        </span>
        <span class="reveal-line" aria-hidden="true"></span>
      </button>
    </section>

    <section id="contact" class="section">
      <ContactCard />
    </section>
  </div>
</template>

<script setup>
import { computed, ref } from 'vue'
import { useI18n } from 'vue-i18n'
import ContactCard from '@/components/ContactCard.vue'
import ProjectIcon from '@/components/ProjectIcon.vue'
import ProjectTile from '@/components/ProjectTile.vue'
import ServicesSection from '@/components/sections/ServicesSection.vue'
import StackSection from '@/components/sections/StackSection.vue'
import SocialLinks from '@/components/SocialLinks.vue'
import { scrollToSection, useSectionSpy } from '@/composables/useSections'
import { cvUrl } from '@/data/cv'
import { artPalette } from '@/data/artPalettes'
import { localizeProject, projects } from '@/data/projects'

const { t, tm, rt, locale } = useI18n()

const cv = computed(() => cvUrl(locale.value))

const tech = computed(() => tm('home.tech').map((item) => rt(item)))

// One-page Home: the navbar highlights the section in view
useSectionSpy()

// Order comes from src/data/projects/index.js
const allProjects = computed(() =>
  projects.map((project) => localizeProject(project, locale.value)),
)

// Home shows the first few; "Show more" reveals the rest
const PROJECTS_SHOWN = 5
const showAllProjects = ref(false)
const shownProjects = computed(() =>
  showAllProjects.value ? allProjects.value : allProjects.value.slice(0, PROJECTS_SHOWN),
)
const hiddenProjects = computed(() => allProjects.value.slice(PROJECTS_SHOWN))
const hiddenCount = computed(() => hiddenProjects.value.length)
</script>

<style scoped>
.home {
  max-width: 1200px;
  width: 100%;
  margin: 0 auto;
  padding: 2rem 2rem 1rem;
  display: flex;
  flex-direction: column;
  gap: 5rem;
}

/*
 * Light bands. The section keeps the content width; its background spans the
 * whole viewport (left/right reach the screen edges; body clips the overflow).
 * Colors come from the light tokens because of data-theme="light".
 */
.band {
  position: relative;
  isolation: isolate;
  padding-block: 5rem;
  color: var(--color-text);
}

.band::before {
  content: '';
  position: absolute;
  inset: 0 calc(50% - 50vw);
  z-index: -1;
  background: var(--page-backdrop), var(--color-bg);
}

/* ===== Hero ===== */
/* First screen: the hero card, centered (sized for desktop in "Full-screen sections") */
.hero-screen {
  display: grid;
  align-content: center;
}

.hero {
  position: relative;
  overflow: hidden;
  isolation: isolate;
  display: grid;
  grid-template-columns: minmax(0, 1.4fr) minmax(0, 1fr);
  align-items: center;
  gap: 2rem;
  padding: 3.5rem 3rem;
  border-radius: 28px;
  background:
    radial-gradient(color-mix(in srgb, var(--color-accent) 22%, transparent) 1px, transparent 1.5px)
      0 0 / 22px 22px,
    radial-gradient(
      circle at 85% 30%,
      color-mix(in srgb, var(--color-accent) 30%, transparent),
      transparent 55%
    ),
    radial-gradient(
      circle at 10% 100%,
      color-mix(in srgb, #0ea5e9 14%, transparent),
      transparent 50%
    ),
    linear-gradient(135deg, var(--color-card-gradient-start), var(--color-card-gradient-end));
  outline: 1px solid color-mix(in srgb, var(--color-accent) 30%, transparent);
  outline-offset: -1px;
  box-shadow: var(--shadow-card);
}

.hero-text {
  display: flex;
  flex-direction: column;
  gap: 1.1rem;
}

.greeting {
  font-family: var(--font-display);
  font-size: 1.25rem;
  font-weight: 600;
  color: var(--color-text);
}

.name {
  font-weight: 700;
  color: var(--color-accent-soft);
}

.headline {
  font-family: var(--font-display);
  font-size: clamp(2.2rem, 5vw, 3.6rem);
  font-weight: 700;
  line-height: 1.1;
  letter-spacing: 0.2px;
  color: var(--color-text-strong);
}

.lead {
  max-width: 52ch;
  font-size: clamp(1.02rem, 1.8vw, 1.15rem);
  line-height: 1.65;
  color: var(--color-text-muted);
}

.tech {
  list-style: none;
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 0.35rem 0;
  font-size: 0.88rem;
  font-weight: 500;
  color: var(--color-text-subtle);
}

/* Middle dot between items */
.tech li:not(:last-child)::after {
  content: '·';
  margin: 0 0.6rem;
  color: var(--color-accent-soft);
}

.actions {
  display: flex;
  flex-wrap: wrap;
  gap: 0.75rem;
  margin-top: 0.5rem;
}

.cv-button svg {
  width: 18px;
  height: 18px;
  fill: none;
  stroke: currentColor;
  stroke-width: 2;
  stroke-linecap: round;
  stroke-linejoin: round;
}

.hero-social {
  margin-top: 0.75rem;
}

.hero-image {
  display: flex;
  justify-content: center;
}

.avatar-ring {
  width: min(320px, 100%);
  aspect-ratio: 1;
  padding: 6px;
  border-radius: 50%;
  background: conic-gradient(
    from 200deg,
    var(--color-accent),
    #0ea5e9,
    var(--color-accent-soft),
    var(--color-accent)
  );
  box-shadow: 0 20px 60px color-mix(in srgb, var(--color-accent) 35%, transparent);
}

.avatar-ring img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  border-radius: 50%;
  background: radial-gradient(circle at 50% 35%, #2b2050, #120f24);
}

/* ===== Blocks ===== */
.block-title {
  font-family: var(--font-display);
  font-size: clamp(1.6rem, 3vw, 2.1rem);
  font-weight: 700;
  color: var(--color-text-strong);
  margin-bottom: 1.5rem;
}

.block-title::after {
  content: '';
  display: block;
  width: 44px;
  height: 4px;
  margin-top: 0.5rem;
  border-radius: 2px;
  background: var(--title-bar);
}

/*
 * Projects: 6-column grid. The two featured projects take half a row each,
 * the rest a third, so every row is full (2 + 3 + 3).
 */
.project-grid {
  display: grid;
  grid-template-columns: repeat(6, minmax(0, 1fr));
  gap: 1.1rem;
}

.project-grid > * {
  grid-column: span 2;
}

.project-grid > .featured {
  grid-column: span 3;
}

/* ===== Reveal control ===== */
.reveal {
  display: flex;
  align-items: center;
  gap: 1rem;
  width: 100%;
  margin-top: 2rem;
  font: inherit;
  cursor: pointer;
}

.reveal-line {
  flex: 1;
  height: 1px;
  background: var(--color-border);
  transition: background-color 0.25s ease;
}

.reveal:hover .reveal-line,
.reveal:focus-visible .reveal-line {
  background: color-mix(in srgb, var(--color-text-strong) 45%, transparent);
}

.reveal-pill {
  display: inline-flex;
  align-items: center;
  gap: 0.75rem;
  padding: 0.45rem 0.9rem 0.45rem 0.5rem;
  border-radius: 10px;
  border: 1px solid var(--color-border);
  background: var(--color-card-gradient-start);
  box-shadow: var(--shadow-card);
  transition:
    border-color 0.25s ease,
    box-shadow 0.25s ease;
}

.reveal.open .reveal-pill {
  padding-left: 0.9rem;
}

.reveal:hover .reveal-pill {
  border-color: color-mix(in srgb, var(--color-text-strong) 40%, transparent);
  box-shadow: var(--shadow-card-hover);
}

.reveal:focus-visible {
  outline: none;
}

.reveal:focus-visible .reveal-pill {
  outline: 2px solid var(--color-accent);
  outline-offset: 2px;
}

/* Hidden projects as overlapping squares; they fan out on hover */
.reveal-stack {
  display: inline-flex;
}

.reveal-chip {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 28px;
  height: 28px;
  border-radius: 7px;
  color: #fff;
  background-color: var(--a);
  border: 2px solid var(--color-card-gradient-start);
  transition:
    margin 0.25s ease,
    transform 0.25s ease;
  transition-delay: calc(var(--i) * 30ms);
}

.reveal-chip + .reveal-chip {
  margin-left: -9px;
}

.reveal-chip :deep(svg) {
  width: 15px;
  height: 15px;
}

.reveal:hover .reveal-chip + .reveal-chip {
  margin-left: 3px;
}

.reveal:hover .reveal-chip {
  transform: translateY(-2px);
}

.reveal-label {
  font-size: 0.92rem;
  font-weight: 600;
  white-space: nowrap;
  color: var(--color-text-strong);
}

.reveal-chevron {
  width: 18px;
  height: 18px;
  fill: none;
  stroke: var(--color-text-strong);
  stroke-width: 2.2;
  stroke-linecap: round;
  stroke-linejoin: round;
  transition: transform 0.25s ease;
}

.reveal:hover .reveal-chevron {
  transform: translateY(2px);
}

.reveal.open .reveal-chevron {
  transform: rotate(180deg);
}

.reveal.open:hover .reveal-chevron {
  transform: rotate(180deg) translateY(2px);
}

/* Revealed projects fade and rise in, one after another */
.tile-enter-active {
  transition:
    opacity 0.4s ease,
    transform 0.4s ease;
}

.tile-enter-active:nth-child(6) {
  transition-delay: 0.05s;
}

.tile-enter-active:nth-child(7) {
  transition-delay: 0.12s;
}

.tile-enter-active:nth-child(8) {
  transition-delay: 0.19s;
}

.tile-enter-from {
  opacity: 0;
  transform: translateY(16px);
}

.tile-leave-active {
  display: none;
}

/* ===== Full-screen sections (desktop) =====
 * Each section fills at least one screen below the navbar (72px) with its
 * content centered, and the navbar links scroll it right under the bar
 * (scrollToSection), so a section is always seen on its own whatever the
 * screen height. Gaps between sections become padding inside them. The hero
 * also subtracts the top padding above it (.app-layout + .home, 2rem each).
 */
@media (min-width: 1025px) {
  .home {
    gap: 0;
  }

  .band {
    padding-block: 0;
  }

  .hero-screen {
    min-height: calc(100svh - 72px - 4rem);
  }

  .section {
    min-height: calc(100svh - 72px);
    display: flex;
    flex-direction: column;
    justify-content: center;
    padding-block: 4rem;
  }
}

/* ===== Responsive ===== */
@media (max-width: 900px) {
  .project-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  .project-grid > *,
  .project-grid > .featured {
    grid-column: span 1;
  }

  .hero {
    grid-template-columns: 1fr;
    padding: 2.5rem 1.75rem;
    text-align: left;
  }

  .hero-image {
    order: -1;
    justify-content: flex-start;
  }

  .avatar-ring {
    width: 160px;
  }
}

@media (max-width: 520px) {
  .project-grid {
    grid-template-columns: 1fr;
  }
}

@media (max-width: 600px) {
  .home {
    padding: 1rem 0 0;
    gap: 3.5rem;
  }

  .band {
    padding-block: 3.5rem;
  }

  .hero {
    padding: 2rem 1.4rem;
  }

  .headline {
    font-size: clamp(1.8rem, 8vw, 2.2rem);
    overflow-wrap: break-word;
  }
}

@media (prefers-reduced-motion: reduce) {
  .reveal-chip,
  .reveal-chevron,
  .tile-enter-active {
    transition: none;
  }
}
</style>

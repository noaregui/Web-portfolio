<template>
  <RouterLink
    :to="{ name: 'project', params: { slug: project.slug } }"
    class="tile"
    :class="{ featured: project.featured }"
    :style="{ '--a': palette.a, '--b': palette.b }"
    @mouseenter="active = true"
    @mouseleave="active = false"
    @focus="active = true"
    @blur="active = false"
  >
    <!-- Illustration of what the project does; animates on hover -->
    <div class="visual">
      <ProjectArt v-if="project.art" :type="project.art" :active="active" />
      <span v-if="project.ai" class="badge">{{ t('projects.aiBadge') }}</span>
    </div>

    <div class="body">
      <h3 class="tile-title">{{ project.card.name }}</h3>
      <p class="tile-summary">{{ project.card.summary }}</p>
      <ul class="tags">
        <li v-for="tag in tags" :key="tag">{{ tag }}</li>
      </ul>
    </div>
    <span class="tile-arrow" aria-hidden="true">→</span>
  </RouterLink>
</template>

<script setup>
import { computed, ref } from 'vue'
import { useI18n } from 'vue-i18n'
import ProjectArt from '@/components/ProjectArt.vue'
import { artPalette } from '@/data/artPalettes'

// Project card for the Home projects grid.
// `featured` projects get a bigger card; the parent grid sets the sizes.
const props = defineProps({
  // A project localized with localizeProject()
  project: { type: Object, required: true },
})

const { t } = useI18n()

const active = ref(false)
const palette = computed(() => artPalette(props.project.art))

// Featured cards have room for every tag; small ones show the first three
const tags = computed(() =>
  props.project.featured ? props.project.tags : props.project.tags.slice(0, 3),
)
</script>

<style scoped>
.tile {
  position: relative;
  overflow: hidden;
  display: flex;
  flex-direction: column;
  height: 100%;
  border-radius: 12px;
  background: linear-gradient(
    145deg,
    var(--color-card-gradient-start),
    var(--color-card-gradient-end)
  );
  box-shadow: var(--shadow-card);
  outline: 1px solid var(--color-card-outline);
  outline-offset: -1px;
  transition:
    transform 0.25s ease,
    box-shadow 0.25s ease,
    outline-color 0.25s ease;
}

.tile:hover {
  transform: translateY(-4px);
  outline-color: color-mix(in srgb, var(--a) 55%, transparent);
  box-shadow: var(--shadow-card-hover);
}

.tile:focus-visible {
  outline: 2px solid var(--color-accent);
  outline-offset: 3px;
}

/* Illustration area: cool grey with a fine blueprint grid and a hint of the palette */
.visual {
  position: relative;
  height: 130px;
  padding: 0.9rem 1rem;
  background:
    linear-gradient(rgba(51, 65, 85, 0.07) 1px, transparent 1px) 0 0 / 18px 18px,
    linear-gradient(90deg, rgba(51, 65, 85, 0.07) 1px, transparent 1px) 0 0 / 18px 18px,
    linear-gradient(
      135deg,
      color-mix(in srgb, var(--a) 5%, #f3f5f8),
      color-mix(in srgb, var(--b) 4%, #eceff4)
    );
  border-bottom: 1px solid var(--color-card-outline);
}

.featured .visual {
  height: 180px;
  padding: 1.2rem 1.5rem;
}

.badge {
  position: absolute;
  top: 0.75rem;
  left: 0.85rem;
  padding: 0.1rem 0.5rem;
  border-radius: 4px;
  font-size: 0.7rem;
  font-weight: 700;
  letter-spacing: 0.5px;
  color: #fff;
  background-color: var(--a);
}

/* ===== Body ===== */
.body {
  display: flex;
  flex-direction: column;
  flex: 1;
  gap: 0.5rem;
  padding: 1.1rem 1.2rem 1.3rem;
}

.featured .body {
  padding: 1.3rem 1.5rem 1.5rem;
}

.tile-title {
  font-family: var(--font-display);
  font-size: 1rem;
  font-weight: 700;
  line-height: 1.3;
  color: var(--color-text-strong);
}

.featured .tile-title {
  font-size: 1.25rem;
}

/* One-glance summary: at most two lines */
.tile-summary {
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
  font-size: 0.86rem;
  line-height: 1.5;
  color: var(--color-text-muted);
}

.featured .tile-summary {
  font-size: 0.95rem;
}

.tags {
  list-style: none;
  display: flex;
  flex-wrap: wrap;
  gap: 0.35rem;
  margin-top: auto;
  padding-top: 0.35rem;
}

.tags li {
  padding: 0.15rem 0.5rem;
  border-radius: 5px;
  font-size: 0.74rem;
  font-weight: 500;
  color: var(--color-text-strong);
  background-color: var(--color-chip);
}

.tile-arrow {
  position: absolute;
  right: 1.1rem;
  bottom: 1rem;
  color: var(--a);
  opacity: 0;
  transform: translateX(-4px);
  transition:
    opacity 0.2s ease,
    transform 0.2s ease;
}

.tile:hover .tile-arrow,
.tile:focus-visible .tile-arrow {
  opacity: 1;
  transform: none;
}

@media (max-width: 600px) {
  .featured .visual {
    height: 150px;
  }
}

@media (prefers-reduced-motion: reduce) {
  .tile,
  .tile-arrow {
    transition: none;
  }
}
</style>

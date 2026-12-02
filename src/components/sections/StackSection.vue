<template>
  <div class="stack">
    <h2 class="section-title">{{ t('stack.title') }}</h2>
    <p class="section-lead">{{ t('stack.lead') }}</p>

    <!-- One column per layer: accent rule on top fading into a soft tint, no box -->
    <ul class="groups">
      <li
        v-for="group in skills"
        :key="group.id"
        class="group"
        :style="{ '--accent': group.accent }"
      >
        <div class="group-head">
          <span class="group-icon"><ProjectIcon :name="group.icon" /></span>
          <h3>{{ t(`stack.groups.${group.id}.title`) }}</h3>
        </div>
        <p class="group-text">{{ t(`stack.groups.${group.id}.text`) }}</p>
        <ul class="chips">
          <li v-for="item in group.items" :key="item">{{ item }}</li>
        </ul>
      </li>
    </ul>
  </div>
</template>

<script setup>
import { useI18n } from 'vue-i18n'
import ProjectIcon from '@/components/ProjectIcon.vue'
import { skills } from '@/data/skills'

const { t } = useI18n()
</script>

<style scoped>
.groups {
  list-style: none;
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 1.25rem;
  margin-top: 2.5rem;
}

.group {
  display: flex;
  flex-direction: column;
  gap: 0.9rem;
  padding: 1.5rem 1.25rem 1.75rem;
  border-top: 3px solid var(--accent);
  border-radius: 0 0 18px 18px;
  /* Tint of the area color under the rule, fading out towards the bottom */
  background: linear-gradient(
    180deg,
    color-mix(in srgb, var(--accent) 14%, transparent),
    color-mix(in srgb, var(--accent) 3%, transparent) 70%,
    transparent
  );
}

.group-head {
  display: flex;
  align-items: center;
  gap: 0.7rem;
}

.group-icon {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  width: 40px;
  height: 40px;
  border-radius: 12px;
  color: var(--accent);
  background-color: color-mix(in srgb, var(--accent) 16%, transparent);
  border: 1px solid color-mix(in srgb, var(--accent) 35%, transparent);
}

.group-icon :deep(svg) {
  width: 22px;
  height: 22px;
}

.group-text {
  font-size: 0.92rem;
  line-height: 1.6;
  color: var(--color-text-muted);
}

.group h3 {
  font-family: var(--font-display);
  font-size: 1.1rem;
  font-weight: 700;
  line-height: 1.3;
  color: var(--color-text-strong);
}

.chips {
  list-style: none;
  display: flex;
  flex-wrap: wrap;
  gap: 0.4rem;
  margin-top: 0.25rem;
}

.chips li {
  padding: 0.25rem 0.65rem;
  border-radius: 999px;
  font-size: 0.82rem;
  color: var(--color-text-strong);
  background-color: var(--color-chip);
}

@media (max-width: 900px) {
  .groups {
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 1.25rem;
  }
}

@media (max-width: 520px) {
  .groups {
    grid-template-columns: 1fr;
  }
}
</style>

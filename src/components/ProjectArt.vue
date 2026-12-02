<template>
  <!--
    Small UI illustration of what a project does (no screenshots can be shown).
    Drawn in the card's palette (--a, --b); it animates while `active` (its card is hovered).
  -->
  <svg
    class="art"
    :class="{ on: active }"
    viewBox="0 0 240 120"
    preserveAspectRatio="xMidYMid meet"
    aria-hidden="true"
  >
    <!-- Voice dictation turned into a report -->
    <g v-if="type === 'dictation'">
      <rect
        v-for="(h, i) in WAVE"
        :key="i"
        class="fill-a bar"
        :x="18 + i * 8"
        :y="60 - h / 2"
        width="4"
        :height="h"
        rx="2"
        :style="{ '--i': i }"
      />
      <path class="stroke-c" d="M122 60h18m-6-6 6 6-6 6" />
      <rect class="paper" x="152" y="20" width="66" height="80" rx="8" />
      <rect class="fill-a" x="162" y="32" width="40" height="5" rx="2.5" />
      <rect class="fill-d" x="162" y="45" width="46" height="4" rx="2" />
      <rect class="fill-d" x="162" y="55" width="38" height="4" rx="2" />
      <rect class="fill-d" x="162" y="65" width="44" height="4" rx="2" />
      <rect class="fill-b" x="182" y="80" width="26" height="10" rx="5" />
    </g>

    <!-- Document with highlighted passage and its sources -->
    <g v-else-if="type === 'citations'">
      <rect class="paper" x="24" y="14" width="108" height="92" rx="8" />
      <rect class="fill-mark mark" x="34" y="49" width="88" height="12" rx="3" />
      <rect class="fill-d" x="38" y="28" width="80" height="4" rx="2" />
      <rect class="fill-d" x="38" y="40" width="68" height="4" rx="2" />
      <rect class="fill-a" x="38" y="53" width="76" height="4" rx="2" />
      <rect class="fill-d" x="38" y="68" width="62" height="4" rx="2" />
      <rect class="fill-d" x="38" y="80" width="74" height="4" rx="2" />
      <path class="stroke-c wire" d="M124 55 C138 55 138 41 150 41 M124 55 C138 55 138 75 150 75" />
      <rect class="paper" x="150" y="30" width="66" height="22" rx="6" />
      <rect class="fill-b" x="157" y="37" width="12" height="8" rx="2" />
      <rect class="fill-d" x="174" y="39" width="34" height="4" rx="2" />
      <rect class="paper" x="150" y="64" width="66" height="22" rx="6" />
      <rect class="fill-a" x="157" y="71" width="12" height="8" rx="2" />
      <rect class="fill-d" x="174" y="73" width="28" height="4" rx="2" />
    </g>

    <!-- Incoming call that ends up as a booked appointment -->
    <g v-else-if="type === 'call'">
      <circle class="ring" cx="78" cy="60" r="44" style="--i: 2" />
      <circle class="ring" cx="78" cy="60" r="32" style="--i: 1" />
      <circle class="ring" cx="78" cy="60" r="21" style="--i: 0" />
      <circle class="fill-a" cx="78" cy="60" r="14" />
      <rect class="fill-white" x="71" y="55" width="3" height="10" rx="1.5" />
      <rect class="fill-white" x="76.5" y="51" width="3" height="18" rx="1.5" />
      <rect class="fill-white" x="82" y="55" width="3" height="10" rx="1.5" />
      <path class="stroke-c" d="M130 60h16m-6-6 6 6-6 6" />
      <rect class="paper" x="158" y="28" width="60" height="64" rx="8" />
      <path class="fill-a" d="M158 36a8 8 0 0 1 8-8h44a8 8 0 0 1 8 8v8h-60z" />
      <rect class="fill-d" x="166" y="52" width="10" height="10" rx="2" />
      <rect class="fill-d" x="183" y="52" width="10" height="10" rx="2" />
      <rect class="fill-d" x="200" y="52" width="10" height="10" rx="2" />
      <rect class="fill-d" x="166" y="70" width="10" height="10" rx="2" />
      <rect class="fill-b booked" x="183" y="70" width="10" height="10" rx="2" />
      <rect class="fill-d" x="200" y="70" width="10" height="10" rx="2" />
    </g>

    <!-- Chatbot conversation, the bot is typing -->
    <g v-else-if="type === 'chat'">
      <rect class="fill-d" x="22" y="16" width="112" height="24" rx="12" />
      <rect class="fill-c-soft" x="34" y="26" width="72" height="4" rx="2" />
      <rect class="fill-a" x="106" y="48" width="112" height="24" rx="12" />
      <rect class="fill-white-soft" x="118" y="58" width="80" height="4" rx="2" />
      <rect class="fill-d" x="22" y="80" width="58" height="24" rx="12" />
      <circle class="fill-c dot" cx="39" cy="92" r="3.2" style="--i: 0" />
      <circle class="fill-c dot" cx="51" cy="92" r="3.2" style="--i: 1" />
      <circle class="fill-c dot" cx="63" cy="92" r="3.2" style="--i: 2" />
    </g>

    <!-- Automation: trigger → message → bot → calendar -->
    <g v-else-if="type === 'flow'">
      <path class="stroke-c wire flowing" d="M46 60H80M120 60H146M174 60H190" />
      <circle class="fill-b" cx="32" cy="60" r="14" />
      <rect class="paper" x="80" y="40" width="40" height="40" rx="10" />
      <rect class="fill-a" x="90" y="52" width="20" height="4" rx="2" />
      <rect class="fill-d" x="90" y="61" width="14" height="4" rx="2" />
      <circle class="fill-a" cx="160" cy="60" r="14" />
      <rect class="fill-white" x="154" y="57" width="12" height="6" rx="3" />
      <rect class="paper" x="190" y="44" width="32" height="32" rx="8" />
      <path class="fill-c" d="M190 52a8 8 0 0 1 8-8h16a8 8 0 0 1 8 8v2h-32z" />
      <rect class="fill-b" x="200" y="62" width="12" height="8" rx="2" />
    </g>

    <!-- AI-generated text being written -->
    <g v-else-if="type === 'generate'">
      <rect class="paper" x="22" y="16" width="196" height="88" rx="10" />
      <path class="fill-a spark" d="M44 28 47 37 56 40 47 43 44 52 41 43 32 40 41 37Z" />
      <rect class="fill-c line" x="66" y="30" width="130" height="5" rx="2.5" style="--i: 0" />
      <rect class="fill-d line" x="66" y="44" width="112" height="5" rx="2.5" style="--i: 1" />
      <rect class="fill-d line" x="66" y="58" width="124" height="5" rx="2.5" style="--i: 2" />
      <rect class="fill-d line" x="66" y="72" width="78" height="5" rx="2.5" style="--i: 3" />
      <rect class="fill-a cursor" x="150" y="69" width="3" height="11" rx="1.5" />
    </g>

    <!-- Databases synced through a backend service -->
    <g v-else-if="type === 'database'">
      <g v-for="cx in [50, 190]" :key="cx">
        <rect class="fill-c" :x="cx - 20" y="38" width="40" height="46" />
        <ellipse class="fill-c" :cx="cx" cy="84" rx="20" ry="7" />
        <ellipse class="ring-line" :cx="cx" cy="61" rx="20" ry="7" />
        <ellipse class="fill-d" :cx="cx" cy="38" rx="20" ry="7" />
      </g>
      <path class="stroke-c wire" d="M72 60H100M140 60H168" />
      <circle class="fill-b packet" cx="76" cy="60" r="3.5" />
      <circle class="fill-b packet reverse" cx="164" cy="60" r="3.5" />
      <rect class="fill-a" x="100" y="36" width="40" height="48" rx="8" />
      <rect class="fill-white-soft" x="109" y="47" width="22" height="4" rx="2" />
      <rect class="fill-white-soft" x="109" y="58" width="22" height="4" rx="2" />
      <rect class="fill-white-soft" x="109" y="69" width="22" height="4" rx="2" />
    </g>

    <!-- Web app interface -->
    <g v-else-if="type === 'wireframe'">
      <rect class="paper" x="22" y="12" width="196" height="96" rx="10" />
      <path class="fill-d" d="M22 22a10 10 0 0 1 10-10h176a10 10 0 0 1 10 10v6H22z" />
      <circle class="fill-c" cx="34" cy="20" r="2.5" />
      <circle class="fill-c" cx="42" cy="20" r="2.5" />
      <circle class="fill-c" cx="50" cy="20" r="2.5" />
      <rect class="fill-d" x="30" y="36" width="36" height="64" rx="5" />
      <rect class="fill-a" x="74" y="36" width="92" height="7" rx="3.5" />
      <rect class="fill-c tile-a" x="74" y="52" width="42" height="48" rx="6" style="--i: 0" />
      <rect class="fill-b tile-a" x="122" y="52" width="42" height="48" rx="6" style="--i: 1" />
      <rect class="fill-d tile-a" x="170" y="52" width="40" height="48" rx="6" style="--i: 2" />
    </g>
  </svg>
</template>

<script setup>
defineProps({
  // dictation | citations | call | chat | flow | generate | database | wireframe
  type: { type: String, required: true },
  // Plays the animations (the card passes its hover/focus state)
  active: { type: Boolean, default: false },
})

// Waveform bar heights for the dictation illustration
const WAVE = [14, 28, 46, 24, 58, 36, 20, 50, 30, 42, 18, 10]
</script>

<style scoped>
/* --a (main) and --b (contrast) come from the card (src/data/artPalettes.js) */
.art {
  /* Tints mixed with slate, not white: sober rather than pastel */
  --c: color-mix(in srgb, var(--a) 60%, #64748b); /* muted */
  --d: color-mix(in srgb, var(--a) 12%, #dfe4ec); /* light, greyish */
  width: 100%;
  height: 100%;
}

.paper {
  fill: #fff;
  stroke: #cbd2dc;
  stroke-width: 1;
}

.fill-a {
  fill: var(--a);
}

.fill-b {
  fill: var(--b);
}

.fill-c {
  fill: var(--c);
}

.fill-d {
  fill: var(--d);
}

.fill-c-soft {
  fill: color-mix(in srgb, var(--c) 55%, transparent);
}

.fill-white {
  fill: #fff;
}

.fill-white-soft {
  fill: rgba(255, 255, 255, 0.7);
}

.fill-mark {
  fill: color-mix(in srgb, var(--b) 18%, transparent);
}

.stroke-c,
.ring-line {
  fill: none;
  stroke: var(--c);
  stroke-width: 2;
  stroke-linecap: round;
  stroke-linejoin: round;
}

.ring-line {
  stroke: color-mix(in srgb, var(--a) 35%, transparent);
  stroke-width: 1.2;
}

.wire {
  stroke-dasharray: 4 5;
}

.ring {
  fill: none;
  stroke: var(--c);
  stroke-width: 1.5;
  opacity: calc(0.6 - var(--i) * 0.18);
}

/* Shapes that scale or move do it around their own box */
.bar,
.ring,
.dot,
.line,
.mark,
.tile-a,
.spark,
.booked {
  transform-box: fill-box;
  transform-origin: center;
}

.line,
.mark {
  transform-origin: left center;
}

/* ===== Animations while active ===== */
.art.on .bar {
  animation: wave 0.9s ease-in-out infinite;
  animation-delay: calc(var(--i) * -0.08s);
}

@keyframes wave {
  50% {
    transform: scaleY(0.45);
  }
}

.mark {
  transform: scaleX(0.15);
  transition: transform 0.6s ease;
}

.art.on .mark {
  transform: scaleX(1);
}

.art.on .wire {
  animation: dash 0.8s linear infinite;
}

@keyframes dash {
  to {
    stroke-dashoffset: -18;
  }
}

.art.on .ring {
  animation: ring 1.6s ease-out infinite;
  animation-delay: calc(var(--i) * 0.2s);
}

@keyframes ring {
  0% {
    transform: scale(0.85);
  }
  60% {
    transform: scale(1.08);
    opacity: 0.1;
  }
  100% {
    transform: scale(1.1);
    opacity: 0;
  }
}

.art.on .booked {
  animation: pop 1.6s ease infinite;
}

@keyframes pop {
  50% {
    transform: scale(1.35);
  }
}

.art.on .dot {
  animation: bounce 0.9s ease-in-out infinite;
  animation-delay: calc(var(--i) * 0.15s);
}

@keyframes bounce {
  30% {
    transform: translateY(-4px);
  }
  60% {
    transform: none;
  }
}

.art.on .line {
  animation: write 1.8s ease both infinite;
  animation-delay: calc(var(--i) * 0.18s);
}

@keyframes write {
  0% {
    transform: scaleX(0);
  }
  45%,
  100% {
    transform: scaleX(1);
  }
}

.art.on .spark {
  animation: spin 1.8s ease-in-out infinite;
}

@keyframes spin {
  50% {
    transform: rotate(45deg) scale(1.15);
  }
}

.art.on .cursor {
  animation: blink 0.8s steps(1) infinite;
}

@keyframes blink {
  50% {
    opacity: 0;
  }
}

.art.on .packet {
  animation: travel 1.2s ease-in-out infinite;
}

.art.on .packet.reverse {
  animation-name: travel-back;
}

@keyframes travel {
  to {
    transform: translateX(20px);
  }
}

@keyframes travel-back {
  to {
    transform: translateX(-20px);
  }
}

.tile-a {
  transition: transform 0.3s ease;
  transition-delay: calc(var(--i) * 60ms);
}

.art.on .tile-a {
  transform: translateY(-4px);
}

@media (prefers-reduced-motion: reduce) {
  .art * {
    animation: none !important;
    transition: none !important;
  }
}
</style>

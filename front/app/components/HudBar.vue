<template>
  <div class="hud-bar" :class="{ 'hud-bar--panning': isPanning }">
    <div class="hud-status" aria-live="polite">
      <span>{{ foundCount }} / {{ totalCount }}</span>
      <strong>артефактов</strong>
    </div>
    <button class="hud-button" type="button" @click="$emit('recenter')">
      Центр
    </button>
  </div>
</template>

<script setup>
defineProps({
  foundCount: {
    type: Number,
    required: true,
  },
  totalCount: {
    type: Number,
    required: true,
  },
  isMobile: {
    type: Boolean,
    default: false,
  },
  isPanning: {
    type: Boolean,
    default: false,
  },
})

defineEmits(['recenter'])
</script>

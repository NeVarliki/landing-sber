<template>
  <article
    class="artifact"
    :class="[
      `artifact--${item.type}`,
      `artifact--${item.variant}`,
      { 'artifact--found': isFound, 'artifact--active': isActive },
    ]"
    :style="artifactStyle"
    data-artifact
    tabindex="0"
    role="button"
    @mousedown="$emit('start-drag', $event, item.id)"
    @touchstart="$emit('start-drag', $event, item.id)"
    @click="$emit('activate', item.id)"
    @keydown.enter.prevent="$emit('activate', item.id)"
    @keydown.space.prevent="$emit('activate', item.id)"
  >
    <template v-if="item.type === 'video-card'">
      <div class="artifact-video__screen">
        <div class="artifact-video__noise"></div>
        <button class="artifact-video__play" type="button" aria-label="Play">
          <span></span>
        </button>
      </div>
      <div class="artifact-caption artifact-caption--floating">
        <strong>{{ item.title }}</strong>
        <span>{{ item.caption }}</span>
      </div>
    </template>

    <template v-else-if="item.type === 'stack-card'">
      <div class="stack-card__item stack-card__item--one"></div>
      <div class="stack-card__item stack-card__item--two"></div>
      <div class="stack-card__item stack-card__item--three">
        <strong>{{ item.title }}</strong>
        <span>{{ item.caption }}</span>
      </div>
    </template>

    <template v-else-if="item.type === 'service-card'">
      <div class="service-card__glow"></div>
      <div class="service-card__icon">{{ item.title.slice(0, 1) }}</div>
      <strong>{{ item.title }}</strong>
      <span>{{ item.caption }}</span>
      <div class="service-card__actions">
        <span>Case</span>
        <span>Chat</span>
      </div>
    </template>

    <template v-else-if="item.type === 'button-card'">
      <div class="button-card__surface">
        <strong>{{ item.title }}</strong>
      </div>
      <span class="button-card__caption">{{ item.caption }}</span>
    </template>

    <template v-else-if="item.type === 'text-chip'">
      <strong>{{ item.title }}</strong>
      <span>{{ item.caption }}</span>
    </template>

    <template v-else>
      <div class="image-card__visual" :class="`image-card__visual--${item.shape || 'card'}`">
        <img
          v-if="item.image"
          :src="item.image"
          :alt="item.title || ''"
          class="image-card__img"
          loading="lazy"
          decoding="async"
          draggable="false"
        />
      </div>
      <div v-if="false" class="artifact-caption">
        <strong>{{ item.title }}</strong>
        <span>{{ item.caption }}</span>
      </div>
    </template>
  </article>
</template>

<script setup>
import { computed } from 'vue'

const props = defineProps({
  item: {
    type: Object,
    required: true,
  },
  isMobile: {
    type: Boolean,
    default: false,
  },
  isFound: {
    type: Boolean,
    default: false,
  },
  isActive: {
    type: Boolean,
    default: false,
  },
})

defineEmits(['start-drag', 'activate'])

const artifactStyle = computed(() => {
  const scale = props.item.type === 'image-card'
    ? (props.isMobile ? 0.52 : 0.9)
    : 1

  return {
    left: `${props.item.x}px`,
    top: `${props.item.y}px`,
    width: `${Math.round(props.item.width * scale)}px`,
    height: `${Math.round(props.item.height * scale)}px`,
    '--artifact-rotation': `${props.item.rotation || 0}deg`,
    zIndex: props.item.zIndex || 5,
  }
})
</script>

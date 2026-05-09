<template>
  <main class="board-shell">
    <section
      ref="viewportRef"
      class="canvas-viewport"
      :class="{ 'is-dragging-canvas': isDraggingCanvas, 'is-mobile': isMobile }"
      aria-label="Интерактивная доска дизайн-артефактов"
      @mousedown="handleCanvasMouseDown"
    >
      <div class="canvas-surface" :style="surfaceStyle">
        <div class="center-brand" aria-label="Хаб Нижний Новгород">
          <img
            src="/image/board-center-logo.png"
            alt="Хаб Нижний Новгород"
            class="center-brand__logo"
            loading="eager"
            decoding="async"
          />
        </div>

        <div
          v-for="tag in renderedCursorTags"
          :key="tag.name"
          class="cursor-tag"
          :class="{ 'cursor-tag--float': tag.float }"
          :style="tag.style"
        >
          <span>{{ tag.name }}</span>
        </div>

        <ArtifactItem
          v-for="item in renderedItems"
          :key="item.id"
          :item="item"
          :is-mobile="isMobile"
          :is-found="foundIds.has(item.id)"
          :is-active="activeItemId === item.id"
          @start-drag="handleArtifactDragStart"
          @activate="markFound"
        />
      </div>
    </section>

    <HudBar
      :found-count="foundIds.size"
      :total-count="items.length"
      :is-mobile="isMobile"
      :is-panning="isDraggingCanvas || isTwoFingerPanning"
      @recenter="centerViewport"
    />
  </main>
</template>

<script setup>
import { computed, nextTick, onBeforeUnmount, onMounted, ref } from 'vue'
import ArtifactItem from './ArtifactItem.vue'
import HudBar from './HudBar.vue'
import {
  BOARD_SIZE_DESKTOP,
  BOARD_SIZE_MOBILE,
  artifacts,
  cursorTags,
} from '../data/artifacts'

const STORAGE_KEY = 'vue-sber-design-found-artifacts'
const MOBILE_BREAKPOINT = 768

const viewportRef = ref(null)
const isMobile = ref(false)
const isDraggingCanvas = ref(false)
const isTwoFingerPanning = ref(false)
const activeItemId = ref(null)
const items = ref(artifacts.map((item) => ({ ...item })))
const foundIds = ref(loadFoundIds())

let canvasStart = { x: 0, y: 0, scrollLeft: 0, scrollTop: 0 }
let itemStart = { x: 0, y: 0, offsetX: 0, offsetY: 0, moved: false }
let touchPanStart = { x: 0, y: 0, scrollLeft: 0, scrollTop: 0 }

const boardSize = computed(() => (isMobile.value ? BOARD_SIZE_MOBILE : BOARD_SIZE_DESKTOP))

const surfaceStyle = computed(() => ({
  width: `${boardSize.value}px`,
  height: `${boardSize.value}px`,
}))

const renderedItems = computed(() =>
  items.value.map((item) => ({
    ...item,
    x: isMobile.value && Number.isFinite(item.mobileX) ? item.mobileX : item.x,
    y: isMobile.value && Number.isFinite(item.mobileY) ? item.mobileY : item.y,
  })),
)

const renderedCursorTags = computed(() =>
  cursorTags.map((tag) => {
    const x = isMobile.value && Number.isFinite(tag.mobileX) ? tag.mobileX : tag.x
    const y = isMobile.value && Number.isFinite(tag.mobileY) ? tag.mobileY : tag.y

    return {
      ...tag,
      style: {
        left: `${x}px`,
        top: `${y}px`,
        '--cursor-color': tag.color,
        '--cursor-text': tag.textColor || '#fff',
        '--cursor-delay': tag.delay || '0s',
        zIndex: tag.zIndex || 3,
      },
    }
  }),
)

function loadFoundIds() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    return new Set(raw ? JSON.parse(raw) : [])
  } catch {
    return new Set()
  }
}

function persistFoundIds() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify([...foundIds.value]))
}

function markFound(id) {
  if (foundIds.value.has(id)) return
  foundIds.value = new Set([...foundIds.value, id])
  persistFoundIds()
}

function updateIsMobile() {
  isMobile.value = window.innerWidth <= MOBILE_BREAKPOINT
}

function centerViewport() {
  const viewport = viewportRef.value
  if (!viewport) return

  const target = boardSize.value / 2
  viewport.scrollLeft = Math.max(0, target - viewport.clientWidth / 2)
  viewport.scrollTop = Math.max(0, target - viewport.clientHeight / 2)
}

function handleResize() {
  const wasMobile = isMobile.value
  updateIsMobile()
  if (wasMobile !== isMobile.value) {
    nextTick(centerViewport)
  }
}

function handleCanvasMouseDown(event) {
  if (event.button !== 0 || activeItemId.value) return
  if (event.target.closest('[data-artifact]')) return

  const viewport = viewportRef.value
  if (!viewport) return

  isDraggingCanvas.value = true
  canvasStart = {
    x: event.clientX,
    y: event.clientY,
    scrollLeft: viewport.scrollLeft,
    scrollTop: viewport.scrollTop,
  }
}

function handleWindowMouseMove(event) {
  if (activeItemId.value) {
    moveActiveItem(event.clientX, event.clientY)
    return
  }

  if (!isDraggingCanvas.value || !viewportRef.value) return
  const deltaX = canvasStart.x - event.clientX
  const deltaY = canvasStart.y - event.clientY
  viewportRef.value.scrollLeft = canvasStart.scrollLeft + deltaX
  viewportRef.value.scrollTop = canvasStart.scrollTop + deltaY
}

function stopAllMouseDrag() {
  isDraggingCanvas.value = false
  activeItemId.value = null
}

function handleWheel(event) {
  if (!viewportRef.value || activeItemId.value) return

  event.preventDefault()
  viewportRef.value.scrollLeft += event.deltaX
  viewportRef.value.scrollTop += event.deltaY
}

function handleArtifactDragStart(event, id) {
  const isTouch = event.type === 'touchstart'
  const point = isTouch ? event.touches[0] : event
  if (!point) return

  if (isTouch && isMobile.value) {
    markFound(id)
    return
  }

  event.preventDefault()
  event.stopPropagation()
  markFound(id)

  const item = items.value.find((candidate) => candidate.id === id)
  if (!item) return

  const boardPoint = getBoardPoint(point.clientX, point.clientY)
  const itemX = getRenderedItemX(item)
  const itemY = getRenderedItemY(item)

  activeItemId.value = id
  itemStart = {
    x: boardPoint.x,
    y: boardPoint.y,
    offsetX: boardPoint.x - itemX,
    offsetY: boardPoint.y - itemY,
    moved: false,
  }
}

function moveActiveItem(clientX, clientY) {
  const id = activeItemId.value
  if (!id) return

  const item = items.value.find((candidate) => candidate.id === id)
  if (!item) return

  const boardPoint = getBoardPoint(clientX, clientY)
  const nextX = clamp(boardPoint.x - itemStart.offsetX, -120, boardSize.value - 80)
  const nextY = clamp(boardPoint.y - itemStart.offsetY, -120, boardSize.value - 80)

  if (isMobile.value) {
    item.mobileX = nextX
    item.mobileY = nextY
  } else {
    item.x = nextX
    item.y = nextY
  }

  if (Math.abs(boardPoint.x - itemStart.x) > 4 || Math.abs(boardPoint.y - itemStart.y) > 4) {
    itemStart.moved = true
  }
}

function getRenderedItemX(item) {
  return isMobile.value && Number.isFinite(item.mobileX) ? item.mobileX : item.x
}

function getRenderedItemY(item) {
  return isMobile.value && Number.isFinite(item.mobileY) ? item.mobileY : item.y
}

function getBoardPoint(clientX, clientY) {
  const viewport = viewportRef.value
  const rect = viewport?.getBoundingClientRect()

  return {
    x: clientX - (rect?.left || 0) + (viewport?.scrollLeft || 0),
    y: clientY - (rect?.top || 0) + (viewport?.scrollTop || 0),
  }
}

function handleWindowTouchMove(event) {
  if (activeItemId.value && event.touches.length === 1) {
    event.preventDefault()
    const point = event.touches[0]
    moveActiveItem(point.clientX, point.clientY)
  }
}

function stopTouchItemDrag() {
  activeItemId.value = null
}

function handleViewportTouchStart(event) {
  if (event.touches.length !== 2 || !viewportRef.value) return

  const midpoint = getTouchMidpoint(event.touches)
  isTwoFingerPanning.value = true
  touchPanStart = {
    x: midpoint.x,
    y: midpoint.y,
    scrollLeft: viewportRef.value.scrollLeft,
    scrollTop: viewportRef.value.scrollTop,
  }
}

function handleViewportTouchMove(event) {
  if (event.touches.length !== 2 || !viewportRef.value) {
    if (event.touches.length < 2) isTwoFingerPanning.value = false
    return
  }

  event.preventDefault()
  const midpoint = getTouchMidpoint(event.touches)
  viewportRef.value.scrollLeft = touchPanStart.scrollLeft + touchPanStart.x - midpoint.x
  viewportRef.value.scrollTop = touchPanStart.scrollTop + touchPanStart.y - midpoint.y
}

function handleViewportTouchEnd(event) {
  if (event.touches.length < 2) {
    isTwoFingerPanning.value = false
  }
}

function getTouchMidpoint(touches) {
  const first = touches[0]
  const second = touches[1]
  return {
    x: (first.clientX + second.clientX) / 2,
    y: (first.clientY + second.clientY) / 2,
  }
}

function clamp(value, min, max) {
  return Math.min(max, Math.max(min, value))
}

onMounted(() => {
  updateIsMobile()
  nextTick(centerViewport)

  const viewport = viewportRef.value
  viewport?.addEventListener('wheel', handleWheel, { passive: false })
  viewport?.addEventListener('touchstart', handleViewportTouchStart, { passive: true })
  viewport?.addEventListener('touchmove', handleViewportTouchMove, { passive: false })
  viewport?.addEventListener('touchend', handleViewportTouchEnd, { passive: true })
  viewport?.addEventListener('touchcancel', handleViewportTouchEnd, { passive: true })

  window.addEventListener('resize', handleResize)
  window.addEventListener('mousemove', handleWindowMouseMove)
  window.addEventListener('mouseup', stopAllMouseDrag)
  window.addEventListener('touchmove', handleWindowTouchMove, { passive: false })
  window.addEventListener('touchend', stopTouchItemDrag)
  window.addEventListener('touchcancel', stopTouchItemDrag)
})

onBeforeUnmount(() => {
  const viewport = viewportRef.value
  viewport?.removeEventListener('wheel', handleWheel)
  viewport?.removeEventListener('touchstart', handleViewportTouchStart)
  viewport?.removeEventListener('touchmove', handleViewportTouchMove)
  viewport?.removeEventListener('touchend', handleViewportTouchEnd)
  viewport?.removeEventListener('touchcancel', handleViewportTouchEnd)

  window.removeEventListener('resize', handleResize)
  window.removeEventListener('mousemove', handleWindowMouseMove)
  window.removeEventListener('mouseup', stopAllMouseDrag)
  window.removeEventListener('touchmove', handleWindowTouchMove)
  window.removeEventListener('touchend', stopTouchItemDrag)
  window.removeEventListener('touchcancel', stopTouchItemDrag)
})
</script>

<style scoped src="../assets/canvas-board.css"></style>

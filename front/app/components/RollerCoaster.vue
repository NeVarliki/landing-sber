<script setup lang="ts">
import { gsap } from 'gsap'
import { computed, onMounted, onUnmounted, useTemplateRef } from 'vue'

const props = defineProps<{
    text: string
    linesCount: number
}>()

const drum = useTemplateRef<HTMLElement>('drum')
const lines = useTemplateRef<HTMLElement[]>('lines')
const textSamples = useTemplateRef<HTMLElement[]>('textSamples')
const sineRunner = useTemplateRef<HTMLElement>('sineRunner')
const sineLetters = useTemplateRef<HTMLElement[]>('sineLetters')

const lineIndexes = computed(() => Array.from({ length: props.linesCount }, (_, i) => i))
const sineChars = computed(() => [...props.text])

let animation: gsap.core.Tween | undefined
let sineAnimation: gsap.core.Tween | undefined
let resizeObserver: ResizeObserver | undefined

onMounted(() => {
    const items = lines.value ?? []
    const samples = textSamples.value ?? []
    const letters = sineLetters.value ?? []
    const count = items.length

    if (!drum.value || count === 0) {
        return
    }

    const state = { angle: 0 }
    const sineState = { progress: 0 }
    const step = 360 / count
    const wrapAngle = gsap.utils.wrap(-180, 180)
    let radius = 120
    let runnerAmplitude = 0

    gsap.set(items, {
        position: 'absolute',
        left: '50%',
        top: '50%',
        xPercent: -50,
        yPercent: -50,
        transformOrigin: '50% 50%',
        scale: 1,
    })

    if (sineRunner.value) {
        gsap.set(sineRunner.value, {
            position: 'absolute',
            left: 0,
            right: 0,
            top: '50%',
            yPercent: -50,
            zIndex: 1300,
        })
    }

    gsap.set(letters, {
        display: 'inline-block',
        willChange: 'transform',
    })

    const updateSize = () => {
        if (!drum.value) {
            return
        }

        const { width, height } = drum.value.getBoundingClientRect()
        const sample = samples[0]

        if (width === 0 || height === 0 || !sample) {
            return
        }

        drum.value.style.setProperty('--roller-font-size', '120px')

        const textWidth = sample.scrollWidth
        const widthLimitedSize = textWidth > 0 ? 120 * Math.min(1, width * 0.92 / textWidth) : 120
        const heightLimitedSize = Math.max(18, height * 0.16)
        const fontSize = Math.max(18, Math.min(widthLimitedSize, heightLimitedSize, 120))

        drum.value.style.setProperty('--roller-font-size', `${fontSize}px`)
        radius = Math.max(fontSize * 1.15, height * 0.31)

        if (sineRunner.value) {
            const runnerHeight = sineRunner.value.getBoundingClientRect().height

            drum.value.style.setProperty('--sine-runner-font-size', `${Math.max(16, fontSize * 0.42)}px`)
            runnerAmplitude = Math.max(0, (height - runnerHeight) / 2)
        }
    }

    const render = () => {
        items.forEach((item, index) => {
            const angle = wrapAngle(index * step + state.angle)
            const radians = angle * Math.PI / 180
            const y = Math.sin(radians) * radius
            const z = Math.cos(radians) * radius
            const frontRatio = (z + radius) / (radius * 2)
            const visibleRatio = Math.max(0, z / radius)

            gsap.set(item, {
                y,
                rotationX: 0,
                autoAlpha: z > 0 ? gsap.utils.interpolate(0.18, 1, visibleRatio) : 0,
                filter: `blur(${gsap.utils.interpolate(2.2, 0, visibleRatio)}px)`,
                zIndex: Math.round(frontRatio * 1000),
                '--line-backdrop-opacity': gsap.utils.interpolate(0.45, 0.82, visibleRatio),
            })
        })
    }

    const renderSineRunner = () => {
        if (!sineRunner.value) {
            return
        }

        gsap.set(sineRunner.value, { x: 0, y: 0 })

        letters.forEach((letter, index) => {
            const phase = sineState.progress * Math.PI * 4 - index * 0.48
            const y = Math.sin(phase) * runnerAmplitude

            gsap.set(letter, { y })
        })
    }

    updateSize()
    render()
    renderSineRunner()

    resizeObserver = new ResizeObserver(() => {
        updateSize()
        render()
        renderSineRunner()
    })

    resizeObserver.observe(drum.value)

    animation = gsap.to(state, {
        angle: `-=${step}`,
        duration: 1.15,
        ease: 'none',
        repeat: -1,
        onUpdate: render,
    })

    sineAnimation = gsap.to(sineState, {
        progress: 1,
        duration: 5.2,
        ease: 'none',
        repeat: -1,
        onRepeat: () => {
            sineState.progress = 0
        },
        onUpdate: renderSineRunner,
    })
})

onUnmounted(() => {
    animation?.kill()
    sineAnimation?.kill()
    resizeObserver?.disconnect()
})
</script>

<template>
    <div ref="drum" class="roller-coaster">
        <div
            v-for="index in lineIndexes"
            :key="index"
            ref="lines"
            class="roller-coaster__line"
        >
            <span ref="textSamples" class="roller-coaster__text">{{ text }}</span>
        </div>
        <div ref="sineRunner" class="roller-coaster__sine-runner">
            <span
                v-for="(char, index) in sineChars"
                :key="`${char}-${index}`"
                ref="sineLetters"
                class="roller-coaster__sine-letter"
            >
                {{ char === ' ' ? '\u00A0' : char }}
            </span>
        </div>
    </div>
</template>

<style scoped>
.roller-coaster {
    position: relative;
    width: 100%;
    height: min(100dvh, clamp(320px, 72vw, 900px));
    max-width: 100%;
    max-height: min(100%, 100dvh);
    margin: 0 auto;
    overflow: hidden;
    background: #030303;
    isolation: isolate;
    --roller-font-size: clamp(2rem, 8vw, 7.5rem);
    --sine-runner-font-size: clamp(1rem, 3vw, 3rem);
}

/* .roller-coaster::before,
.roller-coaster::after {
    content: '';
    position: absolute;
    inset: 0;
    z-index: 1200;
    pointer-events: none;
} */

/* .roller-coaster::before {
    background:
        linear-gradient(180deg, #030303 0%, transparent 22%, transparent 78%, #030303 100%),
        linear-gradient(90deg, #030303 0%, transparent 12%, transparent 88%, #030303 100%);
} */

.roller-coaster::after {
    background: radial-gradient(ellipse at center, transparent 0 42%, rgba(0, 0, 0, 0.36) 78%, rgba(0, 0, 0, 0.72) 100%);
    mix-blend-mode: multiply;
}

.roller-coaster__line {
    width: max-content;
    max-width: 100%;
    font-size: var(--roller-font-size);
    font-weight: 800;
    line-height: 0.88;
    letter-spacing: 0;
    text-transform: uppercase;
    white-space: nowrap;
    will-change: transform, opacity, filter;
    backface-visibility: hidden;
    --line-backdrop-opacity: 0.65;
    background-color: black;
}

.roller-coaster__text {
    display: inline-block;
    padding: 0 0.08em;
    color: #fff;
    /* background:
        linear-gradient(
            180deg,
            transparent 0%,
            rgba(3, 3, 3, var(--line-backdrop-opacity)) 18%,
            rgba(3, 3, 3, var(--line-backdrop-opacity)) 82%,
            transparent 100%
        ); */
    box-shadow:
        0 0.02em 0 rgba(3, 3, 3, 0.35),
        0 -0.02em 0 rgba(3, 3, 3, 0.25);
    text-shadow: 0 0 18px rgba(255, 255, 255, 0.18);
}

.roller-coaster__sine-runner {
    display: flex;
    width: 100%;
    max-width: 100%;
    justify-content: space-between;
    align-items: center;
    padding: 0.08em 0.18em;
    /* color: #030303; */
    /* background: #fff; */
    font-size: var(--sine-runner-font-size);
    font-weight: 900;
    line-height: 0.95;
    letter-spacing: 0;
    text-transform: uppercase;
    white-space: nowrap;
    will-change: transform;
    box-sizing: border-box;
    pointer-events: none;
    mix-blend-mode: screen;
}

.roller-coaster__sine-letter {
    flex: 0 1 auto;
    min-width: 0;
    display: inline-block;
    will-change: transform;
}
</style>

<script setup lang="ts">
import { computed, ref } from 'vue'

type RoleCard = {
  key: 'newcomer' | 'partner' | 'employee'
  title: string
  text: string
  image: string
  imageClass: string
  alt: string
}

const toAsset = (path: string) => encodeURI(path)

const cards: RoleCard[] = [
  {
    key: 'newcomer',
    title: 'Я - Новый сотрудник',
    text: 'Я хочу заранее узнать все необходимое для процесса адаптации и уверенно начать работу',
    image: toAsset('/image/image 9.png'),
    imageClass: 'h-[218px] sm:h-[228px]',
    alt: 'Новый сотрудник с рюкзаком',
  },
  {
    key: 'partner',
    title: 'Я - Партнер',
    text: 'Я хочу видеть все про работу центра, отзывы и прямые контакты',
    image: toAsset('/image/image 11.png'),
    imageClass: 'h-[244px] sm:h-[252px]',
    alt: 'Партнер с портфелем',
  },
  {
    key: 'employee',
    title: 'Я - Сотрудник Сбера',
    text: 'Я хочу увидеть все возможности центра, а также комфортно и быстро выстраивать свой график работы',
    image: toAsset('/image/image 10.png'),
    imageClass: 'h-[196px] sm:h-[206px]',
    alt: 'Сотрудник за рабочим столом',
  },
]

const activeIndex = ref(1)
const slideDirection = ref<'next' | 'prev'>('next')
const emit = defineEmits<{
  (event: 'select-config', role: RoleCard['key']): void
}>()
const previousCard = computed<RoleCard>(() => cards[(activeIndex.value - 1 + cards.length) % cards.length] as RoleCard)
const activeCard = computed<RoleCard>(() => cards[activeIndex.value] as RoleCard)
const nextCard = computed<RoleCard>(() => cards[(activeIndex.value + 1) % cards.length] as RoleCard)

const activeCardTransition = computed(() => {
  if (slideDirection.value === 'next') {
    return {
      enterActive: 'transition-all duration-300 ease-out',
      enterFrom: 'translate-x-8 opacity-0',
      enterTo: 'translate-x-0 opacity-100',
      leaveActive: 'transition-all duration-300 ease-in',
      leaveFrom: 'translate-x-0 opacity-100',
      leaveTo: '-translate-x-8 opacity-0',
    }
  }

  return {
    enterActive: 'transition-all duration-300 ease-out',
    enterFrom: '-translate-x-8 opacity-0',
    enterTo: 'translate-x-0 opacity-100',
    leaveActive: 'transition-all duration-300 ease-in',
    leaveFrom: 'translate-x-0 opacity-100',
    leaveTo: 'translate-x-8 opacity-0',
  }
})

function next() {
  slideDirection.value = 'next'
  activeIndex.value = (activeIndex.value + 1) % cards.length
}

function prev() {
  slideDirection.value = 'prev'
  activeIndex.value = (activeIndex.value - 1 + cards.length) % cards.length
}

function selectCurrentConfig() {
  emit('select-config', activeCard.value.key)
}
</script>

<template>
  <section
    class="relative min-h-screen w-full overflow-hidden bg-gradient-to-br from-[#209bfb] via-[#78b5f7] to-[#c1c8f4]"
    :aria-label="`Вариант использования центра: ${activeCard.title}`"
  >
    <div class="pointer-events-none absolute inset-x-0 bottom-0 h-[46%] bg-gradient-to-b from-white/0 via-white/75 to-white/92" />

    <div class="relative z-10 mx-auto flex min-h-screen w-full max-w-[1200px] flex-col px-4 pb-6 pt-10 sm:px-8 sm:pb-8 sm:pt-14 lg:px-12">
      <h1 class="max-w-[660px] text-[36px] font-bold leading-[1.1] tracking-normal text-white sm:text-[48px] lg:text-[56px]">
        Привет!<br>
        Как ты планируешь использовать центр?
      </h1>

      <div class="relative mt-8 flex flex-1 items-center justify-center sm:mt-12">
      <article
        :key="`prev-${previousCard.title}`"
        class="pointer-events-none absolute left-0 hidden h-[316px] w-[234px] flex-col overflow-hidden rounded-lg bg-white/85 p-4 text-zinc-900 opacity-65 blur-[3px] transition-all duration-500 md:flex lg:left-[8%]"
        aria-hidden="true"
      >
        <h2 class="relative z-10 text-[24px] font-bold leading-[1.05] tracking-[-0.01em]">
          {{ previousCard.title }}
        </h2>
        <p class="relative z-10 mt-2 max-w-[185px] text-[11px] font-semibold leading-[1.15]">
          {{ previousCard.text }}
        </p>
        <div class="mt-auto flex min-h-0 flex-1 items-end justify-center">
          <img
            class="h-[176px] w-auto object-contain"
            :src="previousCard.image"
            :alt="previousCard.alt"
            draggable="false"
          >
        </div>
      </article>

      <Transition
        mode="out-in"
        :enter-active-class="activeCardTransition.enterActive"
        :enter-from-class="activeCardTransition.enterFrom"
        :enter-to-class="activeCardTransition.enterTo"
        :leave-active-class="activeCardTransition.leaveActive"
        :leave-from-class="activeCardTransition.leaveFrom"
        :leave-to-class="activeCardTransition.leaveTo"
      >
        <article
          :key="`active-${activeCard.title}`"
          class="relative z-20 flex h-[520px] w-[min(86vw,313px)] flex-col overflow-hidden rounded-lg bg-[#efefef] p-4 text-zinc-900 shadow-[0_1px_6px_rgba(0,0,0,0.14)] sm:h-[560px] sm:w-[313px]"
        >
          <h2 class="relative z-10 text-[30px] font-bold leading-[1.05] tracking-[-0.01em] sm:text-[36px]">
            {{ activeCard.title }}
          </h2>
          <p class="relative z-10 mt-2 max-w-[240px] text-[12px] font-semibold leading-[1.15] sm:text-[13px]">
            {{ activeCard.text }}
          </p>
          <div class="mt-auto flex min-h-0 flex-1 items-end justify-center">
            <img
              :key="activeCard.image"
              :class="['w-auto object-contain transition-all duration-500', activeCard.imageClass]"
              :src="activeCard.image"
              :alt="activeCard.alt"
              draggable="false"
            >
          </div>
        </article>
      </Transition>

      <article
        :key="`next-${nextCard.title}`"
        class="pointer-events-none absolute right-0 hidden h-[316px] w-[234px] flex-col overflow-hidden rounded-lg bg-white/85 p-4 text-zinc-900 opacity-65 blur-[3px] transition-all duration-500 md:flex lg:right-[8%]"
        aria-hidden="true"
      >
        <h2 class="relative z-10 text-[24px] font-bold leading-[1.05] tracking-[-0.01em]">
          {{ nextCard.title }}
        </h2>
        <p class="relative z-10 mt-2 max-w-[185px] text-[11px] font-semibold leading-[1.15]">
          {{ nextCard.text }}
        </p>
        <div class="mt-auto flex min-h-0 flex-1 items-end justify-center">
          <img
            class="h-[176px] w-auto object-contain"
            :src="nextCard.image"
            :alt="nextCard.alt"
            draggable="false"
          >
        </div>
      </article>

      <button
        class="absolute left-1 top-1/2 z-30 grid size-11 -translate-y-1/2 place-items-center rounded-full border border-black/10 bg-white/90 shadow-sm transition hover:bg-white focus:outline-none focus:ring-2 focus:ring-black/20 sm:left-[calc(50%-220px)]"
        type="button"
        aria-label="Предыдущая карточка"
        @click="prev"
      >
        <span class="block size-3 rotate-45 border-b-2 border-l-2 border-black" />
      </button>

      <button
        class="absolute right-1 top-1/2 z-30 grid size-11 -translate-y-1/2 place-items-center rounded-full border border-black/10 bg-white/90 shadow-sm transition hover:bg-white focus:outline-none focus:ring-2 focus:ring-black/20 sm:right-[calc(50%-220px)]"
        type="button"
        aria-label="Следующая карточка"
        @click="next"
      >
        <span class="block size-3 rotate-45 border-r-2 border-t-2 border-black" />
      </button>
      </div>

      <div class="mt-6 flex justify-center sm:mt-8">
        <button
          type="button"
          class="rounded-[14px] bg-[#0f172a] px-7 py-3 text-[18px] font-semibold text-white shadow-[0_10px_20px_rgba(0,0,0,0.24)] transition hover:scale-[1.02] hover:bg-[#1e293b] focus:outline-none focus:ring-2 focus:ring-white/70"
          @click="selectCurrentConfig"
        >
          Выбрать эту версию
        </button>
      </div>
    </div>
  </section>
</template>

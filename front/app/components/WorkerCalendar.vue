<script setup lang="ts">
import { parseDate } from '@internationalized/date'
import { computed, nextTick, ref, watch } from 'vue'

type DayMode = 'today' | 'tomorrow' | 'custom'

type Task = {
  id: string
  badge: string
  title: string
  startAt: Date
  endAt: Date
}

interface ChecklistTask {
  id: string;
  badge: string;
  title: string;
  startAt: Date;
  endAt: Date;
  defaultDone?: boolean;
  startTime?: string;
}

interface ChecklistDay {
  id: string;
  dateKey: string;
  label: string;
  tasks: ChecklistTask[];
}







const dayMode = ref<DayMode>('today')
const selectedDate = ref(new Date())
const customPopoverOpen = ref(false)
const customCalendarDate = ref<any>(null)

const titleInput = ref('')
const startInput = ref('')
const endInput = ref('')
const minDateTime = ref(toLocalDateTimeInputValue(new Date()))
const titlePlaceholder = ref('Название задачи')
const startPopoverOpen = ref(false)
const endPopoverOpen = ref(false)
const startCalendarDate = ref<any>(null)
const endCalendarDate = ref<any>(null)
const startTimeValue = ref('10:00')
const endTimeValue = ref('12:00')
const editingTaskId = ref<string | null>(null)
const lastUsedTaskId = ref<string | null>(null)

const now = new Date()
const initialStart = new Date(now)
initialStart.setHours(10, 0, 0, 0)
const initialEnd = new Date(now)
initialEnd.setHours(12, 0, 0, 0)

const tasks = ref<Task[]>([
])

function dateOnly(d: Date) {
  return new Date(d.getFullYear(), d.getMonth(), d.getDate())
}

function sameDay(a: Date, b: Date) {
  return a.getFullYear() === b.getFullYear() && a.getMonth() === b.getMonth() && a.getDate() === b.getDate()
}

function addDays(base: Date, days: number) {
  const d = new Date(base)
  d.setDate(d.getDate() + days)
  return d
}

function formatIsoDate(date: Date) {
  const year = date.getFullYear()
  const month = String(date.getMonth() + 1).padStart(2, '0')
  const day = String(date.getDate()).padStart(2, '0')
  return `${year}-${month}-${day}`
}

function formatDayLabel(date: Date, withYear = false) {
  const dd = String(date.getDate()).padStart(2, '0')
  const mm = String(date.getMonth() + 1).padStart(2, '0')
  return withYear ? `${dd}.${mm}.${date.getFullYear()}` : `${dd}.${mm}`
}

function toLocalDateTimeInputValue(date: Date) {
  const y = date.getFullYear()
  const m = String(date.getMonth() + 1).padStart(2, '0')
  const d = String(date.getDate()).padStart(2, '0')
  const h = String(date.getHours()).padStart(2, '0')
  const min = String(date.getMinutes()).padStart(2, '0')
  return `${y}-${m}-${d}T${h}:${min}`
}

function parseLocalDateTime(value: string) {
  return new Date(value)
}

function formatDateTimeLabel(value: string) {
  if (!value) return ''
  const d = parseLocalDateTime(value)
  const dd = String(d.getDate()).padStart(2, '0')
  const mm = String(d.getMonth() + 1).padStart(2, '0')
  const hh = String(d.getHours()).padStart(2, '0')
  const min = String(d.getMinutes()).padStart(2, '0')
  return `${dd}.${mm} ${hh}:${min}`
}

function minuteOfDay(date: Date) {
  return date.getHours() * 60 + date.getMinutes()
}

function endMinuteNormalized(end: Date) {
  const minutes = minuteOfDay(end)
  return minutes === 0 ? 24 * 60 : minutes
}

function isTimeRangeValid(start: Date, end: Date) {
  const startMin = minuteOfDay(start)
  const endMin = endMinuteNormalized(end)

  if (startMin < 8 * 60 || startMin > 23 * 60 + 59) return false
  if (endMin < 8 * 60 || endMin > 24 * 60) return false
  if (sameDay(start, end)) return endMin > startMin
  return end.getTime() > start.getTime()
}

const todayDate = computed(() => dateOnly(now))
const tomorrowDate = computed(() => addDays(todayDate.value, 1))
const todayIso = computed(() => formatIsoDate(todayDate.value))
const tomorrowIso = computed(() => formatIsoDate(tomorrowDate.value))
const minCustomDate = computed(() => parseDate(tomorrowIso.value))

const isCustomMode = computed(() => dayMode.value === 'custom')

const selectedDateLabel = computed(() => formatDayLabel(selectedDate.value, true))

const visibleTasks = computed(() => tasks.value.filter(task => sameDay(task.startAt, selectedDate.value)))

const activeTask = computed(() => {
  if (lastUsedTaskId.value) {
    const found = visibleTasks.value.find(t => t.id === lastUsedTaskId.value)
    if (found) return found
  }
  return visibleTasks.value[0] ?? null
})

function selectToday() {
  dayMode.value = 'today'
  selectedDate.value = dateOnly(todayDate.value)
  customPopoverOpen.value = false
}

function selectTomorrow() {
  dayMode.value = 'tomorrow'
  selectedDate.value = dateOnly(tomorrowDate.value)
  customPopoverOpen.value = false
}

function openCustomDay() {
  customCalendarDate.value = parseDate(formatIsoDate(selectedDate.value))
  customPopoverOpen.value = true
}

function resetFromCustomMode() {
  selectToday()
}

function onCustomDateSelected(value: any) {
  if (!value) return
  dayMode.value = 'custom'
  selectedDate.value = parseLocalDateTime(`${value.toString()}T00:00`)
  customPopoverOpen.value = false
}

function onTitleInput(event: Event) {
  const input = event.target as HTMLInputElement
  titleInput.value = input.value.replace(/[^A-Za-zА-Яа-яЁё0-9\s-]/g, '')
}

function onTitleFocus() {
  titlePlaceholder.value = ''
}

function onTitleBlur() {
  if (!titleInput.value) titlePlaceholder.value = 'Название задачи'
}

function openDateTimePicker(event: Event) {
  const input = event.currentTarget as HTMLInputElement
  try {
    input.showPicker?.()
  } catch {
    // Fallback for browsers without showPicker support.
  }
}

function openPickerFromButton(kind: 'start' | 'end') {
  if (kind === 'start') {
    syncStartPickerFromInput()
    startPopoverOpen.value = true
    return
  }
  syncEndPickerFromInput()
  endPopoverOpen.value = true
}

function parseDateTimeParts(value: string, fallbackHour: number) {
  const date = value ? parseLocalDateTime(value) : new Date(selectedDate.value)
  if (!value) date.setHours(fallbackHour, 0, 0, 0)
  return {
    dateKey: formatIsoDate(date),
    time: `${String(date.getHours()).padStart(2, '0')}:${String(date.getMinutes()).padStart(2, '0')}`
  }
}

function syncStartPickerFromInput() {
  const { dateKey, time } = parseDateTimeParts(startInput.value, 10)
  startCalendarDate.value = parseDate(dateKey)
  startTimeValue.value = time
}

function syncEndPickerFromInput() {
  const { dateKey, time } = parseDateTimeParts(endInput.value, 12)
  endCalendarDate.value = parseDate(dateKey)
  endTimeValue.value = time
}

function applyPickerDateTime(kind: 'start' | 'end') {
  const calendarValue = kind === 'start' ? startCalendarDate.value : endCalendarDate.value
  const timeValue = kind === 'start' ? startTimeValue.value : endTimeValue.value
  if (!calendarValue || !timeValue) return

  const nextValue = `${calendarValue.toString()}T${timeValue}`
  if (kind === 'start') {
    startInput.value = nextValue
    startPopoverOpen.value = false
    onStartChange()
    return
  }

  if (startInput.value) {
    const startAt = parseLocalDateTime(startInput.value)
    const endAt = parseLocalDateTime(nextValue)
    if (endAt < startAt) {
      endInput.value = startInput.value
      endPopoverOpen.value = false
      return
    }
  }

  endInput.value = nextValue
  endPopoverOpen.value = false
}

function prepareDefaultDateTime(hour: number) {
  const d = new Date(selectedDate.value)
  d.setHours(hour, 0, 0, 0)
  return toLocalDateTimeInputValue(d)
}

function ensureDefaultTimes() {
  if (!startInput.value) startInput.value = prepareDefaultDateTime(10)
  if (!endInput.value) endInput.value = prepareDefaultDateTime(12)
}

function resetForm() {
  titleInput.value = ''
  startInput.value = ''
  endInput.value = ''
  editingTaskId.value = null
  titlePlaceholder.value = 'Название задачи'
}

const canSubmit = computed(() => {
  if (!titleInput.value.trim() || !startInput.value || !endInput.value) return false
  const s = parseLocalDateTime(startInput.value)
  const e = parseLocalDateTime(endInput.value)
  const minAllowed = parseLocalDateTime(minDateTime.value)
  if (s < minAllowed) return false
  if (e < s) return false
  return isTimeRangeValid(s, e)
})

const minEndDateTime = computed(() => startInput.value || minDateTime.value)

function submitTask() {
  if (!canSubmit.value) return

  const startAt = parseLocalDateTime(startInput.value)
  const endAt = parseLocalDateTime(endInput.value)

  if (editingTaskId.value) {
    const idx = tasks.value.findIndex(t => t.id === editingTaskId.value)
    if (idx !== -1) {
      const currentTask = tasks.value[idx]!
      tasks.value[idx] = {
        ...currentTask,
        title: titleInput.value.trim(),
        startAt,
        endAt
      }
      lastUsedTaskId.value = currentTask.id
    }
  } else {
    const task: Task = {
      id: crypto.randomUUID(),
      badge: 'Конфиденциальная информация',
      title: titleInput.value.trim(),
      startAt,
      endAt
    }
    tasks.value.unshift(task)
    lastUsedTaskId.value = task.id
  }

  selectedDate.value = dateOnly(startAt)
  dayMode.value = sameDay(selectedDate.value, todayDate.value)
    ? 'today'
    : sameDay(selectedDate.value, tomorrowDate.value)
      ? 'tomorrow'
      : 'custom'

  resetForm()
}

function onStartChange() {
  if (startInput.value && endInput.value) {
    const s = parseLocalDateTime(startInput.value)
    const e = parseLocalDateTime(endInput.value)
    if (e < s) {
      endInput.value = startInput.value
    }
  }
}

function editTask(task: Task) {
  editingTaskId.value = task.id
  titleInput.value = task.title
  startInput.value = toLocalDateTimeInputValue(task.startAt)
  endInput.value = toLocalDateTimeInputValue(task.endAt)
  titlePlaceholder.value = ''
  lastUsedTaskId.value = task.id
}

function timelineLeft(task: Task) {
  const startMin = minuteOfDay(task.startAt)
  const clamped = Math.max(8 * 60, Math.min(24 * 60, startMin))
  return ((clamped - 8 * 60) / (16 * 60)) * 100
}

function timelineWidth(task: Task) {
  const startMin = minuteOfDay(task.startAt)
  const endMin = endMinuteNormalized(task.endAt)
  const safeStart = Math.max(8 * 60, Math.min(24 * 60, startMin))
  const safeEnd = Math.max(8 * 60, Math.min(24 * 60, endMin))
  return Math.max(((safeEnd - safeStart) / (16 * 60)) * 100, 10)
}

function toGoogleCalendarUrl(task: Task) {
  const fmt = (d: Date) => {
    const y = d.getFullYear()
    const m = String(d.getMonth() + 1).padStart(2, '0')
    const day = String(d.getDate()).padStart(2, '0')
    const h = String(d.getHours()).padStart(2, '0')
    const min = String(d.getMinutes()).padStart(2, '0')
    const s = String(d.getSeconds()).padStart(2, '0')
    return `${y}${m}${day}T${h}${min}${s}`
  }

  const base = 'https://calendar.google.com/calendar/render?action=TEMPLATE'
  const text = encodeURIComponent(task.title)
  const details = encodeURIComponent(task.badge)
  const dates = `${fmt(task.startAt)}/${fmt(task.endAt)}`
  return `${base}&text=${text}&details=${details}&dates=${dates}`
}

function toIcsDataUri(task: Task) {
  const fmt = (d: Date) => {
    const y = d.getFullYear()
    const m = String(d.getMonth() + 1).padStart(2, '0')
    const day = String(d.getDate()).padStart(2, '0')
    const h = String(d.getHours()).padStart(2, '0')
    const min = String(d.getMinutes()).padStart(2, '0')
    const s = String(d.getSeconds()).padStart(2, '0')
    return `${y}${m}${day}T${h}${min}${s}`
  }

  const lines = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//TaskPlanner//RU//EN',
    'BEGIN:VEVENT',
    `UID:${task.id}`,
    `DTSTAMP:${fmt(new Date())}`,
    `DTSTART:${fmt(task.startAt)}`,
    `DTEND:${fmt(task.endAt)}`,
    `SUMMARY:${task.title}`,
    `DESCRIPTION:${task.badge}`,
    'END:VEVENT',
    'END:VCALENDAR'
  ]

  return `data:text/calendar;charset=utf-8,${encodeURIComponent(lines.join('\r\n'))}`
}

const googleCalendarUrl = computed(() => (activeTask.value ? toGoogleCalendarUrl(activeTask.value) : '#'))
const appleCalendarUrl = computed(() => (activeTask.value ? toIcsDataUri(activeTask.value) : '#'))

const toTimeLabel = (date: Date) => `${date.getHours()}:${String(date.getMinutes()).padStart(2, '0')}`;

const checklistDays = computed<ChecklistDay[]>(() => {
  const groups = new Map<string, ChecklistTask[]>();
  const sorted = [...tasks.value].sort((a, b) => a.startAt.getTime() - b.startAt.getTime());

  sorted.forEach((task) => {
    const key = formatIsoDate(dateOnly(task.startAt));
    const item: ChecklistTask = {
      id: task.id,
      badge: task.badge,
      title: task.title,
      startAt: task.startAt,
      endAt: task.endAt,
      startTime: toTimeLabel(task.startAt),
    };
    const bucket = groups.get(key);
    if (bucket) bucket.push(item);
    else groups.set(key, [item]);
  });

  return [...groups.entries()].map(([dateKey, dayTasks], index) => ({
    id: `day-${index + 1}`,
    dateKey,
    label: `День ${index + 1}`,
    tasks: dayTasks,
  }));
});

type ChecklistPendingAction = "complete" | "undo";

const checklistPending = ref<{ taskId: string; action: ChecklistPendingAction } | null>(null);
const checklistDoneMap = ref<Record<string, boolean>>({});
const activeChecklistDay = ref("day-1");
const selectedDateKey = computed(() => formatIsoDate(dateOnly(selectedDate.value)));

watch(
  [checklistDays, selectedDateKey],
  ([days]) => {
    const nextMap: Record<string, boolean> = {};
    days.forEach((day) => {
      day.tasks.forEach((task) => {
        nextMap[task.id] = checklistDoneMap.value[task.id] ?? Boolean(task.defaultDone);
      });
    });
    checklistDoneMap.value = nextMap;

    const selectedDay = days.find((day) => day.dateKey === selectedDateKey.value);
    if (selectedDay) {
      activeChecklistDay.value = selectedDay.id;
    }
  },
  { immediate: true },
);

const checklistTabsRef = ref<HTMLElement | null>(null);
const checklistListRef = ref<HTMLElement | null>(null);

const animateChecklistCardsIn = async () => {
  await nextTick();
  if (!checklistListRef.value) return;

  const { gsap } = await import("gsap");
  const cards = checklistListRef.value.querySelectorAll<HTMLElement>("[data-checklist-task]");
  if (!cards.length) return;

  gsap.killTweensOf(cards);
  gsap.fromTo(
    cards,
    { opacity: 0, x: -18, y: 18, scale: 0.96 },
    { opacity: 1, x: 0, y: 0, scale: 1, duration: 0.42, stagger: 0.065, ease: "power2.out", overwrite: "auto" },
  );
};


const switchChecklistDay = async (dayId: string) => {
  if (dayId === activeChecklistDay.value) return;
  checklistPending.value = null;
  activeChecklistDay.value = dayId;
  await nextTick();

  const { gsap } = await import("gsap");
  const activeTab = checklistTabsRef.value?.querySelector<HTMLElement>(`[data-checklist-day="${dayId}"]`);
  if (activeTab) {
    gsap.fromTo(
      activeTab,
      { scale: 0.96, y: 2 },
      { scale: 1, y: 0, duration: 0.24, ease: "back.out(1.6)", overwrite: "auto" },
    );
  }

  await animateChecklistCardsIn();
};

const checklistTimes = ["8:00", "10:00", "12:00", "14:00", "16:00", "18:00", "20:00", "22:00", "0:00"];

const emptyChecklistDay: ChecklistDay = { id: "day-1", dateKey: "", label: "День 1", tasks: [] };

const selectedChecklistDay = computed<ChecklistDay | null>(() =>
  checklistDays.value.find((day) => day.dateKey === selectedDateKey.value) ?? null,
);

const activeChecklistDayData = computed<ChecklistDay>(() =>
  selectedChecklistDay.value ?? emptyChecklistDay,
);
const checklistProgress = computed(() => {
  const total = activeChecklistDayData.value.tasks.length;
  const done = activeChecklistDayData.value.tasks.filter((task) => checklistDoneMap.value[task.id]).length;
  return `${done}/${total}`;
});
const getChecklistPendingAction = (taskId: string): ChecklistPendingAction | null =>
  checklistPending.value?.taskId === taskId ? checklistPending.value.action : null;


const checklistAriaLabel = (task: ChecklistTask) =>
  `${task.title}. ${
    getChecklistPendingAction(task.id) === "complete"
      ? "Подтвердите выполнение повторным нажатием"
      : getChecklistPendingAction(task.id) === "undo"
        ? "Подтвердите отмену повторным нажатием"
        : isChecklistDone(task.id)
          ? "Нажмите, чтобы отметить как невыполненную"
          : "Нажмите для подтверждения выполнения"
  }`;
const checklistTimelineColumns = checklistTimes.length + 1;
const checklistStartColumn = (task: ChecklistTask) => {
  const minutes = minuteOfDay(task.startAt);
  const clamped = Math.max(8 * 60, Math.min(24 * 60, minutes));
  const step = 120;
  const column = Math.floor((clamped - 8 * 60) / step) + 1;
  return Math.max(1, Math.min(checklistTimes.length, column));
};

const checklistTaskPlacementStyle = (task: ChecklistTask, hasStatus = false) => {
  const toGridColumn = (placement: { start: number; span: number }) => {
    if (!hasStatus) {
      return `${placement.start} / span ${placement.span}`;
    }

    const span = Math.max(placement.span, 7);
    const end = placement.start + placement.span;
    const isRightAnchored = end >= checklistTimelineColumns - 1;
    const start = isRightAnchored ? Math.max(1, end - span) : placement.start;
    return `${start} / span ${span}`;
  };

  const start = checklistStartColumn(task);
  return { gridColumn: toGridColumn({ start, span: 4 }) };
};

const isChecklistPending = (taskId: string) => Boolean(getChecklistPendingAction(taskId));

const isChecklistDone = (taskId: string) => Boolean(checklistDoneMap.value[taskId]);
const checklistStatusLabel = (taskId: string) => {
  const pendingAction = getChecklistPendingAction(taskId);
  if (pendingAction === "complete") return "Подтвердить выполнение";
  if (pendingAction === "undo") return "Отметить задачу как невыполненную?";
  return isChecklistDone(taskId) ? "Выполнено" : "";
};
const checklistHasStatus = (taskId: string) => checklistStatusLabel(taskId).length > 0;
const checklistTaskAnchorsToRight = (task: ChecklistTask, hasStatus = false) => {
  const start = checklistStartColumn(task);
  const span = hasStatus ? 7 : 4;
  return start + span >= checklistTimelineColumns - 1;
};

const toggleChecklistTask = async (taskId: string) => {
  const { gsap } = await import("gsap");
  const cards = checklistListRef.value?.querySelectorAll<HTMLElement>("[data-checklist-task]") ?? [];
  const card = [...cards].find((node) => node.dataset.checklistTask === taskId);
  if (!card) return;

  const nextAction: ChecklistPendingAction = isChecklistDone(taskId) ? "undo" : "complete";
  const currentPendingAction = getChecklistPendingAction(taskId);

  if (currentPendingAction !== nextAction) {
    checklistPending.value = { taskId, action: nextAction };
    await nextTick();

    const status = card.querySelector<HTMLElement>("[data-checklist-status]");
    gsap.killTweensOf([card, status].filter(Boolean));
    gsap
      .timeline({ defaults: { overwrite: "auto" } })
      .fromTo(card, { scale: 1, y: 0 }, { scale: 1.015, y: -2, duration: 0.16, ease: "power2.out" })
      .to(card, { scale: 1, y: 0, duration: 0.18, ease: "power2.inOut" })
      .fromTo(status, { opacity: 0.4, x: -6 }, { opacity: 1, x: 0, duration: 0.2, ease: "power2.out" }, "<0.02");
    return;
  }

  checklistPending.value = null;
  checklistDoneMap.value = {
    ...checklistDoneMap.value,
    [taskId]: nextAction === "complete",
  };
  await nextTick();

  const status = card.querySelector<HTMLElement>("[data-checklist-status]");
  const checkIcon = card.querySelector<HTMLElement>("[data-checklist-check]");
  gsap.killTweensOf([card, status, checkIcon].filter(Boolean));

  gsap
    .timeline({ defaults: { overwrite: "auto" } })
    .fromTo(card, { scale: 0.97, y: 4 }, { scale: 1, y: 0, duration: 0.22, ease: "power2.out" })
    .fromTo(
      status,
      { opacity: 0.45, x: isChecklistDone(taskId) ? -8 : 8 },
      { opacity: 1, x: 0, duration: 0.22, ease: "power2.out" },
      "<",
    )
    .fromTo(
      checkIcon,
      { scale: 0.55, opacity: 0.2, rotate: -16 },
      { scale: 1, opacity: 1, rotate: 0, duration: 0.3, ease: "back.out(1.7)" },
      "<0.03",
    );
};

const removeChecklistTask = (taskId: string) => {
  tasks.value = tasks.value.filter((task) => task.id !== taskId);
  checklistPending.value = checklistPending.value?.taskId === taskId ? null : checklistPending.value;

  const nextDoneMap = { ...checklistDoneMap.value };
  delete nextDoneMap[taskId];
  checklistDoneMap.value = nextDoneMap;

  if (lastUsedTaskId.value === taskId) lastUsedTaskId.value = null;
  if (editingTaskId.value === taskId) resetForm();
};


</script>

<template>
  <section class="calendar-root w-full bg-[#f5f5f5] px-[clamp(12px,2.5vw,32px)] pb-[clamp(20px,4vw,42px)] pt-[clamp(10px,2vw,20px)] text-[#121212]">
    <div class="w-full">
    <h1 class="mb-4 text-[clamp(2rem,5vw,2.8rem)] font-semibold leading-[1.05]">Спланировать задачи</h1>

    <div
      :class="[
        'mb-[clamp(20px,3.5vw,44px)] grid h-[clamp(34px,5.8vw,52px)] gap-[clamp(6px,1.2vw,12px)]',
        isCustomMode ? 'grid-cols-[1.6fr_0.95fr]' : 'grid-cols-[1.65fr_1fr_1.35fr]'
      ]"
    >
      <button
        type="button"
        @click="isCustomMode ? resetFromCustomMode() : selectToday()"
        :class="[
          'rounded-[10px] px-[clamp(8px,1.6vw,14px)] py-[clamp(4px,0.8vw,6px)] text-left shadow-sm',
          dayMode === 'today' || isCustomMode
            ? 'bg-[linear-gradient(90deg,#FEF5B5_0%,#FF917F_32%,#B46DB1_66%,#00C4F3_100%)] text-white'
            : 'bg-white text-[#bdbdbd]'
        ]"
      >
        <p class="text-[clamp(9px,1.3vw,13px)] leading-none" :class="dayMode === 'today' || isCustomMode ? 'text-white/80' : 'text-[#b7b7b7]'">
          {{ isCustomMode ? 'Нажми для возврата' : formatDayLabel(todayDate, true) }}
        </p>
        <p class="mt-0.5 text-[clamp(14px,2.2vw,24px)] font-semibold leading-[0.95]">
          {{ isCustomMode ? selectedDateLabel : 'Сегодня' }}
        </p>
      </button>

      <button
        type="button"
        @click="selectTomorrow"
        :class="[
          'rounded-[10px] px-[clamp(8px,1.6vw,14px)] py-[clamp(4px,0.8vw,6px)] text-left shadow-sm',
          dayMode === 'tomorrow'
            ? 'bg-[linear-gradient(90deg,#FEF5B5_0%,#FF917F_32%,#B46DB1_66%,#00C4F3_100%)] text-white'
            : 'bg-white text-[#bdbdbd]'
        ]"
      >
        <p class="text-[clamp(9px,1.3vw,13px)] leading-none" :class="dayMode === 'tomorrow' ? 'text-white/80' : 'text-[#b7b7b7]'">{{ formatDayLabel(tomorrowDate) }}</p>
        <p class="mt-0.5 text-[clamp(14px,2.2vw,24px)] font-semibold leading-[0.95]">Завтра</p>
      </button>

      <UPopover v-if="!isCustomMode" v-model:open="customPopoverOpen">
        <button
          type="button"
          @click="openCustomDay"
          class="rounded-[10px] bg-white px-[clamp(8px,1.6vw,14px)] py-[clamp(4px,0.8vw,6px)] text-left text-[#1f1f1f] shadow-sm"
        >
          <p class="text-[clamp(9px,1.3vw,13px)] leading-none text-[#b7b7b7]">Нажми для выбора</p>
          <p class="mt-0.5 whitespace-nowrap text-[clamp(14px,2.2vw,24px)] font-semibold leading-[0.95]">Другой день</p>
        </button>

        <template #content>
          <div class="custom-day-calendar rounded-[14px] border border-[#e6e6e6] bg-white/95 p-2 shadow-[0_12px_28px_rgba(0,0,0,0.12)] backdrop-blur-sm">
            <UCalendar
              v-model="customCalendarDate"
              color="secondary"
              class="custom-day-calendar__widget"
              :min-value="minCustomDate"
              @update:model-value="onCustomDateSelected"
            />
          </div>
        </template>
      </UPopover>
    </div>

    <div class="mb-[clamp(14px,2.2vw,22px)] rounded-[10px] bg-white/65 px-[clamp(10px,1.8vw,16px)] pb-[clamp(10px,1.8vw,16px)] pt-[clamp(10px,1.6vw,14px)]">
      <h2 class="mb-4 text-[clamp(2rem,5vw,2.75rem)] font-semibold leading-[0.9]">Создать задачу</h2>

      <div class="mb-[clamp(10px,1.8vw,16px)] flex min-w-0 gap-[clamp(6px,1vw,10px)] overflow-hidden">
        <input
          v-model="titleInput"
          type="text"
          :placeholder="titlePlaceholder"
          autocomplete="off"
          @focus="onTitleFocus"
          @blur="onTitleBlur"
          @input="onTitleInput"
          class="h-[clamp(34px,5.8vw,44px)] min-w-0 flex-[1.2] rounded-[10px] border border-[#dddddd] bg-white/85 px-2 text-center text-[clamp(10px,1.4vw,13px)] font-semibold placeholder:text-[#c3c3c3]"
        >

        <div class="relative min-w-0 flex-1">
          <UPopover v-model:open="startPopoverOpen">
            <button
              type="button"
              class="h-[clamp(34px,5.8vw,44px)] w-full rounded-[10px] border border-[#dddddd] bg-white/85 px-2 text-center text-[clamp(10px,1.3vw,12px)] font-semibold text-[#9c9c9c]"
              @click="openPickerFromButton('start')"
            >
              {{ startInput ? formatDateTimeLabel(startInput) : 'Дата начала' }}
            </button>

            <template #content>
              <div class="custom-day-calendar rounded-[14px] border border-[#e6e6e6] bg-white/95 p-2 shadow-[0_12px_28px_rgba(0,0,0,0.12)] backdrop-blur-sm">
                <UCalendar
                  v-model="startCalendarDate"
                  color="secondary"
                  class="custom-day-calendar__widget"
                  :min-value="minCustomDate"
                />
                <div class="mt-2 flex items-center gap-2">
                  <input
                    v-model="startTimeValue"
                    type="time"
                    class="h-9 w-full rounded-[10px] border border-[#d9dde4] px-2 text-center text-[13px] font-semibold text-[#5f6f86]"
                  >
                  <button
                    type="button"
                    class="h-9 rounded-[10px] bg-[#0090ff] px-3 text-[12px] font-semibold text-white"
                    @click="applyPickerDateTime('start')"
                  >
                    Ок
                  </button>
                </div>
              </div>
            </template>
          </UPopover>
        </div>

        <div class="relative min-w-0 flex-[1.05]">
          <UPopover v-model:open="endPopoverOpen">
            <button
              type="button"
              class="h-[clamp(34px,5.8vw,44px)] w-full rounded-[10px] border border-[#dddddd] bg-white/85 px-2 text-center text-[clamp(10px,1.3vw,12px)] font-semibold text-[#9c9c9c]"
              @click="openPickerFromButton('end')"
            >
              {{ endInput ? formatDateTimeLabel(endInput) : 'Дата окончания' }}
            </button>

            <template #content>
              <div class="custom-day-calendar rounded-[14px] border border-[#e6e6e6] bg-white/95 p-2 shadow-[0_12px_28px_rgba(0,0,0,0.12)] backdrop-blur-sm">
                <UCalendar
                  v-model="endCalendarDate"
                  color="secondary"
                  class="custom-day-calendar__widget"
                  :min-value="minCustomDate"
                />
                <div class="mt-2 flex items-center gap-2">
                  <input
                    v-model="endTimeValue"
                    type="time"
                    class="h-9 w-full rounded-[10px] border border-[#d9dde4] px-2 text-center text-[13px] font-semibold text-[#5f6f86]"
                  >
                  <button
                    type="button"
                    class="h-9 rounded-[10px] bg-[#0090ff] px-3 text-[12px] font-semibold text-white"
                    @click="applyPickerDateTime('end')"
                  >
                    Ок
                  </button>
                </div>
              </div>
            </template>
          </UPopover>
        </div>
      </div>

      <button
        type="button"
        :disabled="!canSubmit"
        @click="submitTask"
        class="h-[clamp(34px,5.8vw,44px)] w-[clamp(76px,12vw,110px)] rounded-[10px] bg-[#0090ff] text-[clamp(14px,2vw,20px)] font-semibold leading-none text-white disabled:opacity-50"
      >
        {{ editingTaskId ? 'Сохранить' : 'Создать' }}
      </button>
    </div>

      <div class="mb-2 flex items-end justify-between text-[10px] font-semibold text-[#7e7e7e] min-[420px]:text-[11px] sm:text-[12px]">
        <div class="grid w-full grid-cols-8 gap-0.5 min-[420px]:gap-1">
          <span>8:00</span><span>10:00</span><span>12:00</span><span>14:00</span>
          <span>16:00</span><span>18:00</span><span>20:00</span><span>22:00</span>
        </div>
        <span class="ml-1 shrink-0 text-right leading-none min-[420px]:ml-2">Следующий день<br>00:00</span>
      </div>
          <div ref="checklistListRef" class="mt-5 grid grid-cols-10 gap-x-2 gap-y-2.5 sm:mt-8 sm:gap-x-5 sm:gap-y-3 lg:gap-y-4">
            <button
              v-for="(task, index) in activeChecklistDayData.tasks"
              :key="task.id"
              :data-checklist-task="task.id"
              type="button"
              :aria-label="checklistAriaLabel(task)"
              class="checklist-task-card relative col-span-5 grid max-w-none items-start gap-1.5 rounded-[10px] border border-[#d8d8d8] bg-white px-2.5 py-2 text-left shadow-[0_8px_20px_rgba(0,0,0,0.08)] transition-colors duration-300 sm:gap-3 sm:px-4 sm:py-3 lg:px-5 lg:py-3.5"
              :style="checklistTaskPlacementStyle(task, checklistHasStatus(task.id))"
              :class="[
                isChecklistPending(task.id)
                  ? 'border-[#f2c68f] bg-[#fffaf3]'
                  : isChecklistDone(task.id)
                    ? 'border-[#9ec6e8] bg-[#f7fcff]'
                    : 'border-[#d8d8d8] bg-white',
                checklistHasStatus(task.id)
                  ? 'grid-cols-[minmax(0,1fr)_auto] w-fit'
                  : 'grid-cols-1 w-fit',
                checklistHasStatus(task.id) && checklistTaskAnchorsToRight(task, checklistHasStatus(task.id))
                  ? 'justify-self-end'
                  : 'justify-self-start',
                task.id === 'd1-3' ? 'gap-2 sm:gap-[10px]' : '',
              ]"
              @click="toggleChecklistTask(task.id)"
            >
              <button
                type="button"
                class="absolute right-1.5 top-1.5 z-10 inline-flex h-5 w-5 items-center justify-center rounded-full text-[14px] font-bold leading-none text-[#9aa0a6] transition-colors hover:bg-[#f0f2f5] hover:text-[#4b5563] sm:right-2 sm:top-2 sm:h-7 sm:w-7 sm:text-[20px]"
                aria-label="Удалить задачу"
                @click.stop="removeChecklistTask(task.id)"
              >
                ×
              </button>

              <span
                class="min-w-0 max-w-[20ch] pl-1 break-words text-[10px] font-bold leading-[1.15] text-[#111] sm:max-w-none sm:pl-2 sm:text-[28px] sm:leading-[1.03] lg:text-[34px]"
                :class="task.id === 'd1-3' ? 'sm:pr-[32px]' : ''"
              >
                {{ task.title }} 
              </span>

              <span
                v-if="checklistHasStatus(task.id)"
                class="inline-flex min-w-max items-center justify-end gap-1.5 self-center text-right sm:gap-2"
              >
                <span
                  data-checklist-status
                  class="block max-w-[13ch] text-[8px] font-semibold leading-tight text-[#8d8d8d] transition-colors duration-300 sm:max-w-[12ch] sm:mr-[10px] sm:text-[16px] lg:text-[20px]"
                >
                  {{ checklistStatusLabel(task.id) }}
                </span>
                <span
                  data-checklist-check
                  class="inline-flex h-[14px] w-[14px] shrink-0 items-center justify-center transition-colors duration-300 sm:h-7 sm:w-7 lg:h-8 lg:w-8"
                  :class="isChecklistDone(task.id) ? 'text-[#66a5da]' : 'text-[#b8b8b8]'"
                >
                  <svg viewBox="0 0 24 24" class="h-full w-full" fill="none" aria-hidden="true">
                    <path d="m6 12.5 4.2 4.2L18 8.9" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" />
                  </svg>
                </span>
              </span>
            </button>
          </div>

      <div class="mt-7 flex flex-col items-center gap-2.5">
        <a
          :href="appleCalendarUrl"
          download="task.ics"
          class="flex h-[41px] w-[208px] items-center justify-center rounded-[10px] bg-[#0090ff] px-3 text-center text-[13px] font-semibold text-white"
        >
          Добавить в календарь Apple
        </a>
        <a
          :href="googleCalendarUrl"
          target="_blank"
          rel="noopener noreferrer"
          class="flex h-[41px] w-[216px] items-center justify-center rounded-[10px] bg-[#0090ff] px-3 text-center text-[13px] font-semibold text-white"
        >
          Добавить в календарь Google
        </a>
      </div>
    </div>
  </section>
</template>

<style scoped>
.calendar-root,
.calendar-root * {
  font-family: "SB Sans Display", "Segoe UI", sans-serif !important;
  -webkit-tap-highlight-color: transparent;
}

.calendar-root :focus,
.calendar-root :focus-visible {
  outline: none !important;
}

@media (max-width: 639px) {
  .checklist-task-card {
    width: 100% !important;
  }
}

.date-time-input::-webkit-calendar-picker-indicator {
  display: none;
  -webkit-appearance: none;
}

.date-time-input-empty::-webkit-datetime-edit {
  opacity: 0;
}

.custom-day-calendar {
  width: 282px;
  border-radius: 14px;
  background: #FFFFFF;
  color: #76859b;
  border: 1px solid #d9dde4;
  box-shadow: 0 10px 26px rgba(15, 23, 42, 0.14);
}

.custom-day-calendar :deep([data-slot='calendar']) {
  border: 1px solid #d9dde4;
  border-radius: 12px;
  background: #76859b;
  padding: 6px 8px 8px;
}

.custom-day-calendar :deep([data-slot='calendar-header']) {
  min-height: 34px;
  padding: 2px 4px 8px;
}

.custom-day-calendar :deep([data-slot='calendar-heading']) {
  color: #000000 !important;
  font-size: 18px;
  font-weight: 700;
  letter-spacing: 0.01em;
}

.custom-day-calendar :deep([data-slot='calendar-prev-button']),
.custom-day-calendar :deep([data-slot='calendar-next-button']) {
  height: 28px;
  width: 28px;
  border-radius: 8px;
  border: 0;
  color: #76859b;
  background: #76859b;
}

.custom-day-calendar :deep([data-slot='calendar-prev-button']:hover),
.custom-day-calendar :deep([data-slot='calendar-next-button']:hover) {
  background: #FFFFFF;
  color: #5f6f86;
}

.custom-day-calendar :deep(th) {
  color: #0090ff;
  font-size: 15px;
  font-weight: 700;
}

.custom-day-calendar :deep(td button) {
  height: 32px;
  width: 32px;
  border-radius: 999px;
  color: #6f7f99;
  font-size: 24px;
  font-weight: 500;
}

.custom-day-calendar :deep(td button:hover) {
  background: #0090ff;
  color: #5f6f86;
}

.custom-day-calendar :deep(td button[aria-selected='true']),
.custom-day-calendar :deep(td button[data-selected]),
.custom-day-calendar :deep(td [aria-selected='true']),
.custom-day-calendar :deep(td [data-selected]) {
  color: #5f6f86;
  background: #0090ff !important;
  box-shadow: 0 6px 14px rgba(0, 144, 255, 0.35) !important;
}

.custom-day-calendar :deep(td button[data-outside-view]) {
  color: #5f6f86;
}

.custom-day-calendar :deep(table) {
  border-collapse: separate;
  border-spacing: 4px 4px;
}
</style>

<style>
.custom-day-calendar__widget [data-slot='calendar-heading'] {
  color: #000000 !important;
}

.custom-day-calendar__widget th {
  color: #0090ff !important;
}

.custom-day-calendar__widget td button {
  color: #6f7f99 !important;
}

.custom-day-calendar__widget td button:hover {
  background: #0090ff !important;
  color: #5f6f86 !important;
}

.custom-day-calendar__widget td button[aria-selected='true'],
.custom-day-calendar__widget td button[data-selected],
.custom-day-calendar__widget td [aria-selected='true'],
.custom-day-calendar__widget td [data-selected] {
  background: #0090ff !important;
  color: #6f7f99 !important;
}

.custom-day-calendar__widget td button[data-outside-view] {
  color: #6f7f99 !important;
}

.custom-day-calendar [data-slot='calendar-heading'] {
  color: #000000 !important;
}

.custom-day-calendar th {
  color: #0090ff !important;
}

.custom-day-calendar td button {
  color: #6f7f99 !important;
}

.custom-day-calendar td button:hover {
  background: #0090ff !important;
  color: #6f7f99 !important;
}

.custom-day-calendar td button[aria-selected='true'],
.custom-day-calendar td button[data-selected],
.custom-day-calendar td [aria-selected='true'],
.custom-day-calendar td [data-selected] {
  background: #0090ff !important;
  color: #FFFFFF !important;
}

.custom-day-calendar td button[data-outside-view] {
  color: #6f7f99 !important;
}
</style>

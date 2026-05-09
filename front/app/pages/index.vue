<script setup lang="ts">
import { computed, nextTick, onMounted, onUnmounted, ref, watch } from "vue";

interface RoleCard {
  title: string;
  layout: string;
  image?: string;
  imageClass?: string;
  sectionKey?: SectionKey;
}

interface CooperationItem {
  title: string;
  description: string;
}

type SectionKey = "cards" | "events" | "reviews" | "checklist" | "contacts" | "faq" | "workspace";

interface RolePage {
  id: string;
  title: string;
  cardTone: string;
  brandButton: string;
  menuButton: string;
  menuText: string;
  menuLine: string;
  cards: RoleCard[];
}

interface EventCard {
  title: string;
  date: string;
  status: string;
  image: string;
  category: string;
}

interface WorkspaceCard {
  title: string;
  subtitle: string;
  image: string;
  time: string;
  light: string;
  format: string;
}

interface ChecklistTask {
  id: string;
  title: string;
  defaultDone?: boolean;
}

interface ChecklistDay {
  id: string;
  label: string;
  tasks: ChecklistTask[];
}

interface ReviewItem {
  author: string;
  role: string;
  quote: string;
  durationMs: number;
}

interface FaqItem {
  question: string;
  answer: string;
}

type CarouselRole = "newcomer" | "partner" | "employee";

const toAsset = (path: string) => encodeURI(path);

const images = {
  checklist: toAsset("/image/image 8.png"),
  reviewsPink: toAsset("/image/image 4 (1).png"),
  events: toAsset("/image/image 3 (4).png"),
  aboutCenter: toAsset("/image/Group 9.png"),
  faqDesk: toAsset("/image/image 3 (2).png"),
  planning: toAsset("/image/image 2 (4).png"),
  coworking: toAsset("/image/image 3 (3).png"),
  meetingRoom: toAsset("/image/Rectangle 37 (1).png"),
  contactsLead: toAsset("/image/Rectangle 37 (2).png"),
  contactsTech: toAsset("/image/Rectangle 37 (3).png"),
  contactsBooking: toAsset("/image/Rectangle 37 (4).png"),
  partnerHeroVector: toAsset("/image/partner-hero-vector.svg"),
  employeeHeroVector: toAsset("/image/employee-hero-vector.svg"),
  employeeStatusIcon: toAsset("/image/employee-status-icon.png"),
  statusSmileIcon: toAsset("/image/Shape.svg"),
  gigachatVector: toAsset("/image/Vector (6).svg"),
};

const contacts = [
  {
    role: "Специалист по адаптации сотрудников",
    name: "Иванова Александра",
    telegram: "@user",
    image: images.contactsLead,
    featured: true,
  },
  {
    role: "Технический специалист",
    name: "Смирнов Михаил",
    telegram: "@user",
    image: images.contactsTech,
    featured: false,
  },
  {
    role: "Менеджер по бронированию коворкинга",
    name: "Кузнецова Ирина",
    telegram: "@user",
    image: images.contactsBooking,
    featured: false,
  },
] as const;

const pages: RolePage[] = [
  {
    id: "workers",
    title: "Версия для работников",
    cardTone: "bg-white/88 text-zinc-900",
    brandButton: "bg-[linear-gradient(95deg,#f0ecb9_0%,#f49b87_34%,#bc76cb_66%,#11b8eb_100%)] text-white",
    menuButton: "border-white/40 bg-[linear-gradient(92deg,#ececef_0%,#f0e8e8_60%,#ece8df_100%)]",
    menuText: "text-zinc-900",
    menuLine: "bg-zinc-900",
    cards: [
      { title: "Контакты + FAQ", layout: "col-span-1 min-h-[136px] sm:min-h-[170px] lg:min-h-[220px]", image: images.faqDesk, sectionKey: "contacts" },
      { title: "Отзывы о центре", layout: "col-span-1 min-h-[136px] sm:min-h-[170px] lg:min-h-[220px]", image: images.reviewsPink, sectionKey: "reviews" },
      { title: "Про Центр исследований и разработки", layout: "col-span-1 min-h-[136px] sm:min-h-[170px] lg:min-h-[220px]", image: images.aboutCenter, sectionKey: "cards" },
      { title: "Коворкинг", layout: "col-span-1 min-h-[136px] sm:min-h-[170px] lg:min-h-[220px]", image: images.coworking, sectionKey: "workspace" },
    ],
  },
  {
    id: "team",
    title: "Версия для нового сотрудника",
    cardTone: "bg-white/88 text-zinc-900",
    brandButton: "bg-[linear-gradient(95deg,#f0ecb9_0%,#f49b87_34%,#bc76cb_66%,#11b8eb_100%)] text-white",
    menuButton: "border-white/40 bg-[linear-gradient(92deg,#ececef_0%,#f0e8e8_60%,#ece8df_100%)]",
    menuText: "text-zinc-900",
    menuLine: "bg-zinc-900",
    cards: [
      { title: "Контакты + FAQ", layout: "col-span-1 min-h-[136px] sm:min-h-[170px] lg:min-h-[220px]", image: images.faqDesk, sectionKey: "contacts" },
      { title: "Чек-лист для работника", layout: "col-span-1 min-h-[136px] sm:min-h-[170px] lg:min-h-[220px]", image: images.checklist, sectionKey: "checklist" },
      { title: "Отзывы о Центре", layout: "col-span-1 min-h-[136px] sm:min-h-[170px] lg:min-h-[220px]", image: images.reviewsPink, sectionKey: "reviews" },
      { title: "Про Центр исследований и разработки", layout: "col-span-1 min-h-[136px] sm:min-h-[170px] lg:min-h-[220px]", image: images.aboutCenter, sectionKey: "cards" },
      { title: "Возможности для сотрудника и мероприятия", layout: "col-span-1 min-h-[136px] sm:min-h-[170px] lg:min-h-[220px]", image: images.events, sectionKey: "events" },
    ],
  },
  {
    id: "partners",
    title: "Версия для партнеров",
    cardTone: "bg-white/88 text-zinc-900",
    brandButton: "bg-[linear-gradient(95deg,#12183b_0%,#9d006f_46%,#d98bd0_100%)] text-white",
    menuButton: "border-white/15 bg-black",
    menuText: "text-white",
    menuLine: "bg-white",
    cards: [
      { title: "Контакты + FAQ", layout: "col-span-1 min-h-[136px] sm:min-h-[170px] lg:min-h-[220px]", image: images.faqDesk, sectionKey: "contacts" },
      { title: "Как начать сотрудничество?", layout: "col-span-2 min-h-[136px] sm:min-h-[170px] lg:min-h-[220px]", image: images.events, sectionKey: "events" },
      { title: "Отзывы о нас в СМИ", layout: "col-span-1 min-h-[136px] sm:min-h-[170px] lg:min-h-[220px]", image: images.reviewsPink, sectionKey: "reviews" },
      { title: "Про Центр исследований", layout: "col-span-1 min-h-[136px] sm:min-h-[170px] lg:min-h-[220px]", image: images.aboutCenter, sectionKey: "cards" },
    ],
  },
];

const pageRef = ref<HTMLElement | null>(null);
const rootRef = ref<HTMLElement | null>(null);
const cardsSectionRef = ref<HTMLElement | null>(null);
const cardsTrackRef = ref<HTMLElement | null>(null);
const checklistSectionRef = ref<HTMLElement | null>(null);
const checklistTabsRef = ref<HTMLElement | null>(null);
const checklistListRef = ref<HTMLElement | null>(null);
const faqSectionRef = ref<HTMLElement | null>(null);
const faqPopularCloudRef = ref<HTMLElement | null>(null);
const faqAnswerRef = ref<HTMLElement | null>(null);
const officeGallerySectionRef = ref<HTMLElement | null>(null);
const officeGalleryTrackRef = ref<HTMLElement | null>(null);
const eventsSectionRef = ref<HTMLElement | null>(null);
const eventsListRef = ref<HTMLElement | null>(null);
const eventFiltersPanelRef = ref<HTMLElement | null>(null);
const selectedFiltersRowRef = ref<HTMLElement | null>(null);
const workspaceSectionRef = ref<HTMLElement | null>(null);
const workspaceListRef = ref<HTMLElement | null>(null);
const workspaceFiltersPanelRef = ref<HTMLElement | null>(null);
const workspaceSelectedFiltersRowRef = ref<HTMLElement | null>(null);
const reviewsSectionRef = ref<HTMLElement | null>(null);
const reviewsCardRef = ref<HTMLElement | null>(null);
const contactsSectionRef = ref<HTMLElement | null>(null);
const cooperationSectionRef = ref<HTMLElement | null>(null);
const menuContentRef = ref<HTMLElement | null>(null);
const cardsRef = ref<HTMLElement | null>(null);

const activePage = ref(0);
const showConfigCarousel = ref(true);
const showRoleIntro = ref(false);
const landingInitialized = ref(false);
const isMenuOpen = ref(false);
const isEventFiltersOpen = ref(false);
const isWorkspaceFiltersOpen = ref(false);
const currentPage = computed<RolePage>(() => pages[activePage.value] ?? pages[0]!);
const isLandingVisible = computed(() => !showConfigCarousel.value && !showRoleIntro.value);
const faqQuery = ref("");
const selectedFaq = ref<FaqItem | null>(null);
const isFaqSubmitting = ref(false);

const tickerText =
  "Мы запускаем проекты для новых возможностей региона • Исследуем клиентский опыт и создаем решения для людей • ";

const cooperationItems: CooperationItem[] = [
  { title: "Спортзал", description: "Тренировки внутри центра, групповые и индивидуальные занятия." },
  { title: "ФОК", description: "Бассейн, спа и тренажерный зал, восстановление и релакс." },
  { title: "RUSH", description: "Фитнес-студия, специальные условия для сотрудников." },
  { title: "Fitness House", description: "Сеть фитнес-клубов, скидки на абонементы." },
  { title: "GOLD FITNESS", description: "Фитнес-клуб, расширенные скидки для сотрудников." },
  { title: "Психолог", description: "Поддержка ментального здоровья, доступ через корпоративную платформу." },
  { title: "Беги, герой", description: "Участие в забегах, развитие спортивного комьюнити." },
  { title: "Планетарий", description: "Образовательные мероприятия, скидки на посещение." },
  { title: "Библиотека", description: "Обмен и доступ к книгам, пространство для обучения." },
  { title: "Акватория", description: "Клубный отель, скидки на отдых." },
  { title: "CERAMICA LEPKA", description: "Творческая мастерская, занятия со скидками." },
  { title: "CRISTAL SUP", description: "Водные активности, сплавы со скидками." },
  { title: "8 НОТА", description: "Квизы и игры, развлечения со скидками." },
  { title: "Онлайн-школа Зверевой", description: "Обучающие курсы, скидки для сотрудников." },
  { title: "Салон красоты", description: "Маникюр и уход, базовые услуги." },
  { title: "RAVAI SPA", description: "Спа-процедуры, скидки на услуги." },
  { title: "LiLL", description: "Цветочный магазин, скидки на продукцию." },
  { title: "Мужская гармония", description: "Барбершоп, услуги со скидками." },
  { title: "Обед Store", description: "Готовое питание, быстрый доступ в центре." },
  { title: "Китайский чай", description: "Чайная продукция, скидки для сотрудников." },
  { title: "Чертoчка", description: "Кофейня, скидки на напитки." },
  { title: "Курцево", description: "Сыроварня, локальные продукты со скидками." },
  { title: "Горькая", description: "Бар-кафе, скидки на меню." },
  { title: "Шаурма у мангала", description: "Быстрое питание, скидки при заказе." },
  { title: "Горьков чай", description: "Чайная, скидки на напитки." },
  { title: "Ремонт обуви", description: "Ремонт и обслуживание, скидки для сотрудников." },
];
const visibleCooperationItems = ref(2);
const cooperationItemsShown = computed(() => cooperationItems.slice(0, visibleCooperationItems.value));
const hasMoreCooperationItems = computed(() => visibleCooperationItems.value < cooperationItems.length);

const animateCooperationCards = async (fromIndex = 0) => {
  const section = cooperationSectionRef.value;
  if (!section) return;

  const cards = Array.from(section.querySelectorAll<HTMLElement>("[data-cooperation-card]"));
  const targets = cards.slice(fromIndex);
  if (!targets.length) return;

  const { gsap } = await import("gsap");
  gsap.killTweensOf(targets);
  const isInitialBatch = fromIndex === 0;

  gsap.fromTo(
    targets,
    {
      autoAlpha: 0,
      y: isInitialBatch ? 30 : 22,
      scale: isInitialBatch ? 0.96 : 0.975,
      filter: "blur(8px)",
      transformOrigin: "50% 50%",
    },
    {
      autoAlpha: 1,
      y: 0,
      scale: 1,
      filter: "blur(0px)",
      duration: isInitialBatch ? 0.62 : 0.5,
      stagger: { each: 0.09, from: "start" },
      ease: "expo.out",
      clearProps: "filter,transform,opacity,visibility",
    },
  );
};

const getCooperationFlipState = async () => {
  const section = cooperationSectionRef.value;
  if (!section) return null;

  const { gsap } = await import("gsap");
  const { Flip } = await import("gsap/Flip");
  gsap.registerPlugin(Flip);

  const targets = section.querySelectorAll<HTMLElement>("[data-cooperation-card], [data-cooperation-more-wrap]");
  return Flip.getState(targets);
};

const animateCooperationLayoutShift = async (state: any) => {
  await nextTick();
  const section = cooperationSectionRef.value;
  if (!section || !state) return;

  const { gsap } = await import("gsap");
  const { Flip } = await import("gsap/Flip");
  gsap.registerPlugin(Flip);

  const targets = section.querySelectorAll<HTMLElement>("[data-cooperation-card], [data-cooperation-more-wrap]");
  Flip.from(state, {
    targets,
    duration: 0.52,
    ease: "power2.inOut",
    stagger: 0.018,
    absolute: false,
  });
};

const showMoreCooperationItems = async () => {
  const state = await getCooperationFlipState();
  const previousCount = visibleCooperationItems.value;
  visibleCooperationItems.value = Math.min(visibleCooperationItems.value + 4, cooperationItems.length);
  await animateCooperationLayoutShift(state);
  await animateCooperationCards(previousCount);
};
const workerCards = [
  "Программа лояльности",
  "Массажное кресло",
];

const officePhotos = [
  toAsset("/Фото_офиса/IMG_0232.jpeg"),
  toAsset("/Фото_офиса/IMG_0303.jpeg"),
  toAsset("/Фото_офиса/IMG_0309.jpeg"),
  toAsset("/Фото_офиса/IMG_0311.jpeg"),
  toAsset("/Фото_офиса/IMG_0317.jpeg"),
  toAsset("/Фото_офиса/IMG_0323.jpeg"),
  toAsset("/Фото_офиса/IMG_0325.jpeg"),
  toAsset("/Фото_офиса/IMG_0326.jpeg"),
  toAsset("/Фото_офиса/IMG_0328.jpeg"),
  toAsset("/Фото_офиса/IMG_0341.jpeg"),
  toAsset("/Фото_офиса/IMG_0364.jpeg"),
  toAsset("/Фото_офиса/IMG_0376.jpeg"),
  toAsset("/Фото_офиса/IMG_0378.jpeg"),
  toAsset("/Фото_офиса/IMG_0381.jpeg"),
  toAsset("/Фото_офиса/IMG_0387.jpeg"),
  toAsset("/Фото_офиса/IMG_0399.jpeg"),
  toAsset("/Фото_офиса/IMG_0400.jpeg"),
  toAsset("/Фото_офиса/IMG_0406.jpeg"),
  toAsset("/Фото_офиса/IMG_0411.jpeg"),
];

const faqItems: FaqItem[] = [
  {
    question: "Как посетить спортзал?",
    answer:
      "Спортзал работает с 07:00 до 21:00, групповые занятия с 12:00 до 12:50 (запись на групповые занятия по ссылке: Запись в спортзал).",
  },
  {
    question: "Когда обед?",
    answer: "Время обеда гибкое, на него выделяется 50 мин (не входит в рабочее время).",
  },
  {
    question: "Как забронировать переговорную или коворкинг?",
    answer: "Сервис бронирования переговорных/коворкинга по ссылке: Забронировать.",
  },
  {
    question: "Что такое период адаптации?",
    answer:
      "Адаптация нового сотрудника — это комплексный процесс, который включает знакомство с задачами, интеграцию в коллектив, усвоение корпоративных ценностей и стандартов поведения. Период адаптации: 1 неделя. Новичков сопровождает специалист по адаптации, Иванова Александра, @user.",
  },
  {
    question: "Как записаться на мероприятия?",
    answer:
      "Зарегистрируйся в боте в Telegram и получай индивидуальную подборку: @HubEventMatch_bot. Бот предлагает мероприятия под ваши интересы.",
  },
  {
    question: "Как составить график работы?",
    answer: "График работы обсуждается лично с вашим руководителем.",
  },
  {
    question: "Как воспользоваться программой лояльности?",
    answer:
      "Программа лояльности включает специальные предложения от партнеров. Для получения скидки или бонуса используйте промокод или кодовое слово.",
  },
  {
    question: "Где взять канцтовары?",
    answer: "Стойка с канцтоварами находится в общем зале (у кухни).",
  },
  {
    question: "Как распечатать документ?",
    answer:
      "Все офисные принтеры поддерживают цветную и ч/б печать. Авторизуйтесь через рабочую почту, после этого устройство готово к работе.",
  },
];

const popularFaqs = faqItems;
const mobileFaqRows = computed(() => [
  popularFaqs.filter((_, index) => index % 3 === 0),
  popularFaqs.filter((_, index) => index % 3 === 1),
  popularFaqs.filter((_, index) => index % 3 === 2),
]);

const normalizeFaqText = (value: string) =>
  value
    .toLowerCase()
    .replace(/[^\p{L}\p{N}\s]/gu, " ")
    .replace(/\s+/g, " ")
    .trim();

const scoreFaqMatch = (query: string, question: string) => {
  const normalizedQuery = normalizeFaqText(query);
  const normalizedQuestion = normalizeFaqText(question);
  if (!normalizedQuery) return 0;
  if (normalizedQuestion.includes(normalizedQuery)) return 1000 - normalizedQuestion.length;

  const queryTokens = normalizedQuery.split(" ").filter((token) => token.length > 1);
  if (!queryTokens.length) return 0;

  const questionTokens = new Set(normalizedQuestion.split(" "));
  let score = 0;
  queryTokens.forEach((token) => {
    if (questionTokens.has(token)) score += 12;
    else if ([...questionTokens].some((questionToken) => questionToken.startsWith(token) || token.startsWith(questionToken))) score += 5;
  });
  return score;
};

const faqSuggestions = computed(() => {
  const query = faqQuery.value.trim();
  if (!query) return [];
  return faqItems
    .map((item) => ({ item, score: scoreFaqMatch(query, item.question) }))
    .filter((entry) => entry.score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, 5)
    .map((entry) => entry.item);
});

const applyFaqSelection = (item: FaqItem) => {
  faqQuery.value = item.question;
  selectedFaq.value = item;
};

const onFaqInput = () => {
  const exact = faqItems.find((item) => normalizeFaqText(item.question) === normalizeFaqText(faqQuery.value));
  selectedFaq.value = exact ?? null;
};

const isFaqAnswerLocked = computed(
  () =>
    Boolean(
      selectedFaq.value &&
      normalizeFaqText(selectedFaq.value.question) === normalizeFaqText(faqQuery.value),
    ),
);

const clearFaqQuery = () => {
  faqQuery.value = "";
  selectedFaq.value = null;
};

const askFaqAi = async (question: string) => {
  const response = await $fetch<{ answer: string }>("/api/faq-ai", {
    method: "POST",
    body: { question },
  });
  return response.answer;
};

const submitFaqQuery = async () => {
  const query = faqQuery.value.trim();
  if (!query || isFaqSubmitting.value) return;

  const exact = faqItems.find((item) => normalizeFaqText(item.question) === normalizeFaqText(query));
  if (exact) {
    selectedFaq.value = exact;
    return;
  }

  const best = faqSuggestions.value[0];
  if (best && scoreFaqMatch(query, best.question) >= 18) {
    selectedFaq.value = best;
    faqQuery.value = best.question;
    return;
  }

  isFaqSubmitting.value = true;
  try {
    const aiAnswer = await askFaqAi(query);
    selectedFaq.value = {
      question: query,
      answer: aiAnswer,
    };
  } catch (error) {
    selectedFaq.value = {
      question: query,
      answer: "Не получилось получить ответ от нейросети. Попробуйте повторить запрос чуть позже.",
    };
    console.error("FAQ AI request failed:", error);
  } finally {
    isFaqSubmitting.value = false;
  }
};

const roleToPageIndex: Record<CarouselRole, number> = {
  newcomer: 1,
  partner: 2,
  employee: 0,
};

let roleIntroTimer: ReturnType<typeof setTimeout> | null = null;

const clearRoleIntroTimer = () => {
  if (!roleIntroTimer) return;
  clearTimeout(roleIntroTimer);
  roleIntroTimer = null;
};

const openLanding = (role: CarouselRole) => {
  activePage.value = roleToPageIndex[role] ?? 0;
  showRoleIntro.value = false;
  showConfigCarousel.value = false;
  isMenuOpen.value = false;
  window.scrollTo({ top: 0, behavior: "auto" });
};

const applyLandingConfig = (role: CarouselRole) => {
  if (role !== "newcomer") {
    clearRoleIntroTimer();
    openLanding(role);
    return;
  }

  activePage.value = roleToPageIndex.newcomer;
  showConfigCarousel.value = false;
  showRoleIntro.value = true;
  isMenuOpen.value = false;
  window.scrollTo({ top: 0, behavior: "auto" });

  clearRoleIntroTimer();
  roleIntroTimer = setTimeout(() => {
    showRoleIntro.value = false;
    roleIntroTimer = null;
  }, 3400);
};

const syncFaqPopularVisibility = async () => {
  const cloud = faqPopularCloudRef.value;
  if (!cloud) return;
  const { gsap } = await import("gsap");
  const hasQuery = faqQuery.value.trim().length > 0;

  gsap.killTweensOf(cloud);
  if (hasQuery) {
    gsap.to(cloud, {
      opacity: 0,
      y: -16,
      scale: 0.98,
      duration: 0.24,
      ease: "power2.out",
      onStart: () => {
        cloud.style.pointerEvents = "none";
      },
      onComplete: () => {
        cloud.style.display = "none";
      },
    });
    faqCloudTweens.forEach((tween) => tween?.pause?.());
    return;
  }

  cloud.style.display = "";
  gsap.fromTo(
    cloud,
    { opacity: 0, y: -10, scale: 0.985 },
    {
      opacity: 1,
      y: 0,
      scale: 1,
      duration: 0.3,
      ease: "power2.out",
      onComplete: () => {
        cloud.style.pointerEvents = "";
      },
    },
  );
  faqCloudTweens.forEach((tween) => tween?.resume?.());
};

const animateFaqAnswerIn = async () => {
  await nextTick();
  if (!faqAnswerRef.value || !selectedFaq.value) return;
  const { gsap } = await import("gsap");
  const card = faqAnswerRef.value;
  const title = card.querySelector<HTMLElement>("[data-faq-answer-title]");
  const text = card.querySelector<HTMLElement>("[data-faq-answer-text]");
  const children = [title, text].filter(Boolean);

  gsap.killTweensOf([card, ...children]);
  gsap
    .timeline({ defaults: { overwrite: "auto" } })
    .fromTo(
      card,
      { opacity: 0, y: 32, scale: 0.965, rotateX: -8, transformPerspective: 900 },
      { opacity: 1, y: 0, scale: 1, rotateX: 0, duration: 0.48, ease: "back.out(1.16)", clearProps: "transformPerspective" },
    )
    .fromTo(
      children,
      { opacity: 0, y: 14, filter: "blur(6px)" },
      { opacity: 1, y: 0, filter: "blur(0px)", duration: 0.34, stagger: 0.09, ease: "power3.out", clearProps: "filter" },
      "-=0.28",
    )
    .to(card, { scale: 1.008, duration: 0.18, ease: "sine.out", yoyo: true, repeat: 1 }, "-=0.04");
};

const checklistTimes = ["8:00", "10:00", "12:00", "14:00", "16:00", "18:00", "20:00", "22:00", "0:00"];

type ChecklistPendingAction = "complete" | "undo";

const checklistDays: ChecklistDay[] = [
  {
    id: "day-1",
    label: "День 1",
    tasks: [
      { id: "d1-1", title: "Заполнить анкету новичка" },
      { id: "d1-2", title: "Закрепить за собой ноутбук" },
      { id: "d1-3", title: "Встреча с буткемп-мастерами" },
      { id: "d1-4", title: "Агент Кибербезопасность" },
    ],
  },
  {
    id: "day-2",
    label: "День 2",
    tasks: [
      { id: "d2-1", title: "Пройти инструктажи по ГО и ЧС" },
      { id: "d2-2", title: "Пройти инструктаж по охране труда" },
      { id: "d2-3", title: "Очный инструктаж по пожарной безопасности" },
      { id: "d2-4", title: "Инструктаж по действиям в условиях ЧС" },
      { id: "d2-5", title: "Инструктаж на рабочем месте по пожарной безопасности" },
    ],
  },
  {
    id: "day-3",
    label: "День 3",
    tasks: [
      { id: "d3-1", title: "Конфиденциальная информация" },
      { id: "d3-2", title: "Вводный курс по управлению комплаенс-рисками в банке" },
      { id: "d3-3", title: "Заполнение профиля пульс" },
      { id: "d3-4", title: "Введение в ИИ Агенты" },
      { id: "d3-5", title: "Разработка мультиагентных систем для ИИT-архитекторов" },
      { id: "d3-6", title: "Работа с LLM GigaChat" },
      { id: "d3-7", title: "Знакомство с Бадди" },
    ],
  },
];

const partnerChecklistDays: ChecklistDay[] = [
  {
    id: "p-day-1",
    label: "День 1",
    tasks: [
      { id: "p1-1", title: "Ознакомиться с возможностями центра" },
      { id: "p1-2", title: "Изучить кейсы сотрудничества" },
    ],
  },
  {
    id: "p-day-2",
    label: "День 2",
    tasks: [
      { id: "p2-1", title: "Связаться с менеджером" },
      { id: "p2-2", title: "Обсудить формат взаимодействия" },
    ],
  },
];

type ChecklistViewState = "none" | "pending-complete" | "done" | "pending-undo";

const partnerChecklistOrder = ["p1-1", "p1-2", "p2-1", "p2-2"] as const;
const partnerChecklistPreviewTasks = computed<ChecklistTask[]>(() => {
  const tasks = [...partnerChecklistDays[0]!.tasks, ...partnerChecklistDays[1]!.tasks];
  return partnerChecklistOrder
    .map((id) => tasks.find((task) => task.id === id))
    .filter((task): task is ChecklistTask => Boolean(task));
});

const displayedChecklistDays = computed<ChecklistDay[]>(() =>
  currentPage.value.id === "partners" ? partnerChecklistDays : checklistDays,
);

const activeChecklistDay = ref(displayedChecklistDays.value[0]?.id ?? "day-1");
const checklistPending = ref<{ taskId: string; action: ChecklistPendingAction } | null>(null);
const checklistDoneMap = ref<Record<string, boolean>>(
  Object.fromEntries(
    [...checklistDays, ...partnerChecklistDays].flatMap((day) =>
      day.tasks.map((task) => [task.id, Boolean(task.defaultDone)] as const),
    ),
  ),
);
const activeChecklistDayData = computed<ChecklistDay>(() =>
  displayedChecklistDays.value.find((day) => day.id === activeChecklistDay.value) ?? displayedChecklistDays.value[0]!,
);
const checklistProgress = computed(() => {
  const total = activeChecklistDayData.value.tasks.length;
  const done = activeChecklistDayData.value.tasks.filter((task) => checklistDoneMap.value[task.id]).length;
  return `${done}/${total}`;
});
const checklistTimelineColumns = checklistTimes.length + 1;
const dayOneDesktopLayout = [
  { start: 1, span: 5 },
  { start: 2, span: 5 },
  { start: 3, span: 7 },
  { start: 5, span: 6 },
] as const;
const dayTwoDesktopLayout = [
  { start: 1, span: 4 },
  { start: 2, span: 4 },
  { start: 4, span: 5 },
  { start: 5, span: 4 },
  { start: 6, span: 4 },
] as const;
const dayThreeDesktopLayout = [
  { start: 1, span: 4 },
  { start: 2, span: 4 },
  { start: 3, span: 4 },
  { start: 4, span: 4 },
  { start: 5, span: 4 },
  { start: 6, span: 4 },
  { start: 6, span: 4 },
] as const;
const partnerPreviewDesktopLayout = [
  { start: 1, span: 8 },
  { start: 1, span: 6 },
  { start: 3, span: 6 },
  { start: 3, span: 6 },
] as const;
const partnerPreviewAlignRight = [false, false, false, false] as const;
const partnerDayOneDesktopLayout = [
  { start: 1, span: 6 },
  { start: 2, span: 6 },
] as const;
const partnerDayTwoDesktopLayout = [
  { start: 3, span: 6 },
  { start: 2, span: 6 },
] as const;

const checklistTaskPlacementStyle = (index: number, total: number, dayId: string, hasStatus = false) => {
  const toGridColumn = (placement: { start: number; span: number }) => `${placement.start} / span ${placement.span}`;

  if (dayId === "day-1") {
    const preset = dayOneDesktopLayout[index];
    if (preset) {
      return { gridColumn: toGridColumn(preset) };
    }
  }
  if (dayId === "day-2") {
    const preset = dayTwoDesktopLayout[index];
    if (preset) return { gridColumn: toGridColumn(preset) };
  }
  if (dayId === "day-3") {
    const preset = dayThreeDesktopLayout[index];
    if (preset) return { gridColumn: toGridColumn(preset) };
  }
  if (dayId === "p-day-1") {
    const preset = partnerDayOneDesktopLayout[index];
    if (preset) return { gridColumn: toGridColumn(preset) };
  }
  if (dayId === "p-day-2") {
    const preset = partnerDayTwoDesktopLayout[index];
    if (preset) return { gridColumn: toGridColumn(preset) };
  }
  if (dayId === "p-day-preview") {
    const preset = partnerPreviewDesktopLayout[index];
    if (preset) return { gridColumn: toGridColumn(preset) };
  }

  const maxStart = Math.max(1, checklistTimelineColumns - 2);
  const start =
    total <= 1
      ? 1
      : Math.min(maxStart, 1 + Math.round((index * (maxStart - 1)) / Math.max(1, total - 1)));
  return { gridColumn: `${start} / span 4` };
};
const checklistTaskAnchorsToRight = (index: number, dayId: string) => {
  if (dayId === "p-day-preview") {
    return partnerPreviewAlignRight[index] ?? false;
  }

  const layout =
    dayId === "day-1"
      ? dayOneDesktopLayout[index]
      : dayId === "day-2"
        ? dayTwoDesktopLayout[index]
        : dayId === "day-3"
          ? dayThreeDesktopLayout[index]
          : dayId === "p-day-1"
            ? partnerDayOneDesktopLayout[index]
            : dayId === "p-day-2"
              ? partnerDayTwoDesktopLayout[index]
              : null;

  return Boolean(layout && layout.start + layout.span >= checklistTimelineColumns - 1);
};
const isChecklistDone = (taskId: string) => Boolean(checklistDoneMap.value[taskId]);
const getChecklistPendingAction = (taskId: string): ChecklistPendingAction | null =>
  checklistPending.value?.taskId === taskId ? checklistPending.value.action : null;
const isChecklistPending = (taskId: string) => Boolean(getChecklistPendingAction(taskId));
const checklistStatusLabel = (taskId: string) => {
  const pendingAction = getChecklistPendingAction(taskId);
  if (pendingAction === "complete") return "Подтвердить выполнение";
  if (pendingAction === "undo") return "Отметить задачу как невыполненную?";
  return isChecklistDone(taskId) ? "Выполнено" : "";
};
const checklistHasStatus = (taskId: string) => checklistStatusLabel(taskId).length > 0;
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

const checklistViewState = (taskId: string): ChecklistViewState => {
  const pendingAction = getChecklistPendingAction(taskId);
  if (pendingAction === "complete") return "pending-complete";
  if (pendingAction === "undo") return "pending-undo";
  if (isChecklistDone(taskId)) return "done";
  return "none";
};

const checklistStatusLabelForView = (taskId: string) => {
  const state = checklistViewState(taskId);
  if (state === "pending-complete") return "Подтвердить выполнение";
  if (state === "pending-undo") return "Отметить задачу как невыполненную?";
  if (state === "done") return "Выполнено";
  return "";
};
const checklistHasStatusForView = (taskId: string) => checklistStatusLabelForView(taskId).length > 0;
const checklistIsDoneForView = (taskId: string) => checklistViewState(taskId) === "done";
const checklistIsPendingForView = (taskId: string) => {
  const state = checklistViewState(taskId);
  return state === "pending-complete" || state === "pending-undo";
};

watch(
  () => currentPage.value.id,
  () => {
    checklistPending.value = null;
    activeChecklistDay.value = displayedChecklistDays.value[0]?.id ?? "day-1";
  },
);

const eventFilters = [
  { label: "Разработка", tone: "bg-[#4f95f4] text-white" },
  { label: "Data-science", tone: "bg-[#9a78bd] text-white" },
  { label: "AI технологии", tone: "bg-[#334d7c] text-white" },
];

const events: EventCard[] = [
  { title: "Frontend-разбор интерфейсов", date: "12.05.2026", status: "Регистрация открыта", image: images.meetingRoom, category: "Разработка" },
  { title: "Backend-практикум", date: "14.05.2026", status: "Регистрация открыта", image: images.meetingRoom, category: "Разработка" },
  { title: "Введение в анализ данных", date: "18.05.2026", status: "Регистрация открыта", image: images.meetingRoom, category: "Data-science" },
  { title: "Модели и метрики", date: "21.05.2026", status: "Регистрация открыта", image: images.meetingRoom, category: "Data-science" },
  { title: "AI для продуктовых команд", date: "24.05.2026", status: "Регистрация открыта", image: images.meetingRoom, category: "AI технологии" },
  { title: "Промпт-инжиниринг на практике", date: "28.05.2026", status: "Регистрация открыта", image: images.meetingRoom, category: "AI технологии" },
];

const workspaceFilterGroups = [
  {
    key: "time",
    title: "Время",
    chips: [],
  },
  {
    key: "light",
    title: "Освещение",
    chips: ["Больше света", "Мягкий свет"],
  },
  {
    key: "format",
    title: "Формат",
    chips: ["Переговорная", "Тихая зона", "Open space"],
  },
] as const;

const workspaces: WorkspaceCard[] = [
  {
    title: "Место №7",
    subtitle: "Много света",
    image: images.meetingRoom,
    time: "18:00-20:00",
    light: "Больше света",
    format: "Переговорная",
  },
  {
    title: "Место №12",
    subtitle: "Тёплый мягкий свет",
    image: images.meetingRoom,
    time: "20:00-22:00",
    light: "Мягкий свет",
    format: "Тихая зона",
  },
  {
    title: "Место №3",
    subtitle: "Для командной работы",
    image: images.meetingRoom,
    time: "10:00-12:00",
    light: "Больше света",
    format: "Open space",
  },
  {
    title: "Место №15",
    subtitle: "У окна",
    image: images.meetingRoom,
    time: "18:00-20:00",
    light: "Больше света",
    format: "Тихая зона",
  },
  {
    title: "Место №18",
    subtitle: "Для встреч 4-6 человек",
    image: images.meetingRoom,
    time: "09:00-11:00",
    light: "Больше света",
    format: "Переговорная",
  },
  {
    title: "Место №19",
    subtitle: "У приватной стены",
    image: images.meetingRoom,
    time: "11:00-13:00",
    light: "Мягкий свет",
    format: "Переговорная",
  },
  {
    title: "Место №20",
    subtitle: "Тихая концентрация",
    image: images.meetingRoom,
    time: "13:00-15:00",
    light: "Мягкий свет",
    format: "Тихая зона",
  },
  {
    title: "Место №21",
    subtitle: "Солнечная сторона",
    image: images.meetingRoom,
    time: "15:00-17:00",
    light: "Больше света",
    format: "Тихая зона",
  },
  {
    title: "Место №22",
    subtitle: "Командный стол",
    image: images.meetingRoom,
    time: "17:00-19:00",
    light: "Больше света",
    format: "Open space",
  },
  {
    title: "Место №23",
    subtitle: "Для вечернего созвона",
    image: images.meetingRoom,
    time: "19:00-21:00",
    light: "Мягкий свет",
    format: "Open space",
  },
  {
    title: "Место №24",
    subtitle: "Рядом с окном",
    image: images.meetingRoom,
    time: "10:00-12:00",
    light: "Больше света",
    format: "Переговорная",
  },
  {
    title: "Место №25",
    subtitle: "Мини-переговорка",
    image: images.meetingRoom,
    time: "12:00-14:00",
    light: "Мягкий свет",
    format: "Переговорная",
  },
  {
    title: "Место №26",
    subtitle: "Глубокий фокус",
    image: images.meetingRoom,
    time: "14:00-16:00",
    light: "Мягкий свет",
    format: "Тихая зона",
  },
  {
    title: "Место №27",
    subtitle: "У настенной доски",
    image: images.meetingRoom,
    time: "16:00-18:00",
    light: "Больше света",
    format: "Open space",
  },
  {
    title: "Место №28",
    subtitle: "Для брейншторма",
    image: images.meetingRoom,
    time: "18:00-20:00",
    light: "Больше света",
    format: "Open space",
  },
  {
    title: "Место №29",
    subtitle: "Спокойная зона у стены",
    image: images.meetingRoom,
    time: "20:00-22:00",
    light: "Мягкий свет",
    format: "Тихая зона",
  },
  {
    title: "Место №30",
    subtitle: "Тихо и без бликов",
    image: images.meetingRoom,
    time: "08:00-10:00",
    light: "Мягкий свет",
    format: "Тихая зона",
  },
  {
    title: "Место №31",
    subtitle: "Поближе к команде",
    image: images.meetingRoom,
    time: "10:00-12:00",
    light: "Больше света",
    format: "Open space",
  },
  {
    title: "Место №32",
    subtitle: "Под быстрый sync",
    image: images.meetingRoom,
    time: "12:00-14:00",
    light: "Больше света",
    format: "Open space",
  },
  {
    title: "Место №33",
    subtitle: "Для 1:1 встречи",
    image: images.meetingRoom,
    time: "14:00-16:00",
    light: "Мягкий свет",
    format: "Переговорная",
  },
  {
    title: "Место №34",
    subtitle: "Послеобеденный фокус",
    image: images.meetingRoom,
    time: "16:00-18:00",
    light: "Мягкий свет",
    format: "Тихая зона",
  },
  {
    title: "Место №35",
    subtitle: "Под презентацию",
    image: images.meetingRoom,
    time: "18:00-20:00",
    light: "Больше света",
    format: "Переговорная",
  },
  {
    title: "Место №36",
    subtitle: "Тихий вечерний слот",
    image: images.meetingRoom,
    time: "20:00-22:00",
    light: "Мягкий свет",
    format: "Open space",
  },
];

const reviews: ReviewItem[] = [
  {
    author: "Александр",
    role: "Frontend-разработчик",
    quote: "Очень нравится работать в центре. Команда сильная, а процессы выстроены понятно.",
    durationMs: 4200,
  },
  {
    author: "Марина",
    role: "Data Scientist",
    quote: "Быстро влилась в проекты. Особенно ценю атмосферу и поддержку на старте.",
    durationMs: 3600,
  },
  {
    author: "Илья",
    role: "Backend-инженер",
    quote: "Классная инфраструктура, удобные рабочие места и много полезных внутренних мероприятий.",
    durationMs: 5000,
  },
];

const activeReviewIndex = ref(0);
const reviewProgress = ref(0);
const activeReview = computed<ReviewItem>(() => reviews[activeReviewIndex.value] ?? reviews[0]!);
const prevReview = computed<ReviewItem>(() => reviews[(activeReviewIndex.value - 1 + reviews.length) % reviews.length]!);
const nextReview = computed<ReviewItem>(() => reviews[(activeReviewIndex.value + 1) % reviews.length]!);

const activeEventFilters = ref<string[]>([]);
const activeEventFilterChips = computed(() =>
  eventFilters.filter((filter) => activeEventFilters.value.includes(filter.label)),
);

const isEventVisible = (event: EventCard) =>
  !activeEventFilters.value.length || activeEventFilters.value.includes(event.category);

const activeWorkspaceFilters = ref<string[]>([]);
const workspaceTimeFrom = ref("");
const workspaceTimeTo = ref("");
const activeWorkspaceFilterChips = computed(() =>
  workspaceFilterGroups
    .flatMap((group) => group.chips)
    .filter((chip) => activeWorkspaceFilters.value.includes(chip)),
);
const activeWorkspaceTimeChip = computed(() =>
  activeWorkspaceFilters.value.find((chip) => chip.includes("-")) ?? null,
);
const activeWorkspaceOptionChips = computed(() =>
  activeWorkspaceFilterChips.value.filter((chip) => !chip.includes("-")),
);
const isWorkspaceVisible = (workspace: WorkspaceCard) => {
  if (!activeWorkspaceFilters.value.length) return true;
  const activeTime = activeWorkspaceFilters.value.find((chip) => chip.includes("-"));
  const activeLights = activeWorkspaceFilters.value.filter((chip) => chip === "Больше света" || chip === "Мягкий свет");
  const activeFormats = activeWorkspaceFilters.value.filter((chip) => chip === "Переговорная" || chip === "Тихая зона" || chip === "Open space");

  if (activeTime) {
    const toMinutes = (value: string) => {
      const [hRaw, mRaw] = value.split(":");
      const h = Number(hRaw);
      const m = Number(mRaw);
      if (!Number.isFinite(h) || !Number.isFinite(m)) return null;
      return h * 60 + m;
    };
    const parseRange = (range: string) => {
      const [start, end] = range.split("-");
      if (!start || !end) return null;
      const startMin = toMinutes(start);
      const endMin = toMinutes(end);
      if (startMin == null || endMin == null) return null;
      return { start: startMin, end: endMin };
    };
    const wanted = parseRange(activeTime);
    const slot = parseRange(workspace.time);
    if (!wanted || !slot) return false;
    const overlaps = Math.max(wanted.start, slot.start) < Math.min(wanted.end, slot.end);
    if (!overlaps) return false;
  }
  if (activeLights.length && activeLights.every((light) => light !== workspace.light)) return false;
  if (activeFormats.length && activeFormats.every((format) => format !== workspace.format)) return false;
  return true;
};
const workspaceChipTone = (chip: string) => {
  if (chip.includes("свет")) return "bg-[#4f95f4] text-white";
  if (chip.includes("-")) return "bg-[#6ea9f6] text-white";
  return "bg-[#8c72b5] text-white";
};
const applyWorkspaceCustomTime = async () => {
  if (!workspaceTimeFrom.value || !workspaceTimeTo.value) return;
  const normalized = `${workspaceTimeFrom.value}-${workspaceTimeTo.value}`;

  const state = await getWorkspaceFlipState();
  activeWorkspaceFilters.value = activeWorkspaceFilters.value.filter((item) => !item.includes("-"));
  activeWorkspaceFilters.value = [...activeWorkspaceFilters.value, normalized];
  await animateFilteredWorkspaces(state);
  await animateWorkspaceFilterSelectionFeedback();
};

const getWorkspaceFlipState = async () => {
  if (!workspaceListRef.value) return null;

  const { gsap } = await import("gsap");
  const { Flip } = await import("gsap/Flip");
  gsap.registerPlugin(Flip);

  const cards = workspaceListRef.value.querySelectorAll<HTMLElement>("[data-workspace-card]");
  return Flip.getState(cards);
};

const animateFilteredWorkspaces = async (state: any) => {
  await nextTick();
  if (!workspaceListRef.value || !state) return;

  const { gsap } = await import("gsap");
  const { Flip } = await import("gsap/Flip");
  gsap.registerPlugin(Flip);

  const cards = workspaceListRef.value.querySelectorAll<HTMLElement>("[data-workspace-card]");
  Flip.from(state, {
    targets: cards,
    duration: 0.48,
    ease: "power2.inOut",
    absolute: true,
    absoluteOnLeave: true,
    stagger: 0.035,
    onEnter: (elements) =>
      gsap.fromTo(
        elements,
        { opacity: 0, scale: 0.94, y: 12 },
        { opacity: 1, scale: 1, y: 0, duration: 0.32, ease: "power2.out", stagger: 0.03 },
      ),
    onLeave: (elements) =>
      gsap.to(elements, {
        opacity: 0,
        scale: 0.92,
        y: -10,
        duration: 0.22,
        ease: "power1.in",
        stagger: 0.02,
      }),
  });
};

const animateWorkspaceFilterSelectionFeedback = async () => {
  await nextTick();
  const { gsap } = await import("gsap");
  const filterButton = pageRef.value?.querySelector<HTMLElement>("[data-workspace-filter]");

  if (filterButton) {
    gsap.fromTo(
      filterButton,
      { scale: 1 },
      { scale: 1.08, duration: 0.14, ease: "power2.out", yoyo: true, repeat: 1, overwrite: "auto" },
    );
  }

  const selectedChips =
    workspaceSelectedFiltersRowRef.value?.querySelectorAll<HTMLElement>("[data-workspace-selected-filter-chip]") ?? [];
  if (selectedChips.length) {
    gsap.killTweensOf(selectedChips);
    gsap.fromTo(
      selectedChips,
      { opacity: 0, x: -8, scale: 0.96 },
      { opacity: 1, x: 0, scale: 1, duration: 0.28, stagger: 0.045, ease: "power2.out", overwrite: "auto" },
    );
  }
};

const toggleWorkspaceFilter = async (filter: string | null) => {
  const state = await getWorkspaceFlipState();
  if (!filter) {
    activeWorkspaceFilters.value = [];
    await animateFilteredWorkspaces(state);
    await animateWorkspaceFilterSelectionFeedback();
    return;
  }

  activeWorkspaceFilters.value = activeWorkspaceFilters.value.includes(filter)
    ? activeWorkspaceFilters.value.filter((item) => item !== filter)
    : [...activeWorkspaceFilters.value, filter];

  await animateFilteredWorkspaces(state);
  await animateWorkspaceFilterSelectionFeedback();
};

const toggleWorkspaceFilters = async () => {
  const { gsap } = await import("gsap");

  if (isWorkspaceFiltersOpen.value && workspaceFiltersPanelRef.value) {
    const chips = workspaceFiltersPanelRef.value.querySelectorAll<HTMLElement>("[data-workspace-filter-chip]");
    gsap
      .timeline({
        onComplete: () => {
          isWorkspaceFiltersOpen.value = false;
        },
      })
      .to(chips, {
        opacity: 0,
        x: -8,
        duration: 0.16,
        stagger: 0.02,
        ease: "power2.in",
      })
      .to(
        workspaceFiltersPanelRef.value,
        {
          opacity: 0,
          y: -8,
          scaleY: 0.94,
          duration: 0.18,
          ease: "power2.in",
        },
        "-=0.08",
      );
    return;
  }

  isWorkspaceFiltersOpen.value = true;
  await nextTick();

  const groups = workspaceFiltersPanelRef.value?.querySelectorAll<HTMLElement>("[data-workspace-filter-group-title]") ?? [];
  const chips = workspaceFiltersPanelRef.value?.querySelectorAll<HTMLElement>("[data-workspace-filter-chip]") ?? [];

  gsap
    .timeline({ defaults: { ease: "power3.out" } })
    .fromTo(
      workspaceFiltersPanelRef.value,
      { opacity: 0, y: -8, scaleY: 0.92, transformOrigin: "top left" },
      { opacity: 1, y: 0, scaleY: 1, duration: 0.24 },
    )
    .fromTo(groups, { opacity: 0, x: -6 }, { opacity: 1, x: 0, duration: 0.2, stagger: 0.05 }, "-=0.14")
    .fromTo(
      chips,
      { opacity: 0, x: -10 },
      { opacity: 1, x: 0, duration: 0.28, stagger: 0.03, ease: "back.out(1.3)" },
      "-=0.12",
    );
};

const getEventsFlipState = async () => {
  if (!eventsListRef.value) return null;

  const { gsap } = await import("gsap");
  const { Flip } = await import("gsap/Flip");
  gsap.registerPlugin(Flip);

  const cards = eventsListRef.value.querySelectorAll<HTMLElement>("[data-events-card]");
  return Flip.getState(cards);
};

const animateFilteredEvents = async (state: any) => {
  await nextTick();
  if (!eventsListRef.value || !state) return;

  const { gsap } = await import("gsap");
  const { Flip } = await import("gsap/Flip");
  gsap.registerPlugin(Flip);

  const cards = eventsListRef.value.querySelectorAll<HTMLElement>("[data-events-card]");
  Flip.from(state, {
    targets: cards,
    duration: 0.48,
    ease: "power2.inOut",
    absolute: true,
    absoluteOnLeave: true,
    stagger: 0.035,
    onEnter: (elements) =>
      gsap.fromTo(
        elements,
        { opacity: 0, scale: 0.94, y: 12 },
        { opacity: 1, scale: 1, y: 0, duration: 0.32, ease: "power2.out", stagger: 0.03 },
      ),
    onLeave: (elements) =>
      gsap.to(elements, {
        opacity: 0,
        scale: 0.92,
        y: -10,
        duration: 0.22,
        ease: "power1.in",
        stagger: 0.02,
      }),
  });
};

const animateFilterSelectionFeedback = async () => {
  await nextTick();
  const { gsap } = await import("gsap");
  const filterButton = pageRef.value?.querySelector<HTMLElement>("[data-events-filter]");

  if (filterButton) {
    gsap.fromTo(
      filterButton,
      { scale: 1 },
      { scale: 1.08, duration: 0.14, ease: "power2.out", yoyo: true, repeat: 1, overwrite: "auto" },
    );
  }

  const selectedChips = selectedFiltersRowRef.value?.querySelectorAll<HTMLElement>("[data-selected-filter-chip]") ?? [];
  if (selectedChips.length) {
    gsap.killTweensOf(selectedChips);
    gsap.fromTo(
      selectedChips,
      { opacity: 0, x: -8, scale: 0.96 },
      { opacity: 1, x: 0, scale: 1, duration: 0.28, stagger: 0.045, ease: "power2.out", overwrite: "auto" },
    );
  }
};

const selectEventFilter = async (filter: string | null) => {
  const state = await getEventsFlipState();

  if (!filter) {
    activeEventFilters.value = [];
    await animateFilteredEvents(state);
    await animateFilterSelectionFeedback();
    return;
  }

  activeEventFilters.value = activeEventFilters.value.includes(filter)
    ? activeEventFilters.value.filter((item) => item !== filter)
    : [...activeEventFilters.value, filter];

  await animateFilteredEvents(state);
  await animateFilterSelectionFeedback();
};

const toggleEventFilters = async () => {
  const { gsap } = await import("gsap");

  if (isEventFiltersOpen.value && eventFiltersPanelRef.value) {
    const chips = eventFiltersPanelRef.value.querySelectorAll<HTMLElement>("[data-events-filter-chip]");
    gsap
      .timeline({
        onComplete: () => {
          isEventFiltersOpen.value = false;
        },
      })
      .to(chips, {
        opacity: 0,
        x: -8,
        duration: 0.16,
        stagger: 0.035,
        ease: "power2.in",
      })
      .to(eventFiltersPanelRef.value, {
        opacity: 0,
        y: -8,
        scaleY: 0.94,
        duration: 0.18,
        ease: "power2.in",
      }, "-=0.08");
    return;
  }

  isEventFiltersOpen.value = true;
  await nextTick();

  const chips = eventFiltersPanelRef.value?.querySelectorAll<HTMLElement>("[data-events-filter-chip]") ?? [];
  gsap
    .timeline({ defaults: { ease: "power3.out" } })
    .fromTo(
      eventFiltersPanelRef.value,
      { opacity: 0, y: -8, scaleY: 0.92, transformOrigin: "top left" },
      { opacity: 1, y: 0, scaleY: 1, duration: 0.24 },
    )
    .fromTo(
      chips,
      { opacity: 0, x: -10 },
      { opacity: 1, x: 0, duration: 0.28, stagger: 0.055, ease: "back.out(1.4)" },
      "-=0.1",
    );
};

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

let cleanupAnimations: (() => void) | undefined;
let cleanupHoverEffects: (() => void) | undefined;
let cleanupMobileGallery: (() => void) | undefined;
let menuTimeline: any;
let faqCloudTweens: any[] = [];
let globalPhotoSkewResetTween: any;

const attachHoverAnimations = (gsap: any) => {
  if (!pageRef.value || !window.matchMedia("(hover: hover)").matches) {
    return () => undefined;
  }

  const cleanupFns: Array<() => void> = [];
  const bindHoverLift = (
    selector: string,
    options: { y: number; scale: number; durationIn: number; durationOut: number },
  ) => {
    const nodes = pageRef.value?.querySelectorAll<HTMLElement>(selector) ?? [];
    nodes.forEach((node) => {
      const onEnter = () => {
        gsap.to(node, {
          y: options.y,
          scale: options.scale,
          duration: options.durationIn,
          ease: "power2.out",
          overwrite: "auto",
        });
      };
      const onLeave = () => {
        gsap.to(node, {
          y: 0,
          scale: 1,
          duration: options.durationOut,
          ease: "power3.out",
          overwrite: "auto",
        });
      };

      node.addEventListener("mouseenter", onEnter);
      node.addEventListener("mouseleave", onLeave);
      node.addEventListener("focus", onEnter);
      node.addEventListener("blur", onLeave);

      cleanupFns.push(() => {
        node.removeEventListener("mouseenter", onEnter);
        node.removeEventListener("mouseleave", onLeave);
        node.removeEventListener("focus", onEnter);
        node.removeEventListener("blur", onLeave);
        gsap.killTweensOf(node);
      });
    });
  };

  bindHoverLift(".worker-card", { y: -9, scale: 1.018, durationIn: 0.24, durationOut: 0.32 });
  bindHoverLift("[data-checklist-task]", { y: -6, scale: 1.01, durationIn: 0.2, durationOut: 0.28 });
  bindHoverLift("[data-checklist-day]", { y: -4, scale: 1.01, durationIn: 0.2, durationOut: 0.26 });
  bindHoverLift("[data-events-card]", { y: -8, scale: 1.015, durationIn: 0.22, durationOut: 0.3 });
  bindHoverLift("[data-events-filter-chip]", { y: -4, scale: 1.01, durationIn: 0.18, durationOut: 0.24 });
  bindHoverLift("[data-selected-filter-chip]", { y: -3, scale: 1.01, durationIn: 0.18, durationOut: 0.24 });
  bindHoverLift("[data-workspace-card]", { y: -8, scale: 1.015, durationIn: 0.22, durationOut: 0.3 });
  bindHoverLift("[data-workspace-filter-chip]", { y: -4, scale: 1.01, durationIn: 0.18, durationOut: 0.24 });
  bindHoverLift("[data-workspace-selected-filter-chip]", { y: -3, scale: 1.01, durationIn: 0.18, durationOut: 0.24 });
  bindHoverLift("[data-faq-popular]", { y: -5, scale: 1.015, durationIn: 0.2, durationOut: 0.28 });
  bindHoverLift("[data-faq-suggestion]", { y: -3, scale: 1.01, durationIn: 0.18, durationOut: 0.24 });

  return () => {
    cleanupFns.forEach((cleanup) => cleanup());
  };
};

const switchRole = async () => {
  activePage.value = (activePage.value + 1) % pages.length;
  await nextTick();
  if (isMenuOpen.value && cardsRef.value) {
    const { gsap } = await import("gsap");
    const cards = cardsRef.value.querySelectorAll(".content-card");
    gsap.fromTo(cards, { opacity: 0, y: 26 }, { opacity: 1, y: 0, stagger: 0.07, duration: 0.36, ease: "power2.out" });
  }
};

const toggleMenu = () => {
  isMenuOpen.value = !isMenuOpen.value;
};

const goToTop = () => {
  isMenuOpen.value = false;
  const target = rootRef.value ?? pageRef.value;
  if (target) {
    target.scrollIntoView({ behavior: "smooth", block: "start" });
    return;
  }
  window.scrollTo({ top: 0, behavior: "smooth" });
};

const onKeyDown = (event: KeyboardEvent) => {
  if (event.key === "Escape") isMenuOpen.value = false;
};

const getSectionByKey = (key?: SectionKey) => {
  if (!key) return null;

  switch (key) {
    case "cards":
      return cardsSectionRef.value;
    case "events":
      return eventsSectionRef.value;
    case "reviews":
      return reviewsSectionRef.value;
    case "checklist":
      return checklistSectionRef.value;
    case "contacts":
      return contactsSectionRef.value;
    case "faq":
      return faqSectionRef.value;
    case "workspace":
      return workspaceSectionRef.value;
    default:
      return null;
  }
};

let reviewProgressTimer: number | undefined;
let reviewAutoTimer: number | undefined;
let reviewTouchStartX: number | null = null;

const clearReviewTimers = () => {
  if (reviewProgressTimer) {
    window.clearInterval(reviewProgressTimer);
    reviewProgressTimer = undefined;
  }
  if (reviewAutoTimer) {
    window.clearTimeout(reviewAutoTimer);
    reviewAutoTimer = undefined;
  }
};

const animateActiveReviewIn = async () => {
  await nextTick();
  if (!reviewsCardRef.value) return;
  const { gsap } = await import("gsap");
  const card = reviewsCardRef.value;
  const nodes = card.querySelectorAll<HTMLElement>("[data-review-node]");
  gsap.killTweensOf([card, ...nodes]);
  gsap
    .timeline({ defaults: { overwrite: "auto" } })
    .fromTo(card, { opacity: 0, y: 18, scale: 0.985 }, { opacity: 1, y: 0, scale: 1, duration: 0.32, ease: "power3.out" })
    .fromTo(nodes, { opacity: 0, y: 10 }, { opacity: 1, y: 0, duration: 0.24, stagger: 0.06, ease: "power2.out" }, "-=0.2");
};

const startReviewTimers = () => {
  clearReviewTimers();
  const duration = activeReview.value.durationMs;
  const startedAt = Date.now();
  reviewProgress.value = 0;

  reviewProgressTimer = window.setInterval(() => {
    const elapsed = Date.now() - startedAt;
    reviewProgress.value = Math.min(1, elapsed / duration);
  }, 50);

  reviewAutoTimer = window.setTimeout(() => {
    activeReviewIndex.value = (activeReviewIndex.value + 1) % reviews.length;
  }, duration);
};

const goToReview = (index: number) => {
  const safeIndex = ((index % reviews.length) + reviews.length) % reviews.length;
  if (safeIndex === activeReviewIndex.value) return;
  activeReviewIndex.value = safeIndex;
};

const onReviewTouchStart = (event: TouchEvent) => {
  reviewTouchStartX = event.touches[0]?.clientX ?? null;
};

const onReviewTouchEnd = (event: TouchEvent) => {
  if (reviewTouchStartX == null) return;
  const endX = event.changedTouches[0]?.clientX ?? reviewTouchStartX;
  const deltaX = endX - reviewTouchStartX;
  reviewTouchStartX = null;
  if (Math.abs(deltaX) < 34) return;
  if (deltaX < 0) goToReview(activeReviewIndex.value + 1);
  else goToReview(activeReviewIndex.value - 1);
};

const hasMenuCardTarget = (card: RoleCard) => Boolean(getSectionByKey(card.sectionKey));

const navigateFromMenu = (card: RoleCard) => {
  const target = getSectionByKey(card.sectionKey);
  if (!target) return;

  isMenuOpen.value = false;
  window.setTimeout(() => {
    target.scrollIntoView({ behavior: "smooth", block: "start" });
  }, 160);
};


watch(isMenuOpen, (opened) => {
  if (!menuTimeline) return;
  if (opened) {
    menuTimeline.play(0);
    return;
  }
  menuTimeline.reverse();
});

watch(
  () => currentPage.value.id,
  async () => {
    visibleCooperationItems.value = 2;
    await nextTick();
    await animateCooperationCards(0);
  },
);

watch(
  () => faqQuery.value,
  () => {
    syncFaqPopularVisibility();
  },
);

watch(
  () => selectedFaq.value?.question,
  () => {
    animateFaqAnswerIn();
  },
);

watch(
  () => activeReviewIndex.value,
  () => {
    startReviewTimers();
    animateActiveReviewIn();
  },
);

const initializeLandingExperience = async () => {
  if (landingInitialized.value) return;
  const { gsap } = await import("gsap");
  const { ScrollTrigger } = await import("gsap/ScrollTrigger");
  gsap.registerPlugin(ScrollTrigger);

  if (!pageRef.value || !rootRef.value) return;
  landingInitialized.value = true;
  startReviewTimers();

  const landingCtx = gsap.context(() => {
    const heroItems = pageRef.value?.querySelectorAll<HTMLElement>("[data-hero-fade]") ?? [];
    const cards = pageRef.value?.querySelectorAll<HTMLElement>(".worker-card") ?? [];
    const introTimeline = gsap.timeline({ defaults: { ease: "power3.out" } });
    if (heroItems.length) {
      introTimeline.from(heroItems, {
        opacity: 0,
        y: 26,
        filter: "blur(8px)",
        duration: 0.72,
        stagger: 0.1,
      });
    }
    if (cards.length) {
      introTimeline.from(
        cards,
        {
          opacity: 0,
          y: 34,
          scale: 0.965,
          filter: "blur(6px)",
          duration: 0.62,
          stagger: 0.08,
          clearProps: "filter,transform",
        },
        "-=0.28",
      );
    }
  }, pageRef.value);

  let eventsObserver: IntersectionObserver | undefined;
  const eventsCtx = gsap.context(() => {
    const section = eventsSectionRef.value;
    if (!section) return;

    const title = section.querySelector<HTMLElement>("[data-events-title]");
    const filters = section.querySelectorAll<HTMLElement>("[data-events-filter]");
    const cards = section.querySelectorAll<HTMLElement>("[data-events-card]");
    if (!title) return;

    gsap.set([title, ...filters, ...cards], { opacity: 0, y: 28 });

    eventsObserver = new IntersectionObserver(
      ([entry]) => {
        if (!entry?.isIntersecting) return;
        eventsObserver?.disconnect();

        gsap
          .timeline({ defaults: { ease: "power3.out" } })
          .to(title, { opacity: 1, y: 0, duration: 0.44 })
          .to(filters, { opacity: 1, y: 0, duration: 0.36, stagger: 0.08 }, "-=0.18")
          .to(cards, { opacity: 1, y: 0, scale: 1, duration: 0.48, stagger: 0.1 }, "-=0.14");
      },
      { threshold: 0.22 },
    );

    eventsObserver.observe(section);
  }, pageRef.value);

  let workspaceObserver: IntersectionObserver | undefined;
  const workspaceCtx = gsap.context(() => {
    const section = workspaceSectionRef.value;
    if (!section) return;

    const title = section.querySelector<HTMLElement>("[data-workspace-title]");
    const filters = section.querySelectorAll<HTMLElement>("[data-workspace-filter]");
    const chips = section.querySelectorAll<HTMLElement>("[data-workspace-selected-filter-chip]");
    const cards = section.querySelectorAll<HTMLElement>("[data-workspace-card]");
    if (!title) return;

    gsap.set([title, ...filters, ...chips, ...cards], { opacity: 0, y: 28 });

    workspaceObserver = new IntersectionObserver(
      ([entry]) => {
        if (!entry?.isIntersecting) return;
        workspaceObserver?.disconnect();

        gsap
          .timeline({ defaults: { ease: "power3.out" } })
          .to(title, { opacity: 1, y: 0, duration: 0.44 })
          .to(filters, { opacity: 1, y: 0, duration: 0.36, stagger: 0.08 }, "-=0.18")
          .to(chips, { opacity: 1, y: 0, duration: 0.28, stagger: 0.05 }, "-=0.18")
          .to(cards, { opacity: 1, y: 0, scale: 1, duration: 0.48, stagger: 0.1 }, "-=0.12");
      },
      { threshold: 0.22 },
    );

    workspaceObserver.observe(section);
  }, pageRef.value);

  const allPagePhotos = officeGallerySectionRef.value?.querySelectorAll<HTMLElement>("[data-office-photo]") ?? [];
  if (allPagePhotos.length) {
    gsap.set(allPagePhotos, { clearProps: "transform,transformOrigin" });
  }

  const officeGalleryCtx = gsap.context(() => {
    const section = officeGallerySectionRef.value;
    const track = officeGalleryTrackRef.value;
    if (!section || !track) return;
    gsap.set(track, { clearProps: "transform" });
    const cards = Array.from(track.querySelectorAll<HTMLElement>(".office-gallery-card"));
    const photos = cards
      .map((card) => card.querySelector<HTMLElement>("[data-office-photo]"))
      .filter((photo): photo is HTMLElement => Boolean(photo));
    const scrollRoot = section.querySelector<HTMLElement>(".office-gallery-scroll");
    if (!cards.length || !scrollRoot) return;

    gsap.set(cards, { opacity: 0, y: 26, scale: 0.97 });
    gsap.set(cards, { transformOrigin: "50% 50%" });
    gsap.set(photos, { transformOrigin: "50% 50%" });

    let officeGalleryObserver: IntersectionObserver | undefined;
    officeGalleryObserver = new IntersectionObserver(
      ([entry]) => {
        if (!entry?.isIntersecting) return;
        officeGalleryObserver?.disconnect();
        gsap.to(cards, {
          opacity: 1,
          y: 0,
          scale: 1,
          duration: 0.48,
          stagger: 0.08,
          ease: "power3.out",
          overwrite: "auto",
        });
      },
      { threshold: 0.2 },
    );
    officeGalleryObserver.observe(section);

    const skewProxy = { skewX: 0 };
    const setCardsSkew = gsap.quickSetter(cards, "skewX", "deg");
    const setPhotosSkew = gsap.quickSetter(photos, "skewX", "deg");
    const clampSkew = gsap.utils.clamp(-10, 10);
    let lastScrollLeft = scrollRoot.scrollLeft;
    let lastTime = performance.now();
    let rafId = 0;

    const applyVelocitySkew = () => {
      rafId = 0;
      const now = performance.now();
      const dt = Math.max(16, now - lastTime);
      const deltaX = scrollRoot.scrollLeft - lastScrollLeft;
      const velocity = (deltaX / dt) * 1000;
      const nextSkew = clampSkew(velocity / -80);

      if (Math.abs(nextSkew) > Math.abs(skewProxy.skewX)) {
        skewProxy.skewX = nextSkew;
        globalPhotoSkewResetTween?.kill?.();
        globalPhotoSkewResetTween = gsap.to(skewProxy, {
          skewX: 0,
          duration: 0.62,
          ease: "power3.out",
          overwrite: true,
          onUpdate: () => {
            setCardsSkew(skewProxy.skewX);
            setPhotosSkew(skewProxy.skewX * 1.14);
          },
        });
      }

      lastScrollLeft = scrollRoot.scrollLeft;
      lastTime = now;
    };

    const onGalleryScroll = () => {
      if (rafId) return;
      rafId = window.requestAnimationFrame(applyVelocitySkew);
    };

    scrollRoot.addEventListener("scroll", onGalleryScroll, { passive: true });
    window.addEventListener("resize", onGalleryScroll);

    cleanupMobileGallery = () => {
      officeGalleryObserver?.disconnect();
      if (rafId) {
        window.cancelAnimationFrame(rafId);
        rafId = 0;
      }
      scrollRoot.removeEventListener("scroll", onGalleryScroll);
      window.removeEventListener("resize", onGalleryScroll);
      setCardsSkew(0);
      setPhotosSkew(0);
    };
  }, pageRef.value);

  let reviewsObserver: IntersectionObserver | undefined;
  const reviewsCtx = gsap.context(() => {
    const section = reviewsSectionRef.value;
    if (!section) return;
    const title = section.querySelector<HTMLElement>("[data-reviews-title]");
    const card = section.querySelector<HTMLElement>("[data-reviews-card]");
    const progress = section.querySelector<HTMLElement>("[data-reviews-progress]");
    if (!title || !card || !progress) return;
    gsap.set([title, card, progress], { opacity: 0, y: 20 });
    reviewsObserver = new IntersectionObserver(
      ([entry]) => {
        if (!entry?.isIntersecting) return;
        reviewsObserver?.disconnect();
        gsap
          .timeline({ defaults: { ease: "power3.out" } })
          .to(title, { opacity: 1, y: 0, duration: 0.34 })
          .to(card, { opacity: 1, y: 0, duration: 0.38 }, "-=0.16")
          .to(progress, { opacity: 1, y: 0, duration: 0.28 }, "-=0.14");
      },
      { threshold: 0.24 },
    );
    reviewsObserver.observe(section);
  }, pageRef.value);

  const menuCtx = gsap.context(() => {
    menuTimeline = gsap
      .timeline({
        paused: true,
        defaults: { ease: "power3.out" },
        onStart: () => {
          if (menuContentRef.value) gsap.set(menuContentRef.value, { pointerEvents: "auto" });
        },
        onReverseComplete: () => {
          if (menuContentRef.value) gsap.set(menuContentRef.value, { pointerEvents: "none" });
        },
      })
      .fromTo(menuContentRef.value, { opacity: 0, y: 90 }, { opacity: 1, y: 0, duration: 0.42 }, 0)
      .fromTo(".top-fade", { opacity: 0, y: 18 }, { opacity: 1, y: 0, duration: 0.3 }, 0.04)
      .fromTo(
        ".content-card",
        { opacity: 0, y: 26, scale: 0.965 },
        { opacity: 1, y: 0, scale: 1, duration: 0.36, stagger: 0.06 },
        0.08,
      );
  }, rootRef.value);

  let checklistObserver: IntersectionObserver | undefined;
  const checklistCtx = gsap.context(() => {
    const section = checklistSectionRef.value;
    if (!section) return;

    const title = section.querySelector<HTMLElement>("[data-checklist-title]");
    const tabs = section.querySelectorAll<HTMLElement>("[data-checklist-day]");
    const times = section.querySelectorAll<HTMLElement>("[data-checklist-time]");
    const cards = section.querySelectorAll<HTMLElement>("[data-checklist-task]");
    if (!title) return;

    gsap.set([title, ...tabs, ...times, ...cards], { opacity: 0, y: 22 });
    checklistObserver = new IntersectionObserver(
      ([entry]) => {
        if (!entry?.isIntersecting) return;
        checklistObserver?.disconnect();

        gsap
          .timeline({ defaults: { ease: "power3.out" } })
          .to(title, { opacity: 1, y: 0, duration: 0.35 })
          .to(tabs, { opacity: 1, y: 0, duration: 0.3, stagger: 0.06 }, "-=0.18")
          .to(times, { opacity: 1, y: 0, duration: 0.28, stagger: 0.025 }, "-=0.16")
          .to(cards, { opacity: 1, x: 0, y: 0, duration: 0.44, stagger: 0.07 }, "-=0.12");
      },
      { threshold: 0.24 },
    );

    checklistObserver.observe(section);
  }, pageRef.value);

  let faqObserver: IntersectionObserver | undefined;
  const faqCtx = gsap.context(() => {
    const section = faqSectionRef.value;
    if (!section) return;
    const title = section.querySelector<HTMLElement>("[data-faq-title]");
    const subtitle = section.querySelector<HTMLElement>("[data-faq-subtitle]");
    const search = section.querySelector<HTMLElement>("[data-faq-search]");
    const chips = section.querySelectorAll<HTMLElement>("[data-faq-popular]");
    if (!title || !subtitle || !search || !chips.length) return;

    gsap.set([title, subtitle, search, ...chips], { opacity: 0, y: 24 });
    faqObserver = new IntersectionObserver(
      ([entry]) => {
        if (!entry?.isIntersecting) return;
        faqObserver?.disconnect();
        gsap
          .timeline({ defaults: { ease: "power3.out" } })
          .to(title, { opacity: 1, y: 0, duration: 0.36 })
          .to(subtitle, { opacity: 1, y: 0, duration: 0.3 }, "-=0.18")
          .to(search, { opacity: 1, y: 0, duration: 0.32 }, "-=0.16")
          .to(chips, { opacity: 1, y: 0, duration: 0.4, stagger: 0.06 }, "-=0.16");
      },
      { threshold: 0.28 },
    );
    faqObserver.observe(section);
  }, pageRef.value);

  if (!window.matchMedia("(max-width: 639px)").matches) {
    const faqChips = faqPopularCloudRef.value?.querySelectorAll<HTMLElement>("[data-faq-popular]") ?? [];
    faqCloudTweens = [...faqChips].map((chip, index) =>
      gsap.to(chip, {
        y: index % 2 === 0 ? -8 : 8,
        x: index % 3 === 0 ? 14 : -14,
        rotate: index % 2 === 0 ? 1.8 : -1.8,
        duration: 2.2 + (index % 4) * 0.3,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
        delay: index * 0.06,
      }),
    );
  }
  cleanupHoverEffects = attachHoverAnimations(gsap);

  cleanupAnimations = () => {
    cleanupMobileGallery?.();
    cleanupMobileGallery = undefined;
    eventsObserver?.disconnect();
    workspaceObserver?.disconnect();
    reviewsObserver?.disconnect();
    checklistObserver?.disconnect();
    faqObserver?.disconnect();
    clearReviewTimers();
    faqCloudTweens.forEach((tween) => tween?.kill?.());
    faqCloudTweens = [];
    globalPhotoSkewResetTween?.kill?.();
    globalPhotoSkewResetTween = undefined;
    cleanupHoverEffects?.();
    landingCtx.revert();
    eventsCtx.revert();
    workspaceCtx.revert();
    officeGalleryCtx.revert();
    reviewsCtx.revert();
    menuCtx.revert();
    checklistCtx.revert();
    faqCtx.revert();
  };

  window.addEventListener("keydown", onKeyDown);
};

onMounted(async () => {
  if (isLandingVisible.value) {
    await nextTick();
    await initializeLandingExperience();
  }
});

watch([showConfigCarousel, showRoleIntro], ([carouselVisible, introVisible]) => {
  if (typeof document === "undefined") return;
  document.body.style.overflow = carouselVisible || introVisible ? "hidden" : "";
}, { immediate: true });

watch(isLandingVisible, async (visible) => {
  if (visible) {
    await nextTick();
    await initializeLandingExperience();
  }
});

onUnmounted(() => {
  clearRoleIntroTimer();
  cleanupAnimations?.();
  window.removeEventListener("keydown", onKeyDown);
  if (typeof document !== "undefined") {
    document.body.style.overflow = "";
  }
});
</script>

<template>
  <Carousel v-if="showConfigCarousel" class="min-h-screen w-full" @select-config="applyLandingConfig" />
  <div v-else-if="showRoleIntro" class="min-h-screen overflow-hidden bg-black">
    <RollerCoaster text="Добро пожаловать в Сбер" :lines-count="9" />
  </div>
  <div
    v-else
    ref="rootRef"
    class="relative min-h-screen overflow-hidden text-zinc-900"
    :class="currentPage.id === 'partners' ? 'bg-[#07090f]' : 'bg-[#f4f4f4]'"
  >
    <main
      ref="pageRef"
      class="min-h-dvh pb-[122px]"
      :class="currentPage.id === 'partners' ? 'bg-[#07090f]' : 'bg-[#f4f4f4]'"
    >
      <section
        v-if="currentPage.id !== 'partners'"
        class="relative z-20 overflow-visible bg-[#f4f4f4] px-0 pb-0 pt-0"
      >
        <div class="employee-hero w-full">
          <img
            :src="images.employeeHeroVector"
            alt=""
            aria-hidden="true"
            class="employee-hero-art"
            loading="eager"
            decoding="async"
          />

          <div class="employee-hero-content mx-auto text-left md:-translate-x-20 md:-translate-y-15">
            <p data-hero-fade class="m-0 flex items-center justify-start gap-2 text-[11px] font-semibold leading-none text-white/65 sm:text-[13px]">
              <img :src="images.statusSmileIcon" alt="" aria-hidden="true" class="employee-hero-status-icon" loading="eager" decoding="async" />
              <span>Сейчас работает 10 человек</span>
            </p>
            <div class="mt-1.5 flex max-w-[min(100%,720px)] flex-col items-start justify-start gap-y-1 sm:flex-row sm:flex-wrap sm:items-center sm:gap-x-2">
              <h1 data-hero-fade class="m-0 text-balance text-[22px] font-bold leading-[1.08] text-white sm:text-[34px] lg:text-[38px]">
                Нижний Новгород, Костина 6
              </h1>
              <a
                data-hero-fade
                href="https://yandex.ru/maps/?text=Нижний%20Новгород%2C%20Костина%206"
                target="_blank"
                rel="noopener noreferrer"
                class="mt-1 inline-flex text-[14px] font-semibold leading-snug text-white/70 transition-colors hover:text-white/85 sm:mt-0 sm:text-[20px] sm:leading-none lg:text-[24px]"
              >
                Открыть в Яндекс Картах
              </a>
            </div>
          </div>

        </div>

        <div class="hero-board relative -mt-5 h-[300px] sm:-mt-6 sm:h-[380px] lg:-mt-8 lg:h-[460px]">
          <ClientOnly>
            <ExcalidrawBoard />
          </ClientOnly>
        </div>

        <div class="relative z-10 -mt-3 w-full overflow-hidden bg-black">
          <div class="ticker-track" :class="{ 'ticker-track-static': currentPage.id === 'partners' }">
            <span class="ticker-item">{{ tickerText }}</span>
            <span class="ticker-item">{{ tickerText }}</span>
            <span class="ticker-item">{{ tickerText }}</span>
          </div>
        </div>
      </section>

      <section v-else class="relative z-20 overflow-visible bg-[#f4f4f4] px-0 pb-4 pt-0 sm:pb-5 lg:pb-6">
        <div class="partner-hero w-full">
          <img
            :src="images.partnerHeroVector"
            alt=""
            aria-hidden="true"
            class="partner-hero-art"
            loading="eager"
            decoding="async"
          />

          <div class="partner-hero-content mx-auto text-left md:-translate-x-20 md:-translate-y-10">
            <p data-hero-fade class="m-0 flex items-center justify-start gap-2 text-[11px] font-semibold leading-none text-white/60 sm:text-[13px]">
              <img :src="images.statusSmileIcon" alt="" aria-hidden="true" class="employee-hero-status-icon" loading="eager" decoding="async" />
              <span>Сейчас работает 10 человек</span>
            </p>
            <div class="mt-1.5 flex max-w-[min(100%,720px)] flex-col items-start justify-start gap-y-1 sm:flex-row sm:flex-wrap sm:items-center sm:gap-x-2">
              <h1 data-hero-fade class="m-0 text-balance text-[22px] font-bold leading-[1.08] text-white sm:text-[34px] lg:text-[38px]">
                Нижний Новгород, Костина 6
              </h1>
              <a
                data-hero-fade
                href="https://yandex.ru/maps/?text=Нижний%20Новгород%2C%20Костина%206"
                target="_blank"
                rel="noopener noreferrer"
                class="mt-1 inline-flex text-[14px] font-semibold leading-snug text-white/70 transition-colors hover:text-white/85 sm:mt-0 sm:text-[20px] sm:leading-none lg:text-[24px]"
              >
                Открыть в Яндекс Картах
              </a>
            </div>
          </div>
        </div>
      </section>

      <section
        ref="cardsSectionRef"
        class="relative -mt-[28px] overflow-hidden px-6 pb-[112px] pt-[92px] lg:-mt-[44px] lg:pb-[132px] lg:pt-[120px]"
        :class="currentPage.id === 'partners' ? 'z-30 partner-opportunities-bg bg-[#07090f] pb-[76px] lg:pb-[92px]' : 'z-10 bg-[#f4f4f4]'"
      >
        <div
          v-if="currentPage.id === 'partners'"
          class="absolute left-[-4%] top-[0px] z-70 w-[116%] overflow-hidden partner-gradient-ticker"
        >
          <div class="ticker-track">
            <span class="ticker-item">{{ tickerText }}</span>
            <span class="ticker-item">{{ tickerText }}</span>
            <span class="ticker-item">{{ tickerText }}</span>
          </div>
        </div>

        <div
          class="cards-photo-panel absolute inset-x-0 top-[-48px] bottom-[42px] z-0 bg-cover bg-center bg-no-repeat"
          :class="currentPage.id === 'partners' ? 'cards-photo-panel-partner bg-transparent' : 'bg-[#111827]'"
          :style="currentPage.id === 'partners'
            ? undefined
            : { backgroundImage: `linear-gradient(180deg, rgba(9, 12, 20, 0.78), rgba(9, 12, 20, 0.72)), url('/image/cards-bg.png')` }"
        />

        <div class="relative z-10 mx-auto w-full max-w-[1200px]">
          <h2
            class="m-0 max-w-[700px] text-[clamp(24px,10vw,42px)] font-bold leading-[1.03] lg:text-[clamp(30px,3.2vw,52px)]"
            :class="currentPage.id === 'partners' ? 'text-[#09090b]' : 'text-white'"
          >
            {{ currentPage.id === "partners" ? "Возможности центра" : currentPage.id === "team" ? "Возможности для работников" : "Возможности для тебя :)" }}
          </h2>

          <div class="cards-scroll mt-7 overflow-x-auto overflow-y-hidden pb-2 pt-3">
            <div ref="cardsTrackRef" class="flex w-max snap-x snap-mandatory gap-4">
              <article
                v-for="(card, index) in workerCards"
                :key="index"
                class="worker-card flex min-h-[132px] w-[178px] snap-start rounded-[14px] p-[14px] lg:w-[clamp(196px,17vw,310px)] lg:min-h-[clamp(130px,12vw,210px)] lg:p-[18px]"
                :class="currentPage.id === 'partners'
                  ? 'border border-black/10 bg-[#f7f7f7] shadow-[0_10px_22px_rgba(0,0,0,0.09)]'
                  : 'border border-[#dbdce0] bg-white shadow-[0_10px_22px_rgba(0,0,0,0.06)]'"
              >
                <h3 class="m-0 max-w-full text-[clamp(16px,5.2vw,24px)] font-bold leading-[1.1] text-[#151515] break-words lg:text-[clamp(14px,1.35vw,24px)]">{{ card }}</h3>
              </article>
            </div>
          </div>
        </div>

        <div
          class="absolute left-[-2%] z-100 w-[120%] overflow-hidden"
          :class="[
            currentPage.id === 'partners'
              ? 'bottom-[-69px] partner-gradient-ticker partner-bottom-ticker rotate-[0deg]'
              : currentPage.id === 'workers'
                ? 'bottom-[49px] bg-black rotate-[2deg]'
                : 'bottom-[49px] bg-black rotate-[2deg]',
          ]"
        >
          <div class="ticker-track">
            <span class="ticker-item">{{ tickerText }}</span>
            <span class="ticker-item">{{ tickerText }}</span>
            <span class="ticker-item">{{ tickerText }}</span>
          </div>
        </div>

      </section>

      <section v-if="currentPage.id !== 'workers' && currentPage.id !== 'partners'" ref="officeGallerySectionRef" class="office-gallery-section relative overflow-hidden bg-[#f4f4f4] px-6 pb-2 pt-6 sm:py-8 lg:py-12">
        <div class="mx-auto w-full max-w-[1200px]">
          <h2 class="m-0 text-[34px] font-bold leading-none text-[#111] sm:text-[40px] lg:text-[54px]">Фото офиса</h2>
          <p class="mt-3 text-[15px] font-semibold text-[#5d6577] sm:text-[17px] lg:text-[20px]">
            Листай вбок, чтобы посмотреть офис
          </p>
        </div>

        <div class="cards-scroll office-gallery-scroll mt-6 snap-x snap-mandatory scroll-smooth overflow-x-auto overflow-y-hidden pb-0">
          <div ref="officeGalleryTrackRef" class="office-gallery-track relative z-20 flex w-max gap-4 px-1 will-change-transform sm:gap-5 sm:px-2 lg:gap-8 lg:px-0">
            <article
              v-for="photo in officePhotos"
              :key="photo"
              class="office-gallery-card relative z-30 h-[220px] w-[min(78vw,340px)] shrink-0 snap-center overflow-hidden rounded-[14px] bg-transparent p-0 shadow-none sm:h-[280px] sm:snap-start lg:h-[340px] lg:w-[420px]"
            >
              <img :src="photo" alt="Фото офиса" data-office-photo class="block h-full w-full rounded-[10px] object-cover will-change-transform" loading="lazy" />
            </article>
          </div>
        </div>
      </section>

      <section
        v-if="currentPage.id !== 'workers'"
        ref="eventsSectionRef"
        class="relative px-6 pb-[112px] pt-4 sm:pt-8 lg:pb-[128px] lg:pt-16"
        :class="currentPage.id === 'partners' ? 'bg-[#07090f]' : 'bg-[#f4f4f4]'"
      >
        <div class="mx-auto w-full max-w-[1200px]">
          <h2
            data-events-title
            class="m-0 text-[42px] font-bold leading-none lg:text-[56px]"
            :class="currentPage.id === 'partners' ? 'text-white' : 'text-[#111]'"
          >
            Мероприятия
          </h2>

          <div class="relative mt-7 inline-flex items-center gap-3">
            <button
              data-events-filter
              type="button"
              :aria-label="isEventFiltersOpen ? 'Скрыть фильтры мероприятий' : 'Показать фильтры мероприятий'"
              class="flex h-12 w-12 shrink-0 items-center justify-center rounded-[12px] shadow-[0_10px_24px_rgba(0,0,0,0.16)] transition lg:h-14 lg:w-14"
              :class="currentPage.id === 'partners'
                ? 'bg-white text-[#111]'
                : isEventFiltersOpen || activeEventFilters.length
                  ? 'bg-[#111] text-white'
                  : 'bg-white text-[#111]'"
              @click="toggleEventFilters"
            >
              <svg class="h-6 w-6" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <path d="M4 6.5h16l-6.2 6.4v4.4l-3.6 1.9v-6.3L4 6.5Z" stroke="currentColor" stroke-width="2" stroke-linejoin="round" />
              </svg>
            </button>
            <div
              v-if="activeEventFilters.length"
              ref="selectedFiltersRowRef"
              aria-live="polite"
              class="flex max-w-[min(68vw,640px)] items-center gap-2 overflow-x-auto pb-1"
            >
              <button
                v-for="filter in activeEventFilterChips"
                :key="`selected-${filter.label}`"
                data-selected-filter-chip
                type="button"
                :aria-label="`Убрать фильтр ${filter.label}`"
                class="inline-flex h-10 shrink-0 items-center gap-2 rounded-[12px] px-3 text-[15px] font-semibold shadow-[0_8px_18px_rgba(0,0,0,0.22)] transition lg:h-11 lg:text-[16px]"
                :class="filter.tone"
                @click="selectEventFilter(filter.label)"
              >
                <span class="text-[20px] font-light leading-none">×</span>
                <span class="truncate">{{ filter.label }}</span>
              </button>
            </div>

            <div
              v-show="isEventFiltersOpen"
              ref="eventFiltersPanelRef"
              class="absolute left-0 top-[calc(100%+12px)] z-30 flex w-[min(82vw,320px)] flex-col gap-2 rounded-[14px] p-2 shadow-[0_18px_46px_rgba(0,0,0,0.28)]"
              :class="currentPage.id === 'partners' ? 'bg-[#141821] border border-[#262c39]' : 'bg-white'"
            >
              <button
                v-for="filter in eventFilters"
                :key="filter.label"
                data-events-filter-chip
                type="button"
                class="inline-flex h-12 w-full items-center gap-2.5 rounded-[10px] px-4 text-left text-[15px] font-semibold transition lg:h-14 lg:px-5 lg:text-[17px]"
                :class="activeEventFilters.includes(filter.label)
                  ? filter.tone
                  : currentPage.id === 'partners'
                    ? 'bg-[#1d2330] text-[#d6dbeb]'
                    : 'bg-[#d9d9d9] text-[#555]'"
                @click="selectEventFilter(filter.label)"
              >
                <span>{{ filter.label }}</span>
              </button>
            </div>
          </div>

          <div ref="eventsListRef" class="cards-scroll mt-6 flex gap-6 overflow-x-auto overflow-y-hidden pb-3 pt-3">
            <article
              v-for="event in events"
              :key="`${event.title}-${event.date}`"
              data-events-card
              :data-category="event.category"
              :style="isEventVisible(event) ? undefined : { display: 'none' }"
              class="w-[min(78vw,334px)] shrink-0 p-3 lg:w-[340px]"
              :class="currentPage.id === 'partners'
                ? 'rounded-[16px] border border-[#1f2430] bg-[#0d1119] shadow-[0_14px_30px_rgba(0,0,0,0.45)]'
                : 'rounded-[10px] border border-[#d8d8d8] bg-white shadow-[0_8px_22px_rgba(0,0,0,0.06)]'"
            >
              <img
                :src="event.image"
                :alt="event.title"
                class="h-[164px] w-full object-cover lg:h-[176px]"
                :class="currentPage.id === 'partners' ? 'rounded-[14px]' : 'rounded-[8px]'"
                loading="lazy"
              />
              <h3
                class="mt-4 text-[25px] font-bold leading-[1.02] lg:text-[28px]"
                :class="currentPage.id === 'partners' ? 'text-white' : 'text-[#111]'"
              >
                {{ event.title }}
              </h3>
              <p
                class="mt-1 text-[13px] font-bold leading-tight lg:text-[14px]"
                :class="currentPage.id === 'partners' ? 'text-[#e7ebf8]' : 'text-[#111]'"
              >
                {{ event.date }} | {{ event.status }}
              </p>
            </article>
          </div>
        </div>
      </section>

      <section v-if="currentPage.id === 'workers'" ref="workspaceSectionRef" class="relative bg-[#f4f4f4] px-6 pb-[112px] pt-4 sm:pt-8 lg:pb-[128px] lg:pt-16">
        <div class="mx-auto w-full max-w-[1200px]">
          <h2 data-workspace-title class="m-0 text-[42px] font-bold leading-none text-[#111] lg:text-[56px]">Забронировать пространство</h2>

          <div class="relative mt-7 inline-flex items-center gap-3">
            <button
              data-workspace-filter
              type="button"
              :aria-label="isWorkspaceFiltersOpen ? 'Скрыть фильтры бронирования' : 'Показать фильтры бронирования'"
              class="flex h-12 w-12 shrink-0 items-center justify-center rounded-[12px] shadow-[0_10px_24px_rgba(0,0,0,0.22)] transition lg:h-14 lg:w-14"
              :class="isWorkspaceFiltersOpen
                ? 'border-2 border-white bg-[#111] text-white'
                : 'border border-[#d8d8d8] bg-white text-[#111]'"
              @click="toggleWorkspaceFilters"
            >
              <svg class="h-6 w-6" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <path d="M4 6.5h16l-6.2 6.4v4.4l-3.6 1.9v-6.3L4 6.5Z" stroke="currentColor" stroke-width="2" stroke-linejoin="round" />
              </svg>
            </button>

            <div
              v-if="activeWorkspaceFilters.length"
              ref="workspaceSelectedFiltersRowRef"
              aria-live="polite"
              class="cards-scroll flex max-w-[min(68vw,760px)] items-center gap-2 overflow-x-auto pb-1"
            >
              <button
                v-if="activeWorkspaceTimeChip"
                :key="`selected-workspace-time-${activeWorkspaceTimeChip}`"
                data-workspace-selected-filter-chip
                type="button"
                :aria-label="`Убрать фильтр времени ${activeWorkspaceTimeChip}`"
                class="inline-flex h-10 shrink-0 items-center gap-2 rounded-[10px] px-3 text-[15px] font-semibold shadow-[0_8px_18px_rgba(0,0,0,0.16)] transition lg:h-11 lg:text-[16px] bg-[linear-gradient(95deg,#f0ecb9_0%,#f49b87_34%,#bc76cb_66%,#11b8eb_100%)] text-white"
                @click="toggleWorkspaceFilter(activeWorkspaceTimeChip)"
              >
                <span class="text-[20px] font-light leading-none">×</span>
                <span class="truncate">Сегодня {{ activeWorkspaceTimeChip }}</span>
              </button>
              <button
                v-for="chip in activeWorkspaceOptionChips"
                :key="`selected-workspace-${chip}`"
                data-workspace-selected-filter-chip
                type="button"
                :aria-label="`Убрать фильтр ${chip}`"
                class="inline-flex h-10 shrink-0 items-center gap-2 rounded-[10px] px-3 text-[15px] font-semibold shadow-[0_8px_18px_rgba(0,0,0,0.16)] transition lg:h-11 lg:text-[16px]"
                :class="workspaceChipTone(chip)"
                @click="toggleWorkspaceFilter(chip)"
              >
                <span class="text-[20px] font-light leading-none">×</span>
                <span class="truncate">{{ chip }}</span>
              </button>
            </div>

            <div
              v-show="isWorkspaceFiltersOpen"
              ref="workspaceFiltersPanelRef"
              class="absolute left-0 top-[calc(100%+12px)] z-30 flex w-[min(90vw,460px)] flex-col gap-3 rounded-[14px] bg-white p-3 shadow-[0_18px_46px_rgba(0,0,0,0.2)]"
            >
              <div v-for="group in workspaceFilterGroups" :key="group.key" class="space-y-2.5">
                <p data-workspace-filter-group-title class="text-[13px] font-bold uppercase tracking-[0.08em] text-[#666]">
                  {{ group.title }}
                </p>
                <div v-if="group.key === 'time'" class="flex flex-wrap items-center gap-2">
                  <input
                    v-model="workspaceTimeFrom"
                    type="time"
                    class="h-10 rounded-[10px] border border-[#d0d0d0] bg-[#f4f4f4] px-3 text-[14px] font-semibold text-[#444] outline-none focus:border-[#6ea9f6]"
                  />
                  <span class="text-[14px] font-semibold text-[#666]">-</span>
                  <input
                    v-model="workspaceTimeTo"
                    type="time"
                    class="h-10 rounded-[10px] border border-[#d0d0d0] bg-[#f4f4f4] px-3 text-[14px] font-semibold text-[#444] outline-none focus:border-[#6ea9f6]"
                  />
                  <button
                    type="button"
                    class="inline-flex h-10 items-center rounded-[10px] bg-[#6ea9f6] px-3 text-[14px] font-semibold text-white transition hover:bg-[#5a98ee]"
                    @click="applyWorkspaceCustomTime"
                  >
                    Применить
                  </button>
                </div>
                <div v-else class="flex flex-wrap gap-2">
                  <button
                    v-for="chip in group.chips"
                    :key="chip"
                    data-workspace-filter-chip
                    type="button"
                    class="inline-flex h-10 items-center rounded-[10px] px-3 text-[14px] font-semibold transition lg:text-[15px]"
                    :class="activeWorkspaceFilters.includes(chip) ? workspaceChipTone(chip) : 'bg-[#f4f4f4] text-[#555] border border-[#d7d7d7]'"
                    @click="toggleWorkspaceFilter(chip)"
                  >
                    <span>{{ chip }}</span>
                  </button>
                </div>
              </div>
            </div>
          </div>

          <div ref="workspaceListRef" class="cards-scroll mt-6 flex gap-6 overflow-x-auto overflow-y-hidden pb-3 pt-3">
            <article
              v-for="workspace in workspaces"
              :key="workspace.title"
              data-workspace-card
              :style="isWorkspaceVisible(workspace) ? undefined : { display: 'none' }"
              class="w-[min(78vw,334px)] shrink-0 rounded-[10px] border border-[#d8d8d8] bg-white p-3 shadow-[0_8px_22px_rgba(0,0,0,0.06)] lg:w-[340px]"
            >
              <img :src="workspace.image" :alt="workspace.title" class="h-[164px] w-full rounded-[8px] object-cover lg:h-[176px]" loading="lazy" />
              <h3 class="mt-4 text-[25px] font-bold leading-[1.02] text-[#111] lg:text-[28px]">{{ workspace.title }}</h3>
              <p class="mt-1 text-[13px] font-bold leading-tight text-[#111] lg:text-[14px]">{{ workspace.subtitle }}</p>
              <a
                href="https://www.sberbank.ru/ru/person"
                target="_blank"
                rel="noopener noreferrer"
                class="mt-4 inline-flex h-10 items-center justify-center rounded-[10px] bg-[#4f95f4] px-4 text-[16px] font-semibold leading-none text-white shadow-[0_8px_18px_rgba(79,149,244,0.35)] transition hover:bg-[#4286e4] lg:h-11 lg:text-[18px]"
              >
                Забронировать
              </a>
            </article>
          </div>
        </div>
      </section>

      <section
        ref="reviewsSectionRef"
        class="relative px-6 pb-[84px] pt-2 lg:pb-[104px] lg:pt-6"
        :class="currentPage.id === 'partners' ? 'bg-[#07090f]' : 'bg-[#f4f4f4]'"
      >
        <div class="mx-auto w-full max-w-[1200px]">
          <h2
            data-reviews-title
            class="m-0 text-[34px] font-bold leading-none sm:text-[42px] lg:text-[56px]"
            :class="currentPage.id === 'partners' ? 'text-white' : 'text-[#111]'"
          >
            Отзывы о центре
          </h2>

          <article
            ref="reviewsCardRef"
            data-reviews-card
            class="relative mt-6 overflow-hidden rounded-[16px] border border-transparent bg-transparent p-5 text-center shadow-none sm:mt-8 sm:p-7"
            @touchstart="onReviewTouchStart"
            @touchend="onReviewTouchEnd"
          >
            <div class="pointer-events-none absolute left-1/2 top-1/2 z-0 hidden h-[220px] w-full max-w-[980px] -translate-x-1/2 -translate-y-1/2 sm:block">
              <p
                class="absolute left-1/2 top-1/2 w-[min(32%,320px)] -translate-x-[175%] -translate-y-1/2 text-center text-[20px] font-bold leading-[1.05] blur-[6px] lg:text-[30px]"
                :class="currentPage.id === 'partners' ? 'text-white/35' : 'text-[#5f6678]/55'"
              >
                {{ prevReview.quote }}
              </p>
              <p
                class="absolute left-1/2 top-1/2 w-[min(32%,320px)] translate-x-[75%] -translate-y-1/2 text-center text-[20px] font-bold leading-[1.05] blur-[6px] lg:text-[30px]"
                :class="currentPage.id === 'partners' ? 'text-white/35' : 'text-[#5f6678]/55'"
              >
                {{ nextReview.quote }}
              </p>
            </div>

            <div class="relative z-10">
              <p
                data-review-node
                class="text-[14px] font-semibold sm:text-[16px]"
                :class="currentPage.id === 'partners' ? 'text-[#e4c37a]' : 'text-[#d2a854]'"
              >
                ★★★★★
              </p>
              <p
                data-review-node
                class="mt-2 flex items-center justify-center gap-2 text-[15px] font-semibold sm:text-[18px]"
                :class="currentPage.id === 'partners' ? 'text-white/45' : 'text-[#777]'"
              >
                <span>Сводку сделал</span>
                <img
                  :src="images.gigachatVector"
                  alt="GigaChat"
                  class="h-4 w-4 sm:h-[18px] sm:w-[18px]"
                  :class="currentPage.id === 'partners' ? 'grayscale brightness-150 opacity-75' : ''"
                />
                <span>GigaChat</span>
              </p>
              <h3
                data-review-node
                class="mt-3 text-[30px] font-bold leading-[1.06] sm:text-[42px] lg:text-[52px]"
                :class="currentPage.id === 'partners' ? 'text-white' : 'text-[#111]'"
              >
                {{ activeReview.quote }}
              </h3>
            </div>
          </article>

          <div data-reviews-progress class="mx-auto mt-5 w-full max-w-[280px]">
            <div class="h-2 w-full overflow-hidden rounded-full" :class="currentPage.id === 'partners' ? 'bg-white/18' : 'bg-[#d6d8dd]'">
              <div
                class="h-full rounded-full transition-[width] duration-75 ease-linear"
                :class="currentPage.id === 'partners'
                  ? 'bg-[linear-gradient(90deg,#2d2a72_0%,#7f2b97_58%,#e0e0e0_100%)]'
                  : 'bg-[#4f95f4]'"
                :style="{ width: `${Math.round(reviewProgress * 100)}%` }"
              />
            </div>
            <div class="mt-3 flex justify-center gap-2">
              <button
                v-for="(_, index) in reviews"
                :key="`review-dot-${index}`"
                type="button"
                class="h-2.5 rounded-full transition-all"
                :class="index === activeReviewIndex
                  ? (currentPage.id === 'partners' ? 'w-7 bg-[#c7b3e8]' : 'w-7 bg-[#4f95f4]')
                  : (currentPage.id === 'partners' ? 'w-2.5 bg-white/30' : 'w-2.5 bg-[#c3c8d3]')"
                @click="goToReview(index)"
              />
            </div>
          </div>
        </div>
      </section>

      <section
        v-if="currentPage.id !== 'workers'"
        ref="checklistSectionRef"
        class="relative px-5 pb-[88px] pt-5 sm:px-6 sm:pb-[104px] lg:pb-[124px] lg:pt-8"
        :class="currentPage.id === 'partners' ? 'bg-[#07090f]' : 'bg-[#f4f4f4]'"
      >
        <div class="mx-auto w-full max-w-[1200px]">
          <div class="flex flex-wrap items-center justify-between gap-4">
            <h2
              data-checklist-title
              class="m-0 text-[24px] font-bold leading-none sm:text-[42px] lg:text-[56px]"
              :class="currentPage.id === 'partners' ? 'text-white' : 'text-[#111]'"
            >
              {{ currentPage.id === "partners" ? "Как стать партнером?" : "Чек лист" }}
            </h2>
          </div>

          <div ref="checklistTabsRef" class="mt-5 flex w-full items-center justify-between gap-x-2 overflow-visible pb-6 sm:mt-8 sm:justify-start sm:gap-x-[11px]">
            <template v-if="currentPage.id === 'partners'">
              <span class="text-[14px] font-semibold leading-none text-white/55 sm:text-[20px]">1 день</span>
              <span class="ml-6 text-[14px] font-semibold leading-none text-white/55 sm:ml-8 sm:text-[20px]">Следующий день</span>
            </template>
            <button
              v-else
              v-for="day in displayedChecklistDays"
              :key="day.id"
              :data-checklist-day="day.id"
              type="button"
              class="origin-left inline-flex items-center justify-center whitespace-nowrap rounded-[14px] py-2.5 font-bold leading-none transition-[background-color,color,box-shadow,transform,width] duration-300 ease-out sm:shrink-0 sm:rounded-[16px] sm:py-[30px]"
              :class="day.id === activeChecklistDay
                ? 'w-[42%] px-3 text-[13px] shadow-[0_14px_34px_rgba(0,0,0,0.14),0_4px_10px_rgba(0,0,0,0.08)] sm:w-[306px] sm:px-11 sm:text-[25px] lg:text-[25px] bg-[linear-gradient(95deg,#f0ecb9_0%,#f49b87_34%,#bc76cb_66%,#11b8eb_100%)] text-white'
                : 'w-[23%] px-1 text-[12px] shadow-[0_12px_28px_rgba(0,0,0,0.12),0_3px_8px_rgba(0,0,0,0.06)] sm:w-[170px] sm:px-7 sm:text-[25px] lg:text-[25px] bg-white text-[#c2c2c2]'"
              @click="switchChecklistDay(day.id)"
            >
              {{ day.label }}
            </button>

            <div
              v-if="currentPage.id !== 'partners'"
              class="ml-auto hidden min-h-[90px] min-w-[164px] flex-col items-center justify-center rounded-[14px] px-5 py-3 text-center shadow-[0_8px_20px_rgba(0,0,0,0.08)] sm:inline-flex sm:min-h-[98px] sm:min-w-[170px] sm:rounded-[16px] sm:px-6 sm:py-3.5"
              :class="currentPage.id === 'partners' ? 'border border-white/20 bg-white/10' : 'border border-[#d9d9d9] bg-white'"
            >
              <span class="text-[18px] font-semibold leading-none sm:text-[25px]" :class="currentPage.id === 'partners' ? 'text-white/70' : 'text-[#c7c7c7]'">Прогресс</span>
              <span class="text-[30px] font-bold leading-none sm:mt-1 sm:text-[34px]" :class="currentPage.id === 'partners' ? 'text-white' : 'text-[#111]'">{{ checklistProgress }}</span>
            </div>
          </div>

          <div
            v-if="currentPage.id !== 'partners'"
            class="mt-3 flex flex-nowrap items-end gap-x-0.5 overflow-hidden px-0 text-[7px] font-normal sm:mt-8 sm:grid sm:grid-cols-[repeat(9,minmax(0,1fr))_minmax(132px,max-content)] sm:items-end sm:gap-x-[10px] sm:gap-y-2 sm:text-[18px] sm:font-semibold lg:grid-cols-[repeat(9,minmax(0,1fr))_minmax(170px,max-content)] lg:text-[22px]"
            :class="currentPage.id === 'partners' ? 'text-white/50' : 'text-[#939393]'"
          >
            <span
              v-for="(time, index) in checklistTimes"
              :key="time"
              data-checklist-time
              class="relative inline-flex min-w-0 flex-1 items-center justify-center whitespace-nowrap text-center leading-none tracking-[-0.03em] sm:h-[16px] sm:w-full sm:flex-none"
            >
              {{ time }}<span v-if="index < checklistTimes.length - 1" class="absolute right-0 top-1/2 -translate-y-1/2 translate-x-1/2 sm:hidden">|</span>
            </span>
            <span data-checklist-time class="ml-1 whitespace-nowrap text-[7px] leading-none text-left sm:ml-0 sm:justify-self-start sm:text-[18px] sm:leading-tight lg:text-[22px]" :class="currentPage.id === 'partners' ? 'text-white/55' : 'text-[#979797]'">Следующий день</span>
          </div>

          <div ref="checklistListRef" class="mt-5 grid grid-cols-10 gap-x-2 gap-y-2.5 sm:mt-8 sm:gap-x-5 sm:gap-y-3 lg:gap-y-4">
            <button
              v-for="(task, index) in (currentPage.id === 'partners' ? partnerChecklistPreviewTasks : activeChecklistDayData.tasks)"
              :key="task.id"
              :data-checklist-task="task.id"
              type="button"
              :aria-label="checklistAriaLabel(task)"
              class="checklist-task-card relative col-span-5 grid max-w-none items-start gap-1.5 rounded-[10px] border border-[#d8d8d8] bg-white px-2.5 py-2 text-left shadow-[0_8px_20px_rgba(0,0,0,0.08)] transition-colors duration-300 sm:gap-3 sm:px-4 sm:py-3 lg:px-5 lg:py-3.5"
              :style="checklistTaskPlacementStyle(
                index,
                (currentPage.id === 'partners' ? partnerChecklistPreviewTasks : activeChecklistDayData.tasks).length,
                currentPage.id === 'partners' ? 'p-day-preview' : activeChecklistDay,
                checklistHasStatusForView(task.id),
              )"
              :class="[
                checklistIsPendingForView(task.id)
                  ? 'border-[#f2c68f] bg-[#fffaf3]'
                  : checklistIsDoneForView(task.id)
                    ? 'border-[#9ec6e8] bg-[#f7fcff]'
                    : 'border-[#d8d8d8] bg-white',
                checklistHasStatusForView(task.id)
                  ? 'grid-cols-[minmax(0,1fr)_auto] w-fit'
                  : 'grid-cols-1 w-fit',
                checklistTaskAnchorsToRight(index, currentPage.id === 'partners' ? 'p-day-preview' : activeChecklistDay)
                  ? 'justify-self-end'
                  : 'justify-self-start',
                task.id === 'd1-3' ? 'gap-2 sm:gap-[10px]' : '',
              ]"
              @click="toggleChecklistTask(task.id)"
            >
              <span
                class="min-w-0 max-w-[20ch] pl-1 break-words text-[10px] font-bold leading-[1.15] text-[#111] sm:max-w-none sm:pl-2 sm:text-[28px] sm:leading-[1.03] lg:text-[34px]"
                :class="task.id === 'd1-3' ? 'sm:pr-[32px]' : ''"
              >
                {{ task.title }}
              </span>

              <span
                v-if="checklistHasStatusForView(task.id)"
                class="inline-flex min-w-max items-center justify-end gap-1.5 self-center text-right sm:gap-2"
              >
                <span
                  data-checklist-status
                  class="block max-w-[13ch] text-[8px] font-semibold leading-tight text-[#8d8d8d] transition-colors duration-300 sm:mr-[10px] sm:max-w-[12ch] sm:text-[16px] lg:text-[20px]"
                >
                  {{ checklistStatusLabelForView(task.id) }}
                </span>
                <span
                  data-checklist-check
                  class="inline-flex h-[14px] w-[14px] shrink-0 items-center justify-center transition-colors duration-300 sm:h-7 sm:w-7 lg:h-8 lg:w-8"
                  :class="checklistIsDoneForView(task.id) ? 'text-[#66a5da]' : 'text-[#b8b8b8]'"
                >
                  <svg viewBox="0 0 24 24" class="h-full w-full" fill="none" aria-hidden="true">
                    <path d="m6 12.5 4.2 4.2L18 8.9" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" />
                  </svg>
                </span>
              </span>
            </button>
          </div>
        </div>
      </section>

      <section
        v-if="currentPage.id === 'workers'"
        class="relative bg-[#f4f4f4] px-6 pb-5 pt-2 lg:pb-7 lg:pt-4"
      >
        <div class="mx-auto w-full max-w-[1200px]">
          <WorkerCalendar />
        </div>
      </section>

      <section
        ref="contactsSectionRef"
        class="relative px-6 pb-[104px] pt-2 lg:pb-[124px] lg:pt-4"
        :class="currentPage.id === 'partners' ? 'bg-[#07090f]' : 'bg-[#f4f4f4]'"
      >
        <div class="mx-auto w-full max-w-[1200px]">
          <h2
            class="m-0 text-[34px] font-bold leading-none sm:text-[38px] lg:text-[56px]"
            :class="currentPage.id === 'partners' ? 'text-white' : 'text-[#111]'"
          >
            Контакты
          </h2>

          <div class="mt-5 grid grid-cols-2 gap-3 sm:mt-7 sm:gap-5">
            <article
              v-for="contact in contacts"
              :key="contact.name"
              class="rounded-[12px] p-2.5 sm:rounded-[14px] sm:p-3"
              :class="[
                currentPage.id === 'partners'
                  ? 'border border-[#2b2f39] bg-[#14161d] shadow-[0_10px_22px_rgba(0,0,0,0.35)]'
                  : 'border border-[#d8d8d8] bg-white shadow-[0_8px_20px_rgba(0,0,0,0.08)]',
                contact.featured ? 'col-span-2 sm:p-4' : 'sm:p-3.5',
              ]"
            >
              <img
                :src="contact.image"
                :alt="contact.name"
                class="w-full rounded-[12px] object-cover"
                :class="contact.featured
                  ? 'h-[138px] sm:h-[220px] lg:h-[320px] xl:h-[340px] lg:object-[center_24%]'
                  : 'h-[132px] sm:h-[200px] lg:h-[280px] xl:h-[300px] lg:object-[center_22%]'"
                loading="lazy"
              />
              <p class="mt-2 text-[12px] font-semibold leading-[1.12] text-[#8a8a8a] sm:text-[14px] lg:text-[22px]">
                {{ contact.role }}
              </p>
              <h3
                class="mt-1 text-[18px] font-bold leading-[1.02] sm:text-[22px] lg:text-[42px]"
                :class="currentPage.id === 'partners' ? 'text-[#f2f4f8]' : 'text-[#111]'"
              >
                {{ contact.name }}
              </h3>
              <p
                class="mt-1 text-[12px] font-semibold leading-tight sm:text-[14px] lg:text-[24px]"
                :class="currentPage.id === 'partners' ? 'text-[#f2f4f8]' : 'text-[#111]'"
              >
                Макс/Телеграм: {{ contact.telegram }}
              </p>
            </article>
          </div>
        </div>
      </section>

      <section
        ref="cooperationSectionRef"
        class="relative px-6 pb-[72px] pt-6 sm:pb-[84px] sm:pt-8 lg:pb-[96px]"
        :class="currentPage.id === 'partners' ? 'bg-[#07090f]' : 'bg-[#f4f4f4]'"
      >
        <div class="mx-auto w-full max-w-[1200px]">
          <h2
            class="m-0 text-[30px] font-bold leading-none sm:text-[36px] lg:text-[46px]"
            :class="currentPage.id === 'partners' ? 'text-white' : 'text-[#111]'"
          >
            С кем мы сотрудничаем
          </h2>

          <div class="mt-7 grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5">
            <article
              v-for="(item, index) in cooperationItemsShown"
              :key="item.title"
              data-cooperation-card
              :data-cooperation-index="index"
              class="rounded-[18px] px-5 py-5 sm:px-6 sm:py-6"
              :class="currentPage.id === 'partners'
                ? 'border border-white/12 bg-white/[0.07] shadow-[0_16px_34px_rgba(0,0,0,0.28)] backdrop-blur-[2px]'
                : 'border border-[#d7dbe4] bg-white shadow-[0_12px_28px_rgba(16,24,40,0.08)]'"
            >
              <h3
                class="m-0 text-[22px] font-bold leading-[1.08] sm:text-[24px] lg:text-[28px]"
                :class="currentPage.id === 'partners' ? 'text-white' : 'text-[#111]'"
              >
                {{ item.title }}
              </h3>
              <p
                class="mt-2 text-[16px] font-semibold leading-[1.25] sm:text-[17px] lg:text-[19px]"
                :class="currentPage.id === 'partners' ? 'text-white/88' : 'text-[#3f4758]'"
              >
                {{ item.description }}
              </p>
            </article>
          </div>

          <div v-if="hasMoreCooperationItems" data-cooperation-more-wrap class="mt-7 flex justify-center">
            <button
              type="button"
              class="inline-flex h-[54px] items-center justify-center rounded-[16px] px-7 text-[22px] font-semibold leading-none transition lg:h-[60px] lg:px-9 lg:text-[26px]"
              :class="currentPage.id === 'partners'
                ? 'border border-white/18 bg-white/[0.08] text-white hover:bg-white/[0.12]'
                : 'border border-[#d0d7e4] bg-white text-[#111] hover:bg-[#f5f7fb]'"
              @click="showMoreCooperationItems"
            >
              Показать больше
            </button>
          </div>
        </div>
      </section>

      <section
        ref="faqSectionRef"
        class="relative overflow-hidden px-6 pb-[128px] pt-4 lg:pb-[148px] lg:pt-8"
        :class="currentPage.id === 'partners' ? 'bg-[#07090f]' : 'bg-[#f4f4f4]'"
      >
        <div class="mx-auto w-full max-w-[1200px]">
          <h2
            data-faq-title
            class="m-0 text-[42px] font-bold leading-none lg:text-[56px]"
            :class="currentPage.id === 'partners' ? 'text-white' : 'text-[#111]'"
          >
            F&amp;Q
          </h2>

          <div data-faq-subtitle class="mt-6 text-center">
            <p
              class="text-[28px] font-semibold leading-none lg:text-[34px]"
              :class="currentPage.id === 'partners' ? 'text-white' : 'text-[#111]'"
            >
              Помогу со всем!
            </p>
            <p class="mt-2 text-[54px] font-bold leading-none text-[#5f8de5] lg:text-[72px]">
              Заря<span class="ml-1 inline-block align-super text-[0.56em] leading-none tracking-tight text-[#9fb5e6]">ИИ</span>
            </p>
          </div>

          <div data-faq-search class="relative mx-auto mt-7 max-w-[980px]">
            <input
              v-model="faqQuery"
              type="text"
              class="h-[64px] w-full rounded-[16px] px-6 pr-16 text-[24px] font-semibold outline-none transition lg:h-[74px] lg:text-[28px]"
              :class="currentPage.id === 'partners'
                ? 'border border-[#2a2f3b] bg-[#14161d] text-[#f1f4fb] shadow-[0_10px_24px_rgba(0,0,0,0.26)] placeholder:text-[#7f879a] focus:border-[#6d9ded] focus:ring-2 focus:ring-[#6d9ded]/25'
                : 'border border-[#e2e2e2] bg-white text-[#111] shadow-[0_10px_24px_rgba(0,0,0,0.08)] placeholder:text-[#8c8c8c] focus:border-[#6d9ded] focus:ring-2 focus:ring-[#6d9ded]/25'"
              placeholder="Задавай вопросы"
              @input="onFaqInput"
              @keydown.enter.prevent="submitFaqQuery"
            />
            <button
              type="button"
              class="absolute right-16 top-1/2 inline-flex h-9 -translate-y-1/2 items-center justify-center whitespace-nowrap rounded-[9px] px-3 text-[13px] font-bold transition lg:h-12 lg:rounded-[10px] lg:px-4 lg:text-[15px]"
              :class="currentPage.id === 'partners'
                ? 'bg-[#2f4e86] text-[#e2edff] hover:bg-[#3a5f9f] disabled:bg-[#253b66] disabled:text-[#95a9cf]'
                : 'bg-[#dce8ff] text-[#2f57a9] hover:bg-[#c9dcff] disabled:bg-[#edf1f8] disabled:text-[#9aa7c0]'"
              :disabled="!faqQuery.trim().length || isFaqSubmitting"
              @click="submitFaqQuery"
            >
              {{ isFaqSubmitting ? "Отправка..." : "Отправить" }}
            </button>
            <button
              v-if="faqQuery.trim().length"
              type="button"
              aria-label="Очистить поиск"
              class="absolute right-3 top-1/2 inline-flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full text-[26px] font-bold leading-none transition"
              :class="currentPage.id === 'partners'
                ? 'bg-[#25365b] text-[#c8dcff] hover:bg-[#2e4471]'
                : 'bg-[#eef4ff] text-[#456fc1] hover:bg-[#dbe8ff]'"
              @click="clearFaqQuery"
            >
              ×
            </button>

            <div
              v-if="faqQuery.trim().length && faqSuggestions.length && !isFaqAnswerLocked"
              class="absolute left-0 right-0 top-[calc(100%+12px)] z-30 rounded-[14px] p-2 shadow-[0_14px_26px_rgba(0,0,0,0.14)]"
              :class="currentPage.id === 'partners' ? 'border border-[#2a2f3b] bg-[#14161d]' : 'border border-[#d8d8d8] bg-white'"
            >
              <button
                v-for="suggestion in faqSuggestions"
                :key="suggestion.question"
                data-faq-suggestion
                type="button"
                class="flex w-full items-start rounded-[10px] px-3 py-3 text-left text-[16px] font-semibold transition lg:text-[18px]"
                :class="currentPage.id === 'partners' ? 'text-[#e8ecf9] hover:bg-[#1f2531]' : 'text-[#1c1c1c] hover:bg-[#eef4ff]'"
                @click="applyFaqSelection(suggestion)"
              >
                {{ suggestion.question }}
              </button>
            </div>
          </div>

          <div ref="faqPopularCloudRef" class="mt-9">
            <div class="faq-mobile-marquee relative w-screen sm:hidden">
              <div
                v-for="(row, rowIndex) in mobileFaqRows"
                :key="`mobile-row-${rowIndex}`"
                class="faq-mobile-track"
                :class="rowIndex % 2 === 0 ? 'faq-mobile-track-left' : 'faq-mobile-track-right'"
              >
                <button
                  v-for="(faq, itemIndex) in [...row, ...row]"
                  :key="`mobile-${rowIndex}-${faq.question}-${itemIndex}`"
                  type="button"
                  class="faq-mobile-chip rounded-[12px] px-3 py-2 text-left text-[clamp(12px,4.2vw,17px)] font-semibold leading-[1.04] text-white shadow-[0_8px_16px_rgba(0,0,0,0.16)] transition"
                  :class="(rowIndex + itemIndex) % 3 === 0
                    ? 'bg-[#4f95f4]'
                    : (rowIndex + itemIndex) % 3 === 1
                      ? 'bg-[#8c72b5]'
                      : 'bg-[#334d7c]'"
                  @click="applyFaqSelection(faq)"
                >
                  {{ faq.question }}
                </button>
              </div>
            </div>

            <div class="hidden w-full flex-wrap items-center justify-center gap-x-2 gap-y-2 sm:flex sm:justify-evenly sm:gap-x-4 sm:gap-y-4 lg:gap-x-5 lg:gap-y-5">
              <button
                v-for="(faq, index) in popularFaqs"
                :key="faq.question"
                data-faq-popular
                type="button"
                class="max-w-[62vw] rounded-[14px] px-3 py-2 text-left text-[clamp(12px,4.6vw,24px)] font-semibold leading-[1.05] text-white shadow-[0_10px_18px_rgba(0,0,0,0.18)] transition sm:max-w-[80vw] sm:rounded-[16px] sm:px-5 sm:py-3 sm:font-bold sm:shadow-[0_14px_26px_rgba(0,0,0,0.2)] lg:max-w-[min(100%,980px)] lg:px-6 lg:py-3.5 lg:text-[34px]"
                :class="index === 0
                  ? currentPage.id === 'partners'
                    ? 'bg-[linear-gradient(95deg,#f4bdb0_0%,#bc76cb_45%,#5f8de5_100%)]'
                    : 'bg-[linear-gradient(95deg,#f0ecb9_0%,#f49b87_34%,#bc76cb_66%,#11b8eb_100%)]'
                  : index % 3 === 0
                    ? 'bg-[#4f95f4]'
                    : index % 3 === 1
                      ? 'bg-[#8c72b5]'
                      : 'bg-[#334d7c]'"
                @click="applyFaqSelection(faq)"
              >
                {{ faq.question }}
              </button>
            </div>
          </div>

          <article
            v-if="selectedFaq"
            ref="faqAnswerRef"
            :key="selectedFaq.question"
            class="mt-7 rounded-[16px] p-5 lg:p-6"
            :class="currentPage.id === 'partners'
              ? 'border border-[#2b2f39] bg-[#14161d] shadow-[0_10px_24px_rgba(0,0,0,0.24)]'
              : 'border border-[#d8d8d8] bg-white shadow-[0_10px_24px_rgba(0,0,0,0.08)]'"
          >
            <h3
              data-faq-answer-title
              class="text-[26px] font-bold leading-[1.06] lg:text-[34px]"
              :class="currentPage.id === 'partners' ? 'text-[#f2f4f8]' : 'text-[#111]'"
            >
              {{ selectedFaq.question }}
            </h3>
            <p
              data-faq-answer-text
              class="mt-3 whitespace-pre-line text-[18px] font-semibold leading-[1.32] lg:text-[22px]"
              :class="currentPage.id === 'partners' ? 'text-[#ccd2e3]' : 'text-[#404040]'"
            >
              {{ selectedFaq.answer }}
            </p>
          </article>
        </div>
      </section>
    </main>

    <main ref="menuContentRef" class="menu-content pointer-events-none fixed inset-0 z-30 overflow-y-auto opacity-0">
      <div class="mx-auto flex min-h-dvh w-full max-w-[420px] flex-col px-6 pb-40 pt-24 sm:max-w-[680px] sm:px-8 sm:pt-28 lg:max-w-[1120px] lg:px-10 lg:pt-20">
        <header class="top-fade mb-6 flex justify-center sm:mb-8">
          <button type="button" class="inline-flex items-start rounded-[12px] px-2 py-1 transition hover:bg-zinc-100/70" @click="switchRole">
            <span class="text-center text-[19px] font-semibold tracking-tight text-zinc-900 sm:text-[30px] lg:text-[36px]">
              {{ currentPage.title }}
            </span>
            <span class="-ml-0.5 -translate-y-2 rounded-full px-1 py-0.5 text-[14px] font-semibold text-zinc-500 transition hover:text-zinc-700 sm:-translate-y-3 sm:text-[17px] lg:-translate-y-4 lg:text-[20px]">
              Сменить
            </span>
          </button>
        </header>

        <section ref="cardsRef" class="mt-auto grid grid-cols-2 gap-5 sm:gap-6 lg:grid-cols-4 lg:gap-7">
          <button
            v-for="card in currentPage.cards"
            :key="`${currentPage.id}-${card.title}`"
            type="button"
            :aria-label="hasMenuCardTarget(card) ? `Open section ${card.title}` : `Section ${card.title} is unavailable`"
            :disabled="!hasMenuCardTarget(card)"
            class="content-card relative overflow-hidden rounded-[12px] border border-zinc-200/70 p-3.5 text-left shadow-[0_10px_24px_rgba(0,0,0,0.12)] backdrop-blur-[2px] transition sm:rounded-[14px] sm:p-4 lg:rounded-[18px] lg:p-5"
            :class="[card.layout, currentPage.cardTone, hasMenuCardTarget(card) ? 'cursor-pointer hover:-translate-y-0.5' : 'cursor-default opacity-70']"
            @click="navigateFromMenu(card)"
          >
            <h2 class="relative z-10 max-w-[18ch] text-[15px] font-semibold leading-[1.12] sm:text-[16px] lg:text-[21px]">
              {{ card.title }}
            </h2>

            <img
              v-if="card.image"
              :src="card.image"
              :alt="card.title"
              class="pointer-events-none absolute bottom-1.5 right-2 object-contain drop-shadow-[0_8px_14px_rgba(0,0,0,0.2)] sm:bottom-2 sm:right-2.5 lg:bottom-3 lg:right-3"
              :class="card.imageClass ?? 'h-20 w-20 sm:h-24 sm:w-24 lg:h-28 lg:w-28'"
              loading="lazy"
            />
          </button>
        </section>
      </div>
    </main>

    <div
      class="fixed bottom-[calc(env(safe-area-inset-bottom,0px)+12px)] left-1/2 z-40 flex w-[min(92vw,520px)] -translate-x-1/2 gap-2.5 rounded-[14px] px-2 py-2 lg:w-[min(92vw,1040px)]"
      :class="currentPage.id === 'partners' ? 'bg-black/90' : ''"
    >
      <button
        type="button"
        class="min-h-[52px] rounded-[10px] border-0 text-[17px] font-bold leading-none shadow-[0_10px_20px_rgba(0,0,0,0.3)] transition-all duration-300 ease-out lg:min-h-[62px] lg:rounded-[14px] lg:text-[clamp(16px,1.5vw,30px)]"
        :class="[currentPage.brandButton, isMenuOpen ? 'basis-[38%] sm:basis-[36%]' : 'basis-[56%] sm:basis-[52%]']"
        @click.stop.prevent="goToTop"
      >
        Хаб Нижний Новгород
      </button>

      <button
        type="button"
        class="group inline-flex min-h-[52px] items-center justify-center gap-3.5 rounded-[10px] border-0 text-[17px] font-bold leading-none shadow-[0_10px_20px_rgba(0,0,0,0.3)] transition-all duration-300 ease-out lg:min-h-[62px] lg:rounded-[14px] lg:text-[clamp(16px,1.5vw,30px)]"
        :class="[
          currentPage.menuButton,
          isMenuOpen ? 'basis-[62%] sm:basis-[64%] scale-y-95' : 'basis-[44%] sm:basis-[48%] scale-y-100',
        ]"
        @click="toggleMenu"
      >
        <span :class="currentPage.menuText">Меню</span>
        <span class="inline-flex w-7 flex-col gap-1 lg:w-[34px] lg:gap-[7px]">
          <span class="h-[2px] rounded-[2px] transition-transform duration-300" :class="[currentPage.menuLine, { 'translate-y-[4px] rotate-12': isMenuOpen }]" />
          <span class="h-[2px] rounded-[2px] transition-transform duration-300" :class="[currentPage.menuLine, { '-translate-y-[4px] -rotate-12': isMenuOpen }]" />
        </span>
      </button>
    </div>
  </div>
</template>

<style scoped>
.hero-board {
  touch-action: none;
  position: relative;
  overflow: hidden;
}

.hero-board::after {
  content: "";
  position: absolute;
  inset: 0;
  pointer-events: none;
  background:
    radial-gradient(circle at 16% 20%, rgba(59, 130, 246, 0.16) 0, rgba(59, 130, 246, 0.16) 120px, transparent 200px),
    radial-gradient(circle at 82% 70%, rgba(99, 102, 241, 0.14) 0, rgba(99, 102, 241, 0.14) 130px, transparent 220px);
  opacity: 0.75;
}

.partner-hero {
  position: relative;
  overflow: hidden;
  min-height: 206px;
  border-radius: 0 0 20px 20px;
  background: #0a0b10;
}

.partner-hero::before {
  content: "";
  position: absolute;
  inset: 0;
  pointer-events: none;
  background: linear-gradient(90deg, rgba(7, 8, 12, 0.92) 0%, rgba(7, 8, 12, 0.78) 42%, rgba(7, 8, 12, 0.22) 68%, rgba(7, 8, 12, 0.06) 100%);
}

.partner-hero-art {
  position: absolute;
  right: 4%;
  top: -62%;
  width: min(700px, 60vw);
  max-width: none;
  opacity: 0.3;
  pointer-events: none;
  user-select: none;
}

.partner-hero-content {
  position: relative;
  z-index: 1;
  display: flex;
  min-height: 206px;
  flex-direction: column;
  justify-content: flex-end;
  align-items: flex-start;
  max-width: 1200px;
  padding: 30px 18px 14px 14px;
}

.employee-hero {
  position: relative;
  overflow: hidden;
  min-height: 198px;
  border-radius: 0 0 20px 20px;
  background: linear-gradient(101deg, #4e90eb 0%, #7ea2df 58%, #acb7ea 100%);
}

.employee-hero::before {
  content: "";
  position: absolute;
  inset: 0;
  pointer-events: none;
  background:
    linear-gradient(126deg, rgba(70, 123, 212, 0.2) 6%, rgba(130, 169, 236, 0) 44%),
    radial-gradient(circle at 84% 12%, rgba(204, 219, 255, 0.32) 0, rgba(204, 219, 255, 0.05) 24%, rgba(204, 219, 255, 0) 56%);
}

.employee-hero-content {
  position: absolute;
  inset: 0;
  z-index: 2;
  display: flex;
  min-height: 0;
  width: 100%;
  flex-direction: column;
  justify-content: flex-end;
  align-items: flex-start;
  max-width: 1200px;
  margin: 0 auto;
  padding: 24px 16px 12px 14px;
}

.employee-hero-art {
  position: absolute;
  right: -10%;
  top: -64%;
  width: min(500px, 46vw);
  max-width: none;
  opacity: 0.34;
  pointer-events: none;
  user-select: none;
}

.employee-hero-status-icon {
  width: 16px;
  height: 16px;
  flex: 0 0 16px;
  object-fit: contain;
  opacity: 0.9;
}

.ticker-track {
  display: inline-flex;
  min-width: max-content;
  white-space: nowrap;
  color: #fff;
  font-size: clamp(10px, 0.95vw, 14px);
  font-weight: 600;
  animation: marquee 15s linear infinite;
}

.ticker-item {
  padding: 2px 28px 3px 0;
}

.ticker-track-static {
  animation: none;
}

.menu-content {
  background: rgba(255, 255, 255, 0.18);
  backdrop-filter: blur(16px);
  -webkit-backdrop-filter: blur(16px);
}

.cards-scroll {
  scrollbar-width: none;
  -ms-overflow-style: none;
}

.cards-scroll::-webkit-scrollbar {
  display: none;
}

.cards-photo-panel {
  clip-path: polygon(0 18px, 100% 0, 100% 100%, 0 calc(100% - 24px));
}

.cards-photo-panel-partner {
  top: -18px;
  bottom: 58px;
  clip-path: polygon(0 28px, 100% 0, 100% 100%, 0 calc(100% - 34px));
}

.partner-opportunities-bg::before {
  content: "";
  position: absolute;
  inset: 0 0 66px 0;
  pointer-events: none;
  z-index: 0;
  background:
    radial-gradient(circle at 96% 92%, rgba(253, 246, 167, 0.92) 0, rgba(253, 246, 167, 0.12) 26%, rgba(253, 246, 167, 0) 44%),
    radial-gradient(circle at 84% 68%, rgba(249, 152, 132, 0.82) 0, rgba(249, 152, 132, 0.28) 34%, rgba(249, 152, 132, 0) 62%),
    linear-gradient(94deg,
      #f1f1f1 0%,
      #f1f1f1 33%,
      #ece8f1 44%,
      #cfb5da 54%,
      #af77bf 60%,
      #cf84ad 69%,
      #ea97a1 78%,
      #f3a290 90%,
      #f6be97 100%);
}

.partner-cards-panel {
  background:
    linear-gradient(180deg, rgba(255, 255, 255, 0.24), rgba(255, 255, 255, 0.18)),
    transparent;
}

.partner-gradient-ticker {
  background: linear-gradient(95deg, #24153d 0%, #8f1f66 44%, #c48dc9 100%);
}

.partner-bottom-ticker {
  position: relative;
}

.partner-bottom-ticker::after {
  content: none;
}

.partner-black-wedge {
  background: #07090f;
  clip-path: polygon(0 0, 0 100%, 65% 100%);
}

.office-gallery-track {
  transform: translate3d(0, 0, 0);
}

.office-gallery-card {
  backface-visibility: hidden;
}

.office-gallery-scroll {
  -webkit-overflow-scrolling: touch;
  overscroll-behavior-x: contain;
  scroll-behavior: smooth;
}

.faq-mobile-marquee {
  display: none;
  overflow: hidden;
  width: 100%;
  gap: 8px;
  padding: 0;
  margin: 0;
}

@media (max-width: 639px) {
  .faq-mobile-marquee {
    display: grid;
  }
}

@media (max-width: 767px) {
  .partner-opportunities-bg::before {
    inset: 0 0 58px 0;
  }

  .partner-black-wedge {
    clip-path: polygon(0 28%, 0 100%, 100% 100%);
  }

  .cards-photo-panel-partner {
    top: 0;
    bottom: 48px;
    clip-path: none;
  }

  .partner-hero {
    min-height: 176px;
    border-radius: 0 0 16px 16px;
  }

  .partner-hero-art {
    right: -8px;
    top: -26px;
    width: min(240px, 54vw);
    opacity: 0.24;
  }

  .partner-hero-content {
    min-height: 176px;
    padding: 16px 12px 28px 10px;
  }

  .employee-hero {
    min-height: 168px;
    border-radius: 0 0 16px 16px;
  }

  .employee-hero-content {
    min-height: 0;
    padding: 12px 12px 26px 10px;
  }

  .employee-hero-art {
    right: -10px;
    top: -24px;
    width: min(220px, 50vw);
    opacity: 0.26;
  }

  .office-gallery-section {
    position: relative !important;
    overflow: hidden !important;
    padding-bottom: 8px;
    margin-bottom: 0 !important;
  }

  .office-gallery-scroll {
    overflow-x: auto !important;
    overflow-y: hidden !important;
    touch-action: pan-x;
    padding-bottom: 0;
    margin-bottom: 0;
    line-height: 0;
  }

  .office-gallery-track {
    width: max-content;
    flex-direction: row;
    gap: 12px;
    padding-inline: 6px;
  }

  .office-gallery-track > * {
    scroll-snap-align: center;
  }

  .office-gallery-card {
    width: min(82vw, 340px);
    height: clamp(188px, 52vw, 228px);
  }
}

@media (min-width: 640px) and (max-width: 767px) {
  .office-gallery-card {
    height: 280px;
  }
}

.faq-mobile-track {
  display: inline-flex;
  width: max-content;
  gap: 8px;
  padding: 2px 0 4px;
}

.faq-mobile-track-left {
  animation: faq-marquee-left 20s linear infinite;
}

.faq-mobile-track-right {
  animation: faq-marquee-right 24s linear infinite;
}

.faq-mobile-track-left:active,
.faq-mobile-track-right:active {
  animation-play-state: paused;
}

.faq-mobile-chip {
  max-width: 68vw;
}

@media (min-width: 1024px) {
  .partner-hero {
    min-height: 228px;
    border-radius: 0 0 22px 22px;
  }

  .partner-hero-art {
    right: 12%;
    top: -58%;
    width: min(740px, 46vw);
    opacity: 0.36;
  }

  .partner-hero-content {
    min-height: 228px;
    padding: 18px 30px 24px;
  }

  .employee-hero {
    min-height: 212px;
    border-radius: 0 0 22px 22px;
  }

  .employee-hero-content {
    min-height: 0;
    padding: 14px 24px;
  }

  .employee-hero-art {
    right: -2%;
    top: -60%;
    width: min(560px, 36vw);
    opacity: 0.38;
  }

  .cards-photo-panel {
    clip-path: polygon(0 58px, 100% 0, 100% 100%, 0 calc(100% - 70px));
  }
}

@keyframes marquee {
  from {
    transform: translateX(0);
  }

  to {
    transform: translateX(-50%);
  }
}

@keyframes faq-marquee-left {
  from {
    transform: translateX(0);
  }

  to {
    transform: translateX(-50%);
  }
}

@keyframes faq-marquee-right {
  from {
    transform: translateX(-50%);
  }

  to {
    transform: translateX(0);
  }
}

@media (prefers-reduced-motion: reduce) {
  .faq-mobile-track-left,
  .faq-mobile-track-right {
    animation: none;
  }
}

</style>

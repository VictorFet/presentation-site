import { 
  Wallet, 
  ArrowLeftRight, 
  ShieldCheck, 
  Users, 
  History, 
  Settings, 
  Zap, 
  Layers, 
  Clock, 
  TrendingUp,
  Lock,
  Search,
  CheckCircle2,
  XCircle,
  Cpu,
  Database,
  Globe,
  MessageSquare,
  Layout,
  BarChart3
} from 'lucide-react';

export const PRESENTATION_DATA = {
  title: "Telegram Crypto Exchange",
  subtitle: "Запуск продукта без архитектурного тупика",
  clientRequest: "Разработка Telegram-бота для криптообмена с core-функционалом уровня Swapster",
  
  hero: {
    headline: "Telegram-first Crypto Exchange",
    subheadline: "Быстрый запуск, безопасная архитектура и фундамент для масштабирования.",
    cta: "Посмотреть предложение"
  },

  context: {
    title: "Контекст и задача",
    description: "Рынок требует быстрых и безопасных решений для обмена криптовалют внутри Telegram. Наша цель — создать продукт, который сочетает в себе простоту бота и надежность полноценной биржи.",
    challenges: [
      "Высокий порог входа для новых пользователей",
      "Риски безопасности и AML-комплаенса",
      "Сложность масштабирования простых ботов в веб-продукты"
    ]
  },

  whyNow: {
    title: "Почему сейчас?",
    points: [
      {
        title: "Speed to Market",
        description: "Запуск MVP за 6 недель позволяет захватить долю рынка и начать валидацию гипотез немедленно."
      },
      {
        title: "Telegram Ecosystem",
        description: "Mini Apps и Bot API достигли зрелости, позволяя создавать UX уровня нативных приложений."
      },
      {
        title: "Rational Scope",
        description: "Фокус на core-механике исключает переплату за избыточный функционал на старте."
      }
    ]
  },

  scope: {
    title: "Объем работ (Scope)",
    in: [
      "Telegram Bot UI & Mini App (Option 2)",
      "Wallet Dashboard (BTC, ETH, TON, TRC20, BNB)",
      "Deposit & Send flows",
      "Internal Swap Engine",
      "AML Screening (Address & TX)",
      "2-Level Referral Program",
      "Operation History & Notifications",
      "Admin Panel & Monitoring"
    ],
    out: [
      "Виртуальные карты (Phase 2)",
      "Gift Cards (Phase 2)",
      "Нативные iOS/Android приложения",
      "Полноценный Fiat Acquiring"
    ]
  },

  options: [
    {
      id: 1,
      title: "Option 1: Telegram Bot Only",
      description: "Основной интерфейс через команды и inline-кнопки. Идеально для минимального бюджета.",
      budget: "14 362 USD",
      duration: "5-6 недель",
      features: ["Telegram Bot UI", "Core Backend", "Blockchain Integrations", "AML Module"],
      pros: ["Минимальный бюджет", "Быстрый запуск", "Низкие накладные расходы"]
    },
    {
      id: 2,
      title: "Option 2: Bot + Mini App",
      description: "Полноценный Web UI внутри Telegram. Лучший UX и готовность к выходу в Web.",
      budget: "15 994 USD",
      duration: "6 недель",
      features: ["Telegram Bot", "Telegram Mini App (React)", "Core Backend", "Blockchain Integrations"],
      pros: ["Премиальный UX", "Web-ready foundation", "Меньше ограничений UI", "Проще развитие в standalone web"]
    }
  ],

  architecture: {
    title: "Архитектура решения",
    description: "Мы строим модульный монолит — это 'золотая середина' между скоростью разработки и будущей масштабируемостью.",
    layers: [
      {
        name: "Channel Layer",
        items: ["Telegram Bot API", "Telegram Mini App SDK"],
        icon: MessageSquare
      },
      {
        name: "Application Layer",
        items: ["NestJS API", "Auth & Session", "Business Logic"],
        icon: Layout
      },
      {
        name: "Integration Layer",
        items: ["Blockchain Gateways", "AML Providers", "Rate Providers"],
        icon: Layers
      },
      {
        name: "Data Layer",
        items: ["PostgreSQL (System of Record)", "Redis (Cache & Queues)"],
        icon: Database
      }
    ]
  },

  security: {
    title: "Безопасность и AML",
    points: [
      {
        title: "AML Screening",
        description: "Интеграция с Crystal/Chainalysis для проверки адресов и транзакций на риск."
      },
      {
        title: "Immutable Ledger",
        description: "Все финансовые операции фиксируются в неизменяемом журнале событий."
      },
      {
        title: "Secret Management",
        description: "Ключи и секреты хранятся в изолированных хранилищах (Vault/Secret Manager)."
      },
      {
        title: "Audit Trail",
        description: "Полное логирование административных действий и критических операций."
      }
    ]
  },

  roadmap: [
    { stage: "Discovery & Analytics", duration: "1 неделя", status: "start" },
    { stage: "Architecture & Contracts", duration: "0.5 недели", status: "process" },
    { stage: "Backend Core & Ledger", duration: "2 недели", status: "process" },
    { stage: "Blockchain & AML Integration", duration: "1.5 недели", status: "process" },
    { stage: "Bot & Mini App Development", duration: "1.5 недели", status: "process" },
    { stage: "QA & Stabilization", duration: "1 неделя", status: "finish" }
  ],

  estimate: {
    option1: [
      { role: "PM / Analyst", cost: 980 },
      { role: "Solution Architect", cost: 1210 },
      { role: "Backend Dev", cost: 4256 },
      { role: "Blockchain Dev", cost: 2688 },
      { role: "Bot Dev", cost: 2448 },
      { role: "UI/UX Designer", cost: 560 },
      { role: "QA Engineer", cost: 1100 },
      { role: "DevOps", cost: 680 },
      { role: "Reserve", cost: 440 }
    ],
    option2: [
      { role: "PM / Analyst", cost: 1050 },
      { role: "Solution Architect", cost: 1320 },
      { role: "Backend Dev", cost: 4332 },
      { role: "Blockchain Dev", cost: 2688 },
      { role: "Bot Dev", cost: 1632 },
      { role: "Frontend Dev (Mini App)", cost: 1972 },
      { role: "UI/UX Designer", cost: 672 },
      { role: "QA Engineer", cost: 1200 },
      { role: "DevOps", cost: 748 },
      { role: "Reserve", cost: 380 }
    ]
  },

  risks: [
    {
      title: "Зависимость от провайдеров",
      mitigation: "Использование абстрактного слоя интеграции для быстрой смены провайдера ликвидности или AML."
    },
    {
      title: "Регуляторные изменения",
      mitigation: "Архитектура позволяет быстро добавить KYC/KYB модули без переработки ядра."
    },
    {
      title: "Безопасность ключей",
      mitigation: "Использование managed custody решений или аппаратных модулей безопасности (HSM)."
    }
  ],

  whyUs: [
    {
      title: "Product Thinking",
      description: "Мы не просто пишем код, мы проектируем продукт, готовый к рыночным нагрузкам."
    },
    {
      title: "Crypto Expertise",
      description: "Глубокое понимание специфики блокчейн-сетей, комиссий и безопасности транзакций."
    },
    {
      title: "Delivery Confidence",
      description: "Прозрачная смета и реалистичный roadmap с учетом всех рисков."
    }
  ]
};

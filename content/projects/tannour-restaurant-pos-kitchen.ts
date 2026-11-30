import type { Project } from "./types";

const project: Project = {
  id: 2,
  slug: "tannour-restaurant-pos-kitchen",
  order: 2,
  title: { en: "Tannour", ar: "تنّور" },
  subtitle: { en: "Cashier, Kitchen Display & QR Menu for Restaurants", ar: "نظام كاشير وشاشة مطبخ ومنيو QR للمطاعم" },
  description: {
    en: "An Arabic-first SaaS platform for restaurant operations: a point-of-sale for cashiers, a live kitchen display, and a QR menu that lets customers order straight from their phones without an app or account. Each restaurant runs its own menu, staff, and orders in isolation, and goes live only after owner approval. Real-time updates sync the cashier, kitchen, and customer, prices round to the nearest 250 IQD, and the day can be closed into a fixed, unchanging record. Covered by over 90 automated tests for order logic, billing, data isolation, permissions, and QR parsing.",
    ar: "منصة SaaS للمطاعم بالعربي أولاً: نظام نقطة بيع للكاشير، وشاشة مطبخ لحظية، ومنيو QR يتيح للعملاء الطلب من هاتفهم مباشرة بدون تطبيق أو حساب. كل مطعم يدير قائمته وموظفيه وطلباته بشكل منفصل، ولا يُفعَّل إلا بعد موافقة مالك المنصة. تحديثات لحظية تربط الكاشير والمطبخ والعميل، مع تقريب الأسعار لأقرب 250 دينار، وإقفال يومي بأرقام ثابتة لا تتغير. مغطى بأكثر من 90 اختبارًا آليًا لمنطق الطلبات والفوترة وفصل البيانات والصلاحيات وقراءة رموز QR.",
  },
  cover: "/project/tannour-restaurant-pos-kitchen/cover.webp",
  gallery: ["/project/tannour-restaurant-pos-kitchen/1.webp", "/project/tannour-restaurant-pos-kitchen/2.webp", "/project/tannour-restaurant-pos-kitchen/3.webp"],
  tags: ["TanStack Start", "React", "TypeScript", "PostgreSQL", "Prisma", "Better Auth", "Tailwind CSS", "Docker"],
  link: "https://tannor.hassatech.com",
  architecture: {
    nodes: [
      {
        id: "fe",
        type: "frontend",
        label: { en: "TanStack Start (React)", ar: "TanStack Start (React)" },
        details: {
          en: "Full RTL Arabic interface for the cashier POS, kitchen display, and the customer-facing QR menu, built with Tailwind CSS.",
          ar: "واجهة عربية RTL كاملة لنظام الكاشير وشاشة المطبخ ومنيو QR الموجّه للعملاء، مبنية بـ Tailwind CSS.",
        },
      },
      {
        id: "api",
        type: "backend",
        label: { en: "Server Functions", ar: "دوال الخادم" },
        details: {
          en: "Type-safe server functions enforcing per-restaurant data isolation and role permissions for owner, manager, cashier, and kitchen.",
          ar: "دوال خادم آمنة الأنواع تفرض فصل البيانات بين المطاعم وصلاحيات الأدوار للمالك والمدير والكاشير والمطبخ.",
        },
      },
      {
        id: "auth",
        type: "backend",
        label: { en: "Better Auth", ar: "Better Auth" },
        details: {
          en: "Session-based authentication with multi-restaurant organizations and role-based access control.",
          ar: "مصادقة قائمة على الجلسات مع دعم مؤسسات متعددة المطاعم وصلاحيات حسب الدور.",
        },
      },
      {
        id: "rt",
        type: "backend",
        label: { en: "Realtime Updates", ar: "تحديثات لحظية" },
        details: {
          en: "WebSocket channel syncing live order status between the cashier, kitchen screen, and QR menu.",
          ar: "قناة WebSocket تزامن حالة الطلبات لحظيًا بين الكاشير وشاشة المطبخ ومنيو QR.",
        },
      },
      {
        id: "db",
        type: "database",
        label: { en: "PostgreSQL + Prisma", ar: "PostgreSQL + Prisma" },
        details: {
          en: "Relational schema managed with Prisma ORM for restaurants, menus, orders, billing, and daily closing records.",
          ar: "قاعدة بيانات علائقية تُدار عبر Prisma ORM للمطاعم والقوائم والطلبات والفوترة وسجلات الإقفال اليومي.",
        },
      },
    ],
    edges: [
      { from: "fe", to: "api", label: "Server function calls" },
      { from: "fe", to: "rt", label: "WebSocket events" },
      { from: "api", to: "auth", label: "Session & role checks" },
      { from: "api", to: "db", label: "Prisma Client" },
    ],
  },
};

export default project;

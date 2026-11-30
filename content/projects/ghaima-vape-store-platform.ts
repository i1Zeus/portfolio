import type { Project } from "./types";

const project: Project = {
  id: 3,
  slug: "ghaima-vape-store-platform",
  order: 3,
  title: { en: "Ghaima", ar: "غيمة" },
  subtitle: { en: "Menu & Directory Platform for Vape Shops in Iraq", ar: "منيو ودليل لمتاجر الفيب في العراق" },
  description: {
    en: "An Arabic-first subscription SaaS for Iraqi vape shops, restricted to adults (18+). Each store publishes a branded menu with its own name, logo, colors, and QR code, and manages products, prices, and inventory from a dashboard. Stores can opt into a public directory so nearby customers can find them, with location shared via GPS or a self-hosted map pin rather than an external geocoding service. Higher-tier plans add a cart, ordering, delivery, order tracking, staff accounts, reviews, and reporting. Store data is isolated at the database level with Row-Level Security layered on top of server-side permission checks, and the platform is covered by over 250 automated tests.",
    ar: "منصة SaaS للاشتراكات بالعربي أولاً لمتاجر الفيب في العراق، مخصصة للبالغين فقط (١٨+). كل متجر ينشر منيو بهويته الخاصة (اسم وشعار وألوان) مع رمز QR، ويدير منتجاته وأسعاره ومخزونه من لوحة تحكم. يمكن للمتاجر الانضمام إلى دليل عام ليجدها العملاء القريبون، مع مشاركة الموقع عبر GPS أو تحديد نقطة على خريطة مستضافة ذاتيًا بدل الاعتماد على خدمة خارجية. الخطط الأعلى تضيف سلة شراء وطلبات وتوصيل وتتبع الطلبات وحسابات للموظفين وتقييمات وتقارير. بيانات المتاجر مفصولة على مستوى قاعدة البيانات عبر Row-Level Security إضافة إلى صلاحيات من جهة الخادم، والمنصة مغطاة بأكثر من 250 اختبارًا آليًا.",
  },
  cover: "/project/ghaima-vape-store-platform/cover.webp",
  gallery: ["/project/ghaima-vape-store-platform/1.webp", "/project/ghaima-vape-store-platform/2.webp"],
  tags: ["TanStack Start", "React", "TypeScript", "PostgreSQL", "Prisma", "Better Auth", "Tailwind CSS", "Docker"],
  link: "https://ghaima.hassatech.com",
  architecture: {
    nodes: [
      {
        id: "fe",
        type: "frontend",
        label: { en: "TanStack Start (React)", ar: "TanStack Start (React)" },
        details: {
          en: "RTL Arabic storefronts per vape shop with branded menus, a self-hosted Iraq map, and an owner dashboard.",
          ar: "واجهات متاجر عربية RTL لكل متجر فيب بهوية خاصة، وخريطة عراق مستضافة ذاتيًا، ولوحة تحكم للمالك.",
        },
      },
      {
        id: "api",
        type: "backend",
        label: { en: "Server Functions", ar: "دوال الخادم" },
        details: {
          en: "Server functions for menus, inventory, orders, subscriptions, reviews, and directory listings.",
          ar: "دوال خادم للقوائم والمخزون والطلبات والاشتراكات والتقييمات وقوائم الدليل.",
        },
      },
      {
        id: "auth",
        type: "backend",
        label: { en: "Better Auth", ar: "Better Auth" },
        details: {
          en: "Session-based authentication with multi-store organizations and staff role permissions.",
          ar: "مصادقة قائمة على الجلسات مع مؤسسات متعددة المتاجر وصلاحيات أدوار الموظفين.",
        },
      },
      {
        id: "db",
        type: "database",
        label: { en: "PostgreSQL + Prisma (RLS)", ar: "PostgreSQL + Prisma (RLS)" },
        details: {
          en: "Relational schema with Row-Level Security enforcing store data isolation, managed via Prisma ORM.",
          ar: "قاعدة بيانات علائقية مع Row-Level Security لفصل بيانات كل متجر، تُدار عبر Prisma ORM.",
        },
      },
    ],
    edges: [
      { from: "fe", to: "api", label: "Server function calls" },
      { from: "api", to: "auth", label: "Session & role checks" },
      { from: "api", to: "db", label: "Prisma Client + RLS" },
    ],
  },
};

export default project;

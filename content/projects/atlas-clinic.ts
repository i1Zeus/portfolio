import type { Project } from "./types";

const project: Project = {
  id: 1,
  slug: "atlas-clinic",
  order: 1,
  title: { en: "Atlas Clinic", ar: "أطلس كلينيك" },
  subtitle: { en: "Multi-Clinic Cloud System", ar: "نظام سحابي متعدد العيادات" },
  description: {
    en: "A multi-clinic SaaS platform that runs a clinic's full operation from one dashboard: patient records, scheduling, visits and treatments, billing and payments, inventory, HR and payroll, CRM, WhatsApp, and reporting. Specialty modules cover dentistry with an interactive tooth chart and multi-session treatment plans, and cosmetic/dermatology care with face and body mapping plus injection and laser logs. Arabic, Kurdish, and English interfaces with full RTL support, dual currency (IQD/USD), automatic WhatsApp appointment reminders, auto-generated invoices with A4 and 80mm thermal printing, and inventory that deducts automatically when a visit is completed. Multi-tenancy is enforced with a clinic_id column and global scope on every table, with 199 permissions across 48 groups and a broad automated test suite.",
    ar: "منصة SaaS متعددة العيادات تدير العمل الكامل للعيادة من لوحة واحدة: سجلات المرضى والمواعيد والزيارات والعلاجات والفوترة والمدفوعات والمخزون والموارد البشرية والرواتب وإدارة العلاقات وواتساب والتقارير. تشمل وحدات تخصصية لطب الأسنان مع مخطط أسنان تفاعلي وخطط علاج متعددة الجلسات، وللتجميل والجلدية مع رسم خرائط للوجه والجسم وسجلات الحقن والليزر. واجهات عربية وكردية وإنجليزية بدعم RTL كامل، وعملتين (دينار/دولار)، وتذكيرات مواعيد تلقائية عبر واتساب، وفواتير تُبنى آليًا مع طباعة A4 وإيصالات حرارية 80mm، ومخزون يُخصم تلقائيًا عند إتمام الزيارة. تعدد المستأجرين مطبّق عبر عمود clinic_id ونطاق عام على كل جدول، مع 199 صلاحية ضمن 48 مجموعة ومجموعة اختبارات آلية واسعة.",
  },
  cover: "/project/atlas-clinic/cover.webp",
  gallery: [
    "/project/atlas-clinic/1.webp",
    "/project/atlas-clinic/2.webp",
    "/project/atlas-clinic/3.webp",
    "/project/atlas-clinic/4.webp",
    "/project/atlas-clinic/5.webp",
    "/project/atlas-clinic/6.webp",
    "/project/atlas-clinic/7.webp",
    "/project/atlas-clinic/8.webp",
  ],
  tags: ["Laravel", "PHP", "Blade", "Tailwind CSS", "MySQL", "WhatsApp API"],
  link: "https://althea.caph-cloud.com",
  architecture: {
    nodes: [
      {
        id: "fe",
        type: "frontend",
        label: { en: "Blade + Tailwind CSS v4", ar: "Blade + Tailwind CSS v4" },
        details: {
          en: "Arabic/Kurdish/English RTL-ready interface covering the patient portal, agenda, dental chart, and cosmetic body map.",
          ar: "واجهة عربية/كردية/إنجليزية جاهزة لـ RTL تغطي بوابة المريض والمواعيد ومخطط الأسنان وخريطة الجسم التجميلية.",
        },
      },
      {
        id: "api",
        type: "backend",
        label: { en: "Laravel 12", ar: "Laravel 12" },
        details: {
          en: "Application server handling scheduling, billing, inventory deduction, HR/payroll, and WhatsApp messaging via Green API or OTPIQ.",
          ar: "خادم التطبيق يدير المواعيد والفوترة وخصم المخزون والموارد البشرية والرواتب والمراسلة عبر واتساب باستخدام Green API أو OTPIQ.",
        },
      },
      {
        id: "tenant",
        type: "backend",
        label: { en: "Multi-Tenancy Layer", ar: "طبقة تعدد المستأجرين" },
        details: {
          en: "A clinic_id column and global scope on every table, with 199 granular permissions across 48 groups per clinic.",
          ar: "عمود clinic_id ونطاق عام على كل جدول، مع 199 صلاحية دقيقة ضمن 48 مجموعة لكل عيادة.",
        },
      },
      {
        id: "db",
        type: "database",
        label: { en: "MySQL", ar: "MySQL" },
        details: {
          en: "Relational database with over 100 migrations covering patients, visits, treatments, invoices, and inventory.",
          ar: "قاعدة بيانات علائقية بأكثر من 100 ترحيل تغطي المرضى والزيارات والعلاجات والفواتير والمخزون.",
        },
      },
      {
        id: "whatsapp",
        type: "external",
        label: { en: "Green API / OTPIQ", ar: "Green API / OTPIQ" },
        details: {
          en: "WhatsApp integration for appointment reminders, receipts, lead capture, and an in-app inbox.",
          ar: "تكامل واتساب للتذكير بالمواعيد والإيصالات واستقبال العملاء المحتملين وصندوق محادثات داخل النظام.",
        },
      },
    ],
    edges: [
      { from: "fe", to: "api", label: "HTTP requests" },
      { from: "api", to: "tenant", label: "Tenant scoping" },
      { from: "tenant", to: "db", label: "Scoped queries" },
      { from: "api", to: "whatsapp", label: "Webhooks & messages" },
    ],
  },
};

export default project;

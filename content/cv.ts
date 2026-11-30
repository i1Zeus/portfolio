import type { Localized } from "./projects/types";

/**
 * CV content, transcribed from public/hussein-najah-cv.pdf (Arabic translated).
 * Phone, gender and birth month are intentionally left out of the web version.
 * Dates are "YYYY-MM"; update this file and the PDF together.
 */

export interface CvJob {
  role: Localized;
  company: string;
  location: Localized;
  start: string;
  end: string;
  bullets: Localized[];
}

export interface CvProject {
  name: string;
  kind: Localized;
  url: string;
  /** Portfolio case-study slug, when one exists. */
  slug?: string;
  bullets: Localized[];
}

export const cv = {
  name: { en: "Hussein Najah Shaban", ar: "حسين نجاح شعبان" } as Localized,
  title: { en: "Full Stack Software Engineer", ar: "مهندس برمجيات متكامل (Full Stack)" } as Localized,
  location: { en: "Basra, Iraq", ar: "البصرة، العراق" } as Localized,
  email: "husseinnajah.it@gmail.com",
  website: "https://www.hussein-najah.com",
  pdf: "/hussein-najah-cv.pdf",

  summary: {
    en: "Results-driven Full Stack Software Engineer with over 6 years of professional experience designing, developing, and deploying scalable web applications across diverse industries. Demonstrated expertise in both front-end and back-end development, with a strong command of modern JavaScript ecosystems and infrastructure tooling. Graduated with distinction — ranked 2nd in the College of Computer Science and Information Technology — and holds internationally recognized certifications in web development and professional safety management. Known for translating complex technical requirements into clean, maintainable solutions while collaborating effectively within cross-functional teams.",
    ar: "مهندس برمجيات متكامل (Full Stack) يركّز على النتائج، بخبرة مهنية تزيد على 6 سنوات في تصميم وتطوير ونشر تطبيقات ويب قابلة للتوسع عبر قطاعات متنوعة. يمتلك خبرة واضحة في الواجهات الأمامية والخلفية، مع إتقان قوي لأنظمة JavaScript الحديثة وأدوات البنية التحتية. تخرّج بدرجة امتياز - وحصل على المرتبة الثانية في كلية علوم الحاسوب وتكنولوجيا المعلومات - ويحمل شهادات معتمدة دولياً في تطوير الويب والسلامة المهنية. معروف بتحويل المتطلبات التقنية المعقدة إلى حلول نظيفة وقابلة للصيانة، مع تعاون فعّال ضمن فرق متعددة التخصصات.",
  } as Localized,

  experience: [
    {
      role: { en: "Software Engineer", ar: "مهندس برمجيات" },
      company: "Devhouse",
      location: { en: "Basra, Iraq", ar: "البصرة، العراق" },
      start: "2024-12",
      end: "2026-01",
      bullets: [
        {
          en: "Designed and implemented multiple full-stack web systems in close collaboration with UI/UX designers and cross-functional development teams.",
          ar: "تصميم وتنفيذ عدة أنظمة ويب متكاملة بالتعاون الوثيق مع مصممي UI/UX وفرق تطوير متعددة التخصصات.",
        },
        {
          en: "Translated complex business requirements into scalable, maintainable technical solutions while ensuring seamless system integration across services.",
          ar: "تحويل متطلبات العمل المعقدة إلى حلول تقنية قابلة للتوسع والصيانة مع ضمان تكامل سلس بين الأنظمة والخدمات.",
        },
        {
          en: "Contributed to the continuous improvement of development workflows, code quality standards, and engineering best practices.",
          ar: "المساهمة في التحسين المستمر لسير عمل التطوير ومعايير جودة الشيفرة وأفضل الممارسات الهندسية.",
        },
      ],
    },
    {
      role: { en: "Software Engineer — Web Administrator", ar: "مهندس برمجيات - مدير مواقع ويب" },
      company: "Gulf Falcon General Trading LLC",
      location: { en: "Basra, Iraq", ar: "البصرة، العراق" },
      start: "2024-05",
      end: "2024-08",
      bullets: [
        {
          en: "Managed, maintained, and optimized company websites and digital services to ensure consistent availability and performance.",
          ar: "إدارة وصيانة وتحسين مواقع الشركة وخدماتها الرقمية لضمان توفرها وأدائها باستمرار.",
        },
        {
          en: "Developed and enhanced internal and external web solutions that supported key business operations and improved digital efficiency.",
          ar: "تطوير وتحسين حلول ويب داخلية وخارجية دعمت عمليات العمل الأساسية وحسّنت الكفاءة الرقمية.",
        },
        {
          en: "Oversaw content updates, website reliability, and technical issue resolution across the company's online platforms.",
          ar: "الإشراف على تحديث المحتوى وموثوقية المواقع وحل المشكلات التقنية عبر منصات الشركة الرقمية.",
        },
      ],
    },
    {
      role: { en: "Front-End Developer", ar: "مطور واجهات أمامية" },
      company: "LVN",
      location: { en: "Basra, Iraq", ar: "البصرة، العراق" },
      start: "2023-09",
      end: "2024-01",
      bullets: [
        {
          en: "Modernized and improved legacy system interfaces through responsive, accessible UI components built to current web standards.",
          ar: "تحديث وتحسين واجهات الأنظمة القديمة عبر مكونات واجهة متجاوبة وسهلة الوصول مبنية وفق معايير الويب الحديثة.",
        },
        {
          en: "Enhanced user experience across platforms by implementing intuitive, performant front-end solutions aligned with design specifications.",
          ar: "تحسين تجربة المستخدم عبر المنصات بتنفيذ حلول واجهات أمامية سلسة وعالية الأداء تتوافق مع مواصفات التصميم.",
        },
        {
          en: "Collaborated with cross-functional team members to deliver features on schedule and in accordance with project goals.",
          ar: "التعاون مع أعضاء فرق متعددة التخصصات لتسليم المزايا في الوقت المحدد وبما يتوافق مع أهداف المشروع.",
        },
      ],
    },
    {
      role: { en: "Full Stack Developer", ar: "مطور ويب متكامل" },
      company: "Independent Freelance Practice",
      location: { en: "Global", ar: "عن بُعد، عالمياً" },
      start: "2022-12",
      end: "2026-11",
      bullets: [
        {
          en: "Delivered end-to-end full-stack web applications for local and international clients, managing projects from requirements gathering through deployment.",
          ar: "تسليم تطبيقات ويب متكاملة من البداية إلى النهاية لعملاء محليين ودوليين، مع إدارة المشاريع من جمع المتطلبات حتى النشر.",
        },
        {
          en: "Independently handled UI/UX design, front-end development, back-end architecture, and database integration within single-developer engagements.",
          ar: "تولي تصميم UI/UX والواجهات الأمامية وهندسة الأنظمة الخلفية وتكامل قواعد البيانات بشكل مستقل ضمن مشاريع فردية.",
        },
        {
          en: "Maintained direct client communication to propose solutions, manage expectations, and ensure timely, high-quality delivery.",
          ar: "الحفاظ على تواصل مباشر مع العملاء لاقتراح الحلول وإدارة التوقعات وضمان التسليم بجودة عالية وفي الوقت المحدد.",
        },
      ],
    },
  ] as CvJob[],

  projects: [
    {
      name: "Tannour",
      kind: { en: "Restaurant POS & Kitchen Management Platform", ar: "منصة كاشير وإدارة مطبخ للمطاعم" },
      url: "https://tannor.hassatech.com",
      slug: "tannour-restaurant-pos-kitchen",
      bullets: [
        {
          en: "Designed and developed a multi-tenant Arabic-first SaaS platform for restaurant operations, covering POS cashier, real-time kitchen display, and QR-code customer menu ordering.",
          ar: "تصميم وتطوير منصة SaaS متعددة المستأجرين بالعربي أولاً لعمليات المطاعم، تشمل كاشير نقطة البيع وشاشة مطبخ لحظية وطلب عبر منيو QR للعملاء.",
        },
        {
          en: "Implemented WebSocket-based real-time order synchronization between cashier, kitchen, and customer-facing interfaces with per-restaurant data isolation enforced at the database level.",
          ar: "تنفيذ تزامن لحظي للطلبات عبر WebSocket بين الكاشير والمطبخ وواجهات العملاء، مع فصل بيانات كل مطعم على مستوى قاعدة البيانات.",
        },
        {
          en: "Built a platform-owner approval workflow, role-based access control (owner, manager, cashier, kitchen), and a closed daily reporting system ensuring immutable financial records.",
          ar: "بناء مسار موافقة من مالك المنصة، وصلاحيات حسب الدور (مالك، مدير، كاشير، مطبخ)، ونظام إقفال يومي يضمن سجلات مالية ثابتة لا تتغير.",
        },
        {
          en: "Covered by over 90 automated tests spanning order logic, billing calculations, restaurant isolation, permissions, and QR code scanning.",
          ar: "مغطاة بأكثر من 90 اختبارًا آليًا تشمل منطق الطلبات وحسابات الفوترة وفصل بيانات المطاعم والصلاحيات وقراءة رموز QR.",
        },
      ],
    },
    {
      name: "Atlas Clinic",
      kind: { en: "Multi-Clinic Healthcare Management System", ar: "نظام إدارة عيادات متعدد" },
      url: "https://althea.caph-cloud.com",
      slug: "atlas-clinic",
      bullets: [
        {
          en: "Architected and delivered a comprehensive cloud-based SaaS platform serving multiple medical clinics, unifying patient records, appointment scheduling, billing, inventory, HR, and WhatsApp communications in a single system.",
          ar: "بناء وتسليم منصة SaaS سحابية شاملة تخدم عدة عيادات طبية، توحّد سجلات المرضى والمواعيد والفوترة والمخزون والموارد البشرية ومراسلات واتساب في نظام واحد.",
        },
        {
          en: "Implemented specialty modules for dentistry (interactive dental chart, multi-session treatment plans) and aesthetics/dermatology (facial and body mapping, injection and laser session records).",
          ar: "تنفيذ وحدات تخصصية لطب الأسنان (مخطط أسنان تفاعلي وخطط علاج متعددة الجلسات) والتجميل/الجلدية (رسم خرائط للوجه والجسم وسجلات الحقن والليزر).",
        },
        {
          en: "Enforced strict multi-tenant data isolation via clinic_id-scoped database queries, 199 granular permissions across 48 role groups, and a documented security hardening phase with a full audit report.",
          ar: "فرض فصل صارم للبيانات بين العيادات عبر استعلامات محصورة بـ clinic_id، و199 صلاحية دقيقة ضمن 48 مجموعة أدوار، ومرحلة تحصين أمني موثقة مع تقرير تدقيق كامل.",
        },
        {
          en: "Integrated WhatsApp (via Green API and OTPIQ) for automated appointment reminders, receipt delivery, and inbound message routing to CRM leads.",
          ar: "دمج واتساب (عبر Green API و OTPIQ) للتذكير التلقائي بالمواعيد وتسليم الإيصالات وتوجيه الرسائل الواردة كعملاء محتملين في نظام CRM.",
        },
      ],
    },
    {
      name: "Ghaima",
      kind: { en: "Vape Store Platform & Directory (Iraq)", ar: "منصة ودليل لمتاجر الفيب في العراق" },
      url: "https://ghaima.hassatech.com",
      slug: "ghaima-vape-store-platform",
      bullets: [
        {
          en: "Built an Arabic-first multi-tenant SaaS platform for vape retailers in Iraq, providing each store with a branded QR-linked menu, inventory and pricing management, and order tracking with delivery.",
          ar: "بناء منصة SaaS متعددة المستأجرين بالعربي أولاً لمتاجر الفيب في العراق، توفر لكل متجر منيو مرتبط برمز QR بهويته الخاصة، وإدارة مخزون وأسعار، وتتبع طلبات مع توصيل.",
        },
        {
          en: "Developed a geo-based store directory leveraging a self-hosted Iraq map, allowing customers to locate nearby stores and products without reliance on WhatsApp Business (which prohibits tobacco-adjacent commerce).",
          ar: "تطوير دليل متاجر جغرافي يعتمد على خريطة عراق مستضافة ذاتيًا، يتيح للعملاء إيجاد المتاجر والمنتجات القريبة دون الاعتماد على واتساب بزنس (الذي يحظر التجارة المرتبطة بالتبغ).",
        },
        {
          en: "Enforced per-store data isolation through Row-Level Security and server-side permission checks; covered by over 250 automated tests across all core domains.",
          ar: "فرض فصل بيانات كل متجر عبر Row-Level Security وتحقق من الصلاحيات من جهة الخادم، مع تغطية بأكثر من 250 اختبارًا آليًا عبر جميع الوظائف الأساسية.",
        },
      ],
    },
    {
      name: "IMA Portal",
      kind: { en: "Iraqi Medical Association Digital Gateway", ar: "البوابة الرقمية لنقابة أطباء العراق" },
      url: "https://ida.basrahdocassos.iq",
      slug: "ima-portal",
      bullets: [
        {
          en: "Designed and developed the official digital portal for the Iraqi Medical Association – Basra Branch, digitizing physician accreditation, online examinations, CME tracking, seminars, secure electronic elections, and QR-verified digital certificates.",
          ar: "تصميم وتطوير البوابة الرقمية الرسمية لنقابة أطباء العراق - فرع البصرة، ورقمنة اعتماد الأطباء والامتحانات الإلكترونية وتتبع نقاط CME والندوات والانتخابات الإلكترونية الآمنة والشهادات الرقمية المحققة عبر QR.",
        },
        {
          en: "Implemented real-time WebSocket channels (Socket.IO) for live exam session and election updates, with role-based access for physicians, students, examiners, and administrators.",
          ar: "تنفيذ قنوات لحظية عبر WebSocket (Socket.IO) لتحديثات جلسات الامتحانات والانتخابات المباشرة، مع صلاحيات حسب الدور للأطباء والطلبة والممتحنين والإداريين.",
        },
        {
          en: "Replaced entirely paper-based, fragmented association workflows with a unified platform serving active member physicians in Basra.",
          ar: "استبدال سير عمل النقابة الورقي والمجزأ بالكامل بمنصة موحدة تخدم الأطباء الأعضاء النشطين في البصرة.",
        },
      ],
    },
    {
      name: "Taeen Platform",
      kind: { en: "Job Posting Website", ar: "منصة نشر وظائف" },
      url: "https://taeen.iq",
      slug: "taeen",
      bullets: [
        {
          en: "Designed, developed, and launched a professional job posting platform serving the local employment market with responsive layouts and optimized user flows.",
          ar: "تصميم وتطوير وإطلاق منصة احترافية لنشر الوظائف تخدم سوق العمل المحلي بتصاميم متجاوبة وتجربة مستخدم محسّنة.",
        },
      ],
    },
    {
      name: "E-Store",
      kind: { en: "Consumer Electronics Platform", ar: "منصة إلكترونيات استهلاكية" },
      url: "https://www.estore.iq",
      slug: "estore",
      bullets: [
        {
          en: "Built and maintained a scalable online retail platform for consumer electronics, mobile devices, and accessories, with product browsing, cart management, and checkout.",
          ar: "بناء وصيانة منصة تجزئة إلكترونية قابلة للتوسع للإلكترونيات الاستهلاكية والهواتف والإكسسوارات، مع تصفح المنتجات وإدارة السلة وإتمام الطلب.",
        },
      ],
    },
  ] as CvProject[],

  skills: [
    "JavaScript (ES6+)",
    "TypeScript",
    "React.js",
    "Next.js",
    "TanStack Start",
    "Node.js",
    "NestJS",
    "Express.js",
    "HTML5, CSS3",
    "Tailwind CSS",
    "RESTful APIs",
    "Authentication & Authorization",
    "PostgreSQL",
    "Prisma ORM",
    "Git & GitHub",
    "Figma",
    "Echo API",
    "Docker",
    "Cloudflare R2",
    "Socket.IO",
    "Windows Server",
    "Active Directory",
    "DNS",
    "DHCP",
    "VMware",
    "Hypervisors",
    "Network Switching & Firewalls",
    "DevOps Fundamentals",
  ],

  languages: [
    { name: { en: "Arabic", ar: "العربية" }, level: { en: "Native", ar: "اللغة الأم" } },
    {
      name: { en: "English", ar: "الإنجليزية" },
      level: { en: "Advanced (C2 Proficient / Professional Working Proficiency)", ar: "متقدم (C2 Proficient / كفاءة مهنية)" },
    },
    { name: { en: "Persian", ar: "الفارسية" }, level: { en: "Beginner", ar: "مبتدئ" } },
  ] as { name: Localized; level: Localized }[],

  education: [
    {
      degree: {
        en: "Bachelor's Degree in Computer Science and Information Technology",
        ar: "بكالوريوس علوم الحاسوب وتكنولوجيا المعلومات",
      },
      school: {
        en: "College of Computer Science and Information Technology",
        ar: "كلية علوم الحاسوب وتكنولوجيا المعلومات",
      },
      start: "2021",
      end: "2025",
      notes: [
        { en: "Graduated with distinction.", ar: "التخرج بدرجة امتياز." },
        { en: "Ranked 2nd place in college.", ar: "المرتبة الثانية على الكلية." },
      ],
    },
  ] as { degree: Localized; school: Localized; start: string; end: string; notes: Localized[] }[],

  certificates: [
    {
      name: "Front End Development Libraries",
      issuer: "freeCodeCamp",
      url: "https://www.freecodecamp.org/certification/i1zeus/front-end-development-libraries",
    },
    {
      name: "JavaScript Algorithms and Data Structures",
      issuer: "freeCodeCamp",
      url: "https://www.freecodecamp.org/certification/i1zeus/javascript-algorithms-and-data-structures",
    },
    {
      name: "Responsive Web Design",
      issuer: "freeCodeCamp",
      url: "https://www.freecodecamp.org/certification/i1zeus/responsive-web-design",
    },
    { name: "IOSH Managing Safely", issuer: "IOSH UK" },
    { name: "English Language Certificate — C2 Proficient", issuer: "EF SET", url: "https://cert.efset.org/pYLRVY" },
  ] as { name: string; issuer: string; url?: string }[],
};

/** "2024-12" → "Dec 2024" / "ديسمبر 2024"; a bare year is returned as-is. */
export const formatCvDate = (value: string, locale: "en" | "ar") => {
  const [year, month] = value.split("-").map(Number);
  if (!month) return String(year);
  return new Intl.DateTimeFormat(locale === "ar" ? "ar-IQ-u-nu-latn" : "en-GB", {
    month: "short",
    year: "numeric",
    timeZone: "UTC",
  }).format(new Date(Date.UTC(year, month - 1, 1)));
};

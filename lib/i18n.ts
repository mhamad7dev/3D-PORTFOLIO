// Minimal i18n layer: a single dictionary keyed by dot-path, with each leaf
// carrying both the Arabic and English copy.
export type Lang = "ar" | "en";

export const LANGUAGES: Lang[] = ["ar", "en"];
export const DEFAULT_LANG: Lang = "ar";

type Leaf = Record<Lang, string>;
type Node = Leaf | { [key: string]: Node };

function isLeaf(node: Node): node is Leaf {
  return typeof (node as Leaf).ar === "string";
}

export const DICT = {
  picker: {
    season: { ar: "الموسم", en: "Season" },
    language: { ar: "اللغة", en: "Language" },
  },
  accessibility: {
    reduceMotion: {
      ar: "تقليل الحركة",
      en: "Reduce motion",
    },
  },
  seasons: {
    spring: { ar: "الربيع", en: "Spring" },
    summer: { ar: "الصيف", en: "Summer" },
    autumn: { ar: "الخريف", en: "Autumn" },
    winter: { ar: "الشتاء", en: "Winter" },
  },
  nav: {
    aria: { ar: "الأقسام", en: "Sections" },
    home: { ar: "الرئيسية", en: "Home" },
    stack: { ar: "التقنيات", en: "Tech stack" },
    about: { ar: "من أنا", en: "About me" },
    project: { ar: "مشروع", en: "Project" },
    contact: { ar: "تواصل معي", en: "Contact" },
  },
  header: {
    availability: {
      ar: "أتعلم تطوير الواجهة الخلفية",
      en: "Learning back-end development",
    },
  },
  hero: {
    greeting: { ar: "مرحباً، أنا", en: "Hi, I am" },
    roleLine: {
      ar: "مطور واجهات أمامية.",
      en: "Front-end developer.",
    },
    tagline: {
      ar: "أتعلم حالياً تطوير الواجهات الخلفية.",
      en: "Currently learning Back-end Development.",
    },
    cv: { ar: "تحميل السيرة الذاتية", en: "Download CV" },
    hire: { ar: "تواصل معي", en: "Contact me" },
    scroll: { ar: "مرر لاستكشاف الموقع", en: "Scroll to explore" },
    keysHint: {
      ar: "· مرر المؤشر فوق المفاتيح",
      en: "· hover over the keys",
    },
  },
  stack: {
    title: { ar: "التقنيات", en: "Tech Stack" },
    hint: {
      ar: "(مرر المؤشر فوق أحد المفاتيح)",
      en: "(hint: hover over a key)",
    },
    hintMobile: {
      ar: "الأدوات التي أستخدمها في تطوير الويب.",
      en: "The tools I build with.",
    },
  },
  about: {
    title: { ar: "من أنا", en: "About me" },
    subtitle: {
      ar: "مطور ويب أتعلم وأتطور باستمرار.",
      en: "A web developer who is always learning.",
    },
    role: {
      ar: "مطور واجهات أمامية · أتعلم الواجهات الخلفية",
      en: "Front-end developer · Learning Back-end",
    },
    bio: {
      ar: "مرحباً! أنا محمد عادل، مصمم ومطور ويب طموح أتعلم شيئاً جديداً كل يوم. أستخدم HTML5 لبناء هيكل المواقع، وCSS لتنسيقها، وJavaScript لإضافة التفاعلات والعناصر الديناميكية. أتعلم حالياً أيضاً كيف تعمل الخوادم، وأطمح لأن أصبح مبرمجاً متمكناً.",
      en: "Hello! I'm Mohamed Adel, an ambitious web designer and developer who learns something new every day. I use HTML5 for website structure, CSS for styling, and JavaScript to add interactive, dynamic elements. I'm also currently learning how servers work, and I aspire to become a highly skilled programmer.",
    },
  },
  projects: {
    kicker: { ar: "مشروع", en: "Project" },
    viewMore: { ar: "اعرف المزيد", en: "View more" },
    openSite: { ar: "زيارة الموقع", en: "Visit site" },
    viewCode: { ar: "مستودع الكود", en: "Source code" },
    viewServerCode: { ar: "كود الخادم", en: "Server source code" },
    close: { ar: "إغلاق", en: "Close" },
    stackLabel: { ar: "التقنيات المستخدمة", en: "Technologies" },
    overview: { ar: "نبذة", en: "Overview" },
    featuresTitle: { ar: "أبرز الميزات", en: "Key features" },
  },
  contact: {
    kicker: { ar: "تواصل", en: "Contact" },
    title: { ar: "لنتحدث؟", en: "Let's talk?" },
    body: {
      ar: "هل لديك فكرة أو ترغب بالتواصل؟ يمكنك مراسلتي عبر البريد الإلكتروني أو إنستغرام أو تيليجرام.",
      en: "Have an idea or want to get in touch? Reach me by email, Instagram, or Telegram.",
    },
    github: { ar: "حساب GitHub", en: "GitHub" },
    instagram: { ar: "إنستغرام", en: "Instagram" },
    telegram: { ar: "تيليجرام", en: "Telegram" },
    email: { ar: "البريد الإلكتروني", en: "Email" },
    copyEmail: { ar: "نسخ البريد", en: "Copy email" },
    emailToast: { ar: "تم نسخ البريد", en: "Email copied" },
    emailCopyFailed: {
      ar: "تعذر نسخ البريد. استخدم رابط البريد الإلكتروني.",
      en: "Couldn't copy the email. Use the email link instead.",
    },
    footer: {
      ar: "© 2026 محمد عادل. جميع الحقوق محفوظة.",
      en: "© 2026 Mohamed Adel. All rights reserved.",
    },
  },
  keyboard: {
    taglines: {
      javascript: {
        ar: "لإضافة التفاعلات والسلوك الديناميكي إلى المواقع.",
        en: "Interactivity and dynamic behaviour for the web.",
      },
      html5: {
        ar: "لبناء الهيكل المنظم والدلالي لصفحات الويب.",
        en: "The semantic structure of every page.",
      },
      css: {
        ar: "لتنسيق المواقع وتصميمها لتناسب مختلف الشاشات.",
        en: "Styling, layout, and adapting to each screen.",
      },
      tailwindcss: {
        ar: "أدوات مساعدة لبناء الواجهات بسرعة.",
        en: "Utility classes for building interfaces efficiently.",
      },
      nodedotjs: {
        ar: "تشغيل JavaScript على الخادم أيضاً.",
        en: "JavaScript can run on the server too.",
      },
      chartdotjs: {
        ar: "لإنشاء رسوم بيانية واضحة لعرض البيانات.",
        en: "Clear charts for visualising data.",
      },
      fontawesome: {
        ar: "أيقونات تضيف لمسة مميزة إلى الواجهة.",
        en: "Icons that add personality to an interface.",
      },
      googlefonts: {
        ar: "خطوط ويب لإكمال التصميم.",
        en: "Web fonts to complete the design.",
      },
      github: {
        ar: "مشاريعي ومستودعات الكود الخاصة بها.",
        en: "My projects and their source code.",
      },
      git: {
        ar: "إدارة إصدارات الكود وتتبع التغييرات.",
        en: "Version control for code.",
      },
      openmeteo: {
        ar: "واجهة مجانية لبيانات الطقس وجودة الهواء.",
        en: "A free weather API with air-quality data.",
      },
      responsive: {
        ar: "واجهات تتكيف مع مختلف الأجهزة.",
        en: "Interfaces that adapt to every device.",
      },
      webdesign: {
        ar: "تصميم وتطوير تجارب الويب.",
        en: "Designing and building web experiences.",
      },
      apiintegration: {
        ar: "ربط المواقع ببيانات الخدمات الخارجية.",
        en: "Connecting websites to data from external services.",
      },
      backendlearning: {
        ar: "أتعلم كيف تعمل الخوادم.",
        en: "Learning how servers work.",
      },
    },
  },
} as const satisfies Record<string, Node>;

// Resolve a dotted path in the dictionary for a given language.
export function translate(path: string, lang: Lang): string {
  const parts = path.split(".");
  let ref: Node = DICT as unknown as Node;
  for (const p of parts) {
    if (isLeaf(ref)) return path;
    ref = (ref as { [key: string]: Node })[p];
    if (ref === undefined) return path;
  }
  if (isLeaf(ref)) return ref[lang] ?? ref.ar ?? path;
  return path;
}

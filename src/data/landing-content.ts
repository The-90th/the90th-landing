export type Locale = "ar" | "en";

export type AudienceRoleId =
  | "players"
  | "owners"
  | "organizers"
  | "academies"
  | "merchants";

export interface PillarItem {
  id: string;
  tag: string;
  title: string;
  description: string;
  highlights: string[];
  icon: "calendar" | "trophy" | "graduation" | "swords" | "shopping-bag";
}

export interface AudienceTab {
  id: AudienceRoleId;
  label: string;
  headline: string;
  summary: string;
  bullets: string[];
  badge: string;
  image: string;
  imageAlt: string;
}

export interface SocialLinkItem {
  id: "x" | "instagram" | "youtube" | "facebook";
  label: string;
  handle: string;
  href: string;
}

export const CONTACT_EMAIL = "the90th.app@gmail.com";

export const SOCIAL_LINKS: SocialLinkItem[] = [
  {
    id: "x",
    label: "X (Twitter)",
    handle: "@the90th_app",
    href: "https://x.com/the90th_app",
  },
  {
    id: "instagram",
    label: "Instagram",
    handle: "@the90th_app",
    href: "https://www.instagram.com/the90th_app/",
  },
  {
    id: "youtube",
    label: "YouTube",
    handle: "@the90th_app",
    href: "https://www.youtube.com/@the90th_app",
  },
  {
    id: "facebook",
    label: "Facebook",
    handle: "the90thapp",
    href: "https://www.facebook.com/the90thapp/",
  },
];

export interface LandingCopy {
  nav: {
    about: string;
    pillars: string;
    roles: string;
    trust: string;
    switchLangLabel: string;
    cta: string;
    ctaShort: string;
  };
  hero: {
    eyebrow: string;
    titleStart: string;
    titleHighlight: string;
    supportingTitle: string;
    subtitle: string;
    primaryCta: string;
    secondaryCta: string;
    stats: { value: string; label: string }[];
    previewStatus: string;
    previewActivity: string;
    previewSlotLabel: string;
    previewSlotTime: string;
    previewPrice: string;
    previewDisclaimer: string;
    ecosystemLine: string;
    brandTagline: string;
    emblemAlt: string;
  };
  about: {
    eyebrow: string;
    title: string;
    body: string;
    cards: { title: string; before: string; with90th: string }[];
  };
  pillars: {
    eyebrow: string;
    title: string;
    subtitle: string;
    items: PillarItem[];
  };
  audience: {
    eyebrow: string;
    title: string;
    subtitle: string;
    tabs: AudienceTab[];
  };
  trust: {
    eyebrow: string;
    title: string;
    subtitle: string;
    items: {
      title: string;
      description: string;
      icon: "calendar-check" | "shield-check" | "lock-keyhole" | "user-round-shield";
    }[];
  };
  footer: {
    tagline: string;
    ecosystemNote: string;
    rights: string;
    linksTitle: string;
    pillarsTitle: string;
    followTitle: string;
  };
}

export const LANDING_COPY: Record<Locale, LandingCopy> = {
  ar: {
    nav: {
      about: "من نحن",
      pillars: "المنصة",
      roles: "لمن صُممت",
      trust: "الثقة والأمان",
      switchLangLabel: "EN",
      cta: "سجل اهتمامك",
      ctaShort: "سجل",
    },
    hero: {
      eyebrow: "منظومة كرة القدم المتكاملة في مصر",
      titleStart: "من أول حجز ملعب، ",
      titleHighlight: "لحد لحظة التتويج.",
      supportingTitle: "كل ما تحتاجه كرة القدم المحلية، في مكان واحد.",
      subtitle:
        "THE 90TH بتجمع اللاعبين، وأصحاب الملاعب، ومنظمي البطولات، والأكاديميات، والمدربين، وأولياء الأمور، والتجار الرياضيين في منظومة واحدة تسهّل الحجز، وتنظّم المنافسات، وتربط مجتمع كرة القدم ببعضه.",
      primaryCta: "انضم لقائمة الإطلاق المبكر",
      secondaryCta: "اكتشف المنصة",
      stats: [
        { value: "5", label: "محاور مترابطة في الإطلاق الأول" },
        { value: "0", label: "تضارب في مواعيد الملاعب" },
        { value: "1", label: "حساب واحد لأدوارك المختلفة" },
      ],
      previewStatus: "مثال توضيحي",
      previewActivity: "ملعب خماسي / سباعي",
      previewSlotLabel: "الموعد المقترح",
      previewSlotTime: "21:00 – 22:00",
      previewPrice: "450 جنيهًا",
      previewDisclaimer: "مثال توضيحي، وليس عرض حجز فعليًا.",
      ecosystemLine: "حجز ملاعب • بطولات • أكاديميات • وديات • متجر رياضي",
      brandTagline: "Football. Beyond the Game.",
      emblemAlt: "شعار THE 90TH لكرة القدم",
    },
    about: {
      eyebrow: "من نحن ولماذا The 90th؟",
      title: "بنحوّل الفوضى اليومية في تنظيم الكرة إلى تجربة احترافية وواضحة",
      body: "الكرة في الشارع والأكاديميات والدورات الرمضانية والمحلية محتاجة نظام يريح الجميع. بدل رسائل واتساب المتفرقة، وتضارب الحجوزات، وجداول الورق في البطولات، The 90th بتوفر بنية واحدة موثوقة تحفظ وقت اللاعب ومجهود صاحب الملعب وحقوق المنظم وولي الأمر والتاجر الرياضي.",
      cards: [
        {
          title: "الحجوزات وتوافر الملاعب",
          before: "مكالمات متكررة، أسئلة عن السعر والمواعيد الفاضية، واحتمال حجز نفس الساعة مرتين.",
          with90th: "عرض لحظي للمواعيد والأسعار والعروض الممولة من المالك، حجز مؤقت محمي من التضارب، وتنبيهات قبل المواعيد.",
        },
        {
          title: "تنظيم البطولات",
          before: "جداول يدوية، صعوبة تنسيق الملاعب مع المنظمين، وتأخر في تحديث الترتيب والنتائج.",
          with90th: "إعداد البطولة، تسجيل الفرق، القرعة والترتيب التلقائي، وصفحة عامة للمشاركة بدون حساب.",
        },
        {
          title: "الأكاديميات والمباريات الودية",
          before: "متابعة اشتراكات وحضور الأطفال برسائل عشوائية وصعوبة إيجاد مباريات ودية مناسبة.",
          with90th: "مجموعات تدريب بقيادة ولي الأمر، وتنسيق وديات للفرق والأكاديميات (أو فريق ضد أكاديمية) حسب السن والمستوى.",
        },
        {
          title: "المتجر الرياضي والمستلزمات",
          before: "بحث متفرق عن أطقم، كور، أو معدات تدريب بدون متابعة واضحة للطلب أو توثيق للبائعين.",
          with90th: "متاجر رياضية معتمدة متعددة البائعين، أسعار ومقاسات ومخزون واضح، ومتابعة لحالة الطلب والتوصيل.",
        },
      ],
    },
    pillars: {
      eyebrow: "ماذا نقدم",
      title: "خمس قدرات مترابطة في منظومة كرة قدم واحدة",
      subtitle:
        "كل خدمة مبنية لتتكامل مع الباقي — حجوزات الملاعب والعروض، البطولات، الأكاديميات، الوديات، والمتجر الرياضي تحت حساب واحد وصلاحيات معزولة.",
      items: [
        {
          id: "booking",
          tag: "F01 · F02 · F05",
          title: "استكشاف وحجز الملاعب",
          description:
            "تصفح الملاعب حسب المنطقة والسعر والنوع، واستفد من عروض أصحاب الملاعب بشفافية كاملة في السعر والدفع والحجز المتكرر.",
          highlights: [
            "تأكيد فوري أو بموافقة المالك مع تذكيرات قبل انتهاء المهلة",
            "حماية حصرية للموعد لمنع الحجز المزدوج وعروض ممولة من المالك",
            "دفع أونلاين كامل، عربون، أو الدفع في الملعب",
          ],
          icon: "calendar",
        },
        {
          id: "tournaments",
          tag: "F04",
          title: "تنظيم وإدارة البطولات",
          description:
            "أنشئ بطولتك حتى لو لا تملك ملعباً — أدر تسجيل الفرق، القرعة، المجموعات والأدوار الإقصائية، والنتائج الرسمية.",
          highlights: [
            "ربط مواعيد المباريات بتوافر الملاعب الفعلي",
            "صفحة عامة للبطولة لمتابعة الترتيب والنتائج",
            "فرق بهوية وسجل دائم لا يضيع بتغيير الكابتن",
          ],
          icon: "trophy",
        },
        {
          id: "academies",
          tag: "F06",
          title: "إدارة الأكاديميات والناشئين",
          description:
            "مساحة متكاملة للمدرب المستقل أو الأكاديمية متعددة المدربين، مع إدارة آمنة لملفات الأطفال بيد ولي الأمر.",
          highlights: [
            "مجموعات تدريب حسب السن والمستوى والمدرب",
            "طلبات التحاق ومتابعة حضور ومواعيد لولي الأمر",
            "خصوصية صارمة وضوابط أمان لبيانات الأطفال",
          ],
          icon: "graduation",
        },
        {
          id: "friendlies",
          tag: "F07",
          title: "تنسيق المباريات الودية",
          description:
            "نسّق مباريات ودية بين الفرق العادية، بين الأكاديميات، أو بين فريق وأكاديمية في منطقتك وعلى ملعب محجوز بدون تعقيد.",
          highlights: [
            "يدعم فريق ضد فريق، أكاديمية ضد أكاديمية، وفريق ضد أكاديمية",
            "إرسال طلب، قبول، رفض، أو اقتراح بديل",
            "تأكيد الملعب عبر نظام الحجز المشترك",
          ],
          icon: "swords",
        },
        {
          id: "marketplace",
          tag: "Multi-Vendor",
          title: "المتجر الرياضي متعدد البائعين",
          description:
            "اكتشف واطلب الكرات، الأطقم، الشنط، الواقيات، ومعدات التدريب والفرق من متاجر وتجار رياضيين معتمدين بعد المراجعة.",
          highlights: [
            "مراجعة واعتماد التاجر قبل عرض المتجر والمنتجات للجمهور",
            "إدارة البائع للأسعار والمقاسات والمخزون والشحن والتوصيل",
            "تتبع واضح لحالة الطلب وفصل مالي كامل عن حجوزات الملاعب",
          ],
          icon: "shopping-bag",
        },
      ],
    },
    audience: {
      eyebrow: "مصممة لكل أطراف اللعبة",
      title: "حساب واحد يخدم دورك أيًا كان في الملعب",
      subtitle:
        "في The 90th، لا تحتاج حسابات منفصلة — نفس الحساب يتيح لك الحجز كلاعب، إدارة ملعبك، تنظيم بطولة، أو متابعة ابنك في الأكاديمية بصلاحيات معزولة وآمنة.",
      tabs: [
        {
          id: "players",
          label: "اللاعبون والفرق",
          badge: "للاعبين والكباتن",
          image: "/brand/the-90th-players-teams.jpg",
          imageAlt: "فريق كرة قدم من اللاعبين بقمصان The 90th داخل الملعب",
          headline: "احجز ملعبك في ثوانٍ وشارك مع فريقك في البطولات",
          summary:
            "قارن الأسعار والمرافق، اعرف سياسة الإلغاء والعربون قبل الدفع، واحفظ تاريخ فريقك ومشاركاته.",
          bullets: [
            "استكشاف الملاعب وعروض الملاك بالمنطقة، الميعاد، السعر، ونوع الملعب",
            "حجوزات فردية أو أسبوعية متكررة وتنسيق مباريات ودية لفرقتك",
            "مستويات ولاء مستقبليّة (حريف • مايسترو • أسطورة) على الحجوزات المدفوعة والمكتملة عند تفعيل البرنامج",
            "تقييمات حقيقية مبنية على تأكيد الحضور الفعلي، وشراء مستلزمات الكرة من تجار معتمدين",
          ],
        },
        {
          id: "owners",
          label: "أصحاب الملاعب",
          badge: "للملاعب والطاقم",
          image: "/brand/the-90th-pitch-owners.jpg",
          imageAlt: "صاحب ملعب يتابع جدول الحجوزات من جهاز لوحي أمام ملعب مضاء",
          headline: "تحكم كامل في جدول ملعبك وعروضك بدون تضارب",
          summary:
            "حدّد أسعارك وساعات عملك وعروضك الممولة، استقبل حجوزات اللاعبين والبطولات والأكاديميات، وفوّض طاقمك بصلاحيات محددة.",
          bullets: [
            "اختيار التأكيد الفوري أو مراجعة الطلبات مع تذكيرات قبل المهلة",
            "إنشاء عروض وخصومات ممولة من المالك لمواعيد أو ملاعب محددة",
            "تحديد سياسة الدفع (في الملعب / عربون / دفع كامل أونلاين) وتفويض الطاقم بأمان",
            "حماية من الـ Double Booking وتتبع الحضور والتقارير",
          ],
        },
        {
          id: "organizers",
          label: "منظمو البطولات",
          badge: "للمنظمين",
          image: "/brand/the-90th-tournament-organizers.jpg",
          imageAlt: "كأس البطولة الذهبي مع جدول الأدوار الإقصائية في الخلفية",
          headline: "بطولة احترافية من التسجيل وحتى منصة التتويج",
          summary:
            "لا يُشترط امتلاك ملعب لتنظيم بطولة. انسّق المواعيد مع أصحاب الملاعب، واقفل القوانين مع صافرة البداية.",
          bullets: [
            "إعداد السعة، شروط التسجيل، نظام الدوري أو المجموعات والإقصاء",
            "جدولة المباريات وحجز الملاعب عبر منظومة التوفر المشتركة",
            "تسجيل النتائج الرسمية وحساب الترتيب والتأهل تلقائياً",
            "إضافة طاقم مساعد بصلاحيات مخصصة للبطولة فقط",
          ],
        },
        {
          id: "academies",
          label: "الأكاديميات وأولياء الأمور",
          badge: "للأكاديميات والعائلات",
          image: "/brand/the-90th-academies-parents.jpg",
          imageAlt: "مدرب أكاديمية The 90th يتحدث مع ناشئين مبتسمين في الملعب",
          headline: "إدارة منظمة للتدريبات والالتحاق مع أمان كامل للأطفال",
          summary:
            "ندعم المدرب المستقل والأكاديمية الكبيرة في إدارة المجموعات والوديات، مع تحكم كامل لولي الأمر في ملف الطفل.",
          bullets: [
            "ملف احترافي للأكاديمية يعرض الفئات العمرية والمدربين والرسوم",
            "تقديم طلب التحاق للطفل ومتابعة الجدول والحضور من حساب ولي الأمر",
            "حجز مواعيد التدريب المتكررة عبر نفس جدول الملاعب",
            "تنظيم مباريات ودية مع أكاديميات أو فرق مناسبة حسب الضوابط المعتمدة",
          ],
        },
        {
          id: "merchants",
          label: "المتاجر الرياضية",
          badge: "للتجار والبائعين",
          image: "/brand/the-90th-sports-stores.jpg",
          imageAlt: "متجر مستلزمات رياضية يعرض أطقم وكرات وأحذية كرة قدم تحمل شعار The 90th",
          headline: "اعرض منتجاتك الرياضية لجمهور كرة القدم في مكان واحد",
          summary:
            "قدّم طلب انضمام كمتجر معتمد، وأدر منتجاتك ومقاساتك ومخزونك وشحن طلباتك بصلاحيات خاصة بمتجرك فقط.",
          bullets: [
            "مراجعة واعتماد طلب التاجر قبل إتاحة المتجر والمنتجات للجمهور",
            "إدارة كاملة للمنتجات، المقاسات/الألوان، الأسعار، والمخزون",
            "استقبال الطلبات وإدارة التجهيز والشحن وتحديثات التوصيل",
            "صلاحيات معزولة لمتجرك فقط دون التداخل مع إدارة الملاعب أو البطولات",
          ],
        },
      ],
    },
    trust: {
      eyebrow: "مبادئ البناء والأمان",
      title: "هندسة واضحة. ثقة مبنية من الأساس.",
      subtitle:
        "نبني THE 90TH بأسس تقنية وتشغيلية تحمي الحقوق المالية، وتنظّم التوفر، وتحافظ على خصوصية المستخدمين.",
      items: [
        {
          title: "جدولة موحّدة",
          description:
            "التحقق من تعارض المواعيد على الخادم عبر الحجوزات والبطولات والأكاديميات والوديات.",
          icon: "calendar-check",
        },
        {
          title: "حماية مالية",
          description:
            "فصل حالات الدفع عن الحجز، والتحقق من الأسعار والحسابات المالية على الخادم.",
          icon: "shield-check",
        },
        {
          title: "صلاحيات دقيقة",
          description:
            "كل مستخدم يصل فقط إلى الموارد والعمليات المسموح بها لدوره وصلاحياته.",
          icon: "lock-keyhole",
        },
        {
          title: "خصوصية الأطفال",
          description:
            "إدارة ملفات الأطفال من خلال ولي الأمر، مع تقليل البيانات الظاهرة وحماية قنوات التواصل.",
          icon: "user-round-shield",
        },
      ],
    },
    footer: {
      tagline: "منظومة كرة القدم المتكاملة — حجز الملاعب، البطولات، الأكاديميات، الوديات، والمتجر الرياضي.",
      ecosystemNote: "صُنع لخدمة مجتمع كرة القدم المحلي.",
      rights: "جميع الحقوق محفوظة.",
      linksTitle: "روابط سريعة",
      pillarsTitle: "المحاور",
      followTitle: "تابعنا على المنصات الرسمية",
    },
  },
  en: {
    nav: {
      about: "Who We Are",
      pillars: "Platform",
      roles: "Built For",
      trust: "Trust & Safety",
      switchLangLabel: "عربي",
      cta: "Join Waitlist",
      ctaShort: "Join",
    },
    hero: {
      eyebrow: "Egypt's Integrated Football Ecosystem",
      titleStart: "From Your First Pitch Booking ",
      titleHighlight: "to the Championship Moment.",
      supportingTitle: "Everything Local Football Needs, in One Place.",
      subtitle:
        "THE 90TH brings players, teams, pitch owners, tournament organizers, academies, coaches, parents, and sports retailers together in one connected ecosystem that simplifies bookings, organizes competitions, and connects the football community.",
      primaryCta: "Join the Early Access List",
      secondaryCta: "Explore the Platform",
      stats: [
        { value: "5", label: "Connected Pillars at Launch" },
        { value: "0", label: "Booking Schedule Conflicts" },
        { value: "1", label: "Account for All Your Roles" },
      ],
      previewStatus: "Illustrative Example",
      previewActivity: "5-a-side / 7-a-side Pitch",
      previewSlotLabel: "Suggested Time",
      previewSlotTime: "21:00–22:00",
      previewPrice: "EGP 450",
      previewDisclaimer: "Illustrative example only — not an actual available booking.",
      ecosystemLine: "Bookings • Tournaments • Academies • Friendlies • Marketplace",
      brandTagline: "Football. Beyond the Game.",
      emblemAlt: "The 90th football emblem",
    },
    about: {
      eyebrow: "Who We Are & Why The 90th",
      title: "Replacing fragmented chats and manual schedules with one dependable system",
      body: "Local football deserves better than scattered WhatsApp threads, double-booked slots, and spreadsheet tournaments. The 90th brings pitch discovery and offers, tournament operations, academy administration, team & academy friendlies, and a verified sports marketplace onto a single foundation.",
      cards: [
        {
          title: "Pitch Discovery & Booking",
          before: "Endless phone calls to check empty hours, unclear pricing, and overlapping reservations.",
          with90th: "Live availability, owner-funded offers, exclusive slot holds, pre-deadline reminders, and clear policies.",
        },
        {
          title: "Tournament Operations",
          before: "Manual draws, delayed score sheets, and messy venue coordination with pitch owners.",
          with90th: "Configured formats, automatic standings, shared venue booking, and a shareable public page.",
        },
        {
          title: "Academies & Friendlies",
          before: "Informal attendance tracking, scattered parent messages, and hard-to-find friendly opponents.",
          with90th: "Guardian-controlled enrollment and team-vs-team, academy-vs-academy, or team-vs-academy friendlies.",
        },
        {
          title: "Sports Marketplace",
          before: "Fragmented gear shopping with unverified sellers and zero visibility into stock or fulfillment.",
          with90th: "Approved multi-vendor stores with transparent pricing, variants, stock, and order tracking.",
        },
      ],
    },
    pillars: {
      eyebrow: "What We Do",
      title: "Five connected capabilities in one football ecosystem",
      subtitle:
        "Every feature works together — pitch bookings & offers, tournaments, academies, team/academy friendlies, and a multi-vendor sports marketplace under one scoped account.",
      items: [
        {
          id: "booking",
          tag: "F01 · F02 · F05",
          title: "Pitch Discovery & Booking",
          description:
            "Compare pitches by area, price, and pitch type, view owner-funded offers, and book single or recurring slots with full transparency.",
          highlights: [
            "Instant confirmation or owner approval with deadline reminders",
            "Exclusive temporary holds preventing double bookings",
            "Pay online in full, online deposit, or pay at the pitch",
          ],
          icon: "calendar",
        },
        {
          id: "tournaments",
          tag: "F04",
          title: "Tournament Management",
          description:
            "Organize competitions even without owning a pitch — manage registrations, draws, fixtures, official scores, and public standings.",
          highlights: [
            "Match scheduling integrated with shared pitch availability",
            "Public shareable tournament page without login required",
            "Persistent team identities that survive captain changes",
          ],
          icon: "trophy",
        },
        {
          id: "academies",
          tag: "F06",
          title: "Academy Management",
          description:
            "Purpose-built for both independent coaches and multi-coach academies, with guardian-controlled child profiles and safeguarding.",
          highlights: [
            "Training groups by age band, skill level, and assigned coach",
            "Guardian enrollment requests, attendance, and schedule tracking",
            "Strict child data minimization and adult-controlled workflows",
          ],
          icon: "graduation",
        },
        {
          id: "friendlies",
          tag: "F07",
          title: "Team & Academy Friendlies",
          description:
            "Arrange friendly matches between regular teams, between academies, or team-vs-academy on a confirmed pitch without creating a tournament.",
          highlights: [
            "Supports team-vs-team, academy-vs-academy & team-vs-academy",
            "Send requests, accept, reject, or propose alternatives",
            "Reserve venue slots through the shared booking engine",
          ],
          icon: "swords",
        },
        {
          id: "marketplace",
          tag: "Multi-Vendor",
          title: "Sports Marketplace",
          description:
            "Discover and order footballs, kits, shin guards, bags, and training gear from verified merchants who manage their own stock and delivery.",
          highlights: [
            "Merchant review and approval required before public selling",
            "Merchant-managed listings, variants, pricing, stock & shipping",
            "Order tracking separate from pitch booking and financial ledgers",
          ],
          icon: "shopping-bag",
        },
      ],
    },
    audience: {
      eyebrow: "Built For Every Role",
      title: "One personal account, scoped permissions for every hat you wear",
      subtitle:
        "Never juggle separate accounts. Play on Tuesday, manage your pitch on Wednesday, and follow your child's academy training on Friday — each strictly scoped.",
      tabs: [
        {
          id: "players",
          label: "Players & Teams",
          badge: "For Players & Captains",
          image: "/brand/the-90th-players-teams.jpg",
          imageAlt: "Football squad huddled in black and lime The 90th jerseys under stadium lights",
          headline: "Book faster, avoid surprises, and build a lasting team record",
          summary:
            "See exact pricing and cancellation terms upfront, book recurring games, and enter tournaments with a durable team profile.",
          bullets: [
            "Filter pitches and owner-funded offers by area, date, time & type",
            "Single/recurring bookings and team or academy friendly matches",
            "Upcoming 90TH loyalty tiers (Hareef • Maestro • Legend) on paid completed bookings once activated",
            "Verified attendance-based reviews and football gear from approved merchants",
          ],
        },
        {
          id: "owners",
          label: "Pitch Owners",
          badge: "For Venues & Staff",
          image: "/brand/the-90th-pitch-owners.jpg",
          imageAlt: "Pitch owner managing live bookings on a tablet overlooking an illuminated pitch",
          headline: "Maximize utilization with offers and conflict-free control",
          summary:
            "Configure pricing, owner-funded promotions, durations, confirmation modes, and payment rules, and delegate daily operations safely to staff.",
          bullets: [
            "Instant confirmation or owner approval with deadline reminders",
            "Create owner-funded discounts for eligible pitches, dates, or slots",
            "Support pay-at-pitch, online deposits, or full online payment",
            "Assign staff permissions without exposing payouts or ownership",
          ],
        },
        {
          id: "organizers",
          label: "Tournament Organizers",
          badge: "For Organizers",
          image: "/brand/the-90th-tournament-organizers.jpg",
          imageAlt: "Golden championship trophy with tournament knockout brackets in the background",
          headline: "Run credible tournaments from registration to final whistle",
          summary:
            "Organize competitions independently of pitch ownership, lock rules at kickoff, and publish live standings effortlessly.",
          bullets: [
            "Configure capacity, entry rules, group stages, and knockouts",
            "Book match slots via the shared conflict-free pitch engine",
            "Record official results with automatic standings & audit logs",
            "Invite tournament staff with tournament-scoped permissions",
          ],
        },
        {
          id: "academies",
          label: "Academies & Parents",
          badge: "For Academies & Families",
          image: "/brand/the-90th-academies-parents.jpg",
          imageAlt: "The 90th academy coach smiling and speaking with youth players on the pitch",
          headline: "Structured coaching operations with guardian-first child safety",
          summary:
            "Supports both independent coaches and multi-coach academies, while parents stay in control of their child's profile and schedule.",
          bullets: [
            "Showcase age groups, coaches, facilities, schedules, and fees",
            "Guardian-submitted enrollment requests and attendance tracking",
            "Book recurring training slots on shared pitch calendars",
            "Arrange age-matched friendly matches with academies or eligible teams",
          ],
        },
        {
          id: "merchants",
          label: "Sports Merchants",
          badge: "For Stores & Vendors",
          image: "/brand/the-90th-sports-stores.jpg",
          imageAlt: "Sports store displaying The 90th kits, footballs, and boots on illuminated racks",
          headline: "Reach active players, teams, and academies in one marketplace",
          summary:
            "Apply for store verification, manage your listings, variants, pricing, and stock, and fulfill orders with clear store-scoped permissions.",
          bullets: [
            "Merchant review and approval before public store listing",
            "Full control over product details, variants, pricing, and stock",
            "Receive orders and manage preparation, shipping, and status updates",
            "Store-scoped permissions kept separate from pitch or tournament roles",
          ],
        },
      ],
    },
    trust: {
      eyebrow: "Engineering & Security Principles",
      title: "Clear Engineering. Trust Built from the Ground Up.",
      subtitle:
        "THE 90TH is built on clear technical and operational principles designed to protect financial integrity, coordinate availability, and safeguard user privacy.",
      items: [
        {
          title: "Unified Scheduling",
          description:
            "Server-side availability validation across bookings, tournaments, academies, and friendly matches.",
          icon: "calendar-check",
        },
        {
          title: "Financial Integrity",
          description:
            "Keep booking and payment states separate, with server-side price validation and financial calculations.",
          icon: "shield-check",
        },
        {
          title: "Precise Access Control",
          description:
            "Users can access only the resources and operations permitted by their roles and assigned permissions.",
          icon: "lock-keyhole",
        },
        {
          title: "Child Privacy",
          description:
            "Parent-managed child profiles, minimized public data exposure, and appropriately protected communication channels.",
          icon: "user-round-shield",
        },
      ],
    },
    footer: {
      tagline: "The connected football platform — pitch booking, tournaments, academies, friendly matches, and sports marketplace.",
      ecosystemNote: "Built for local football communities.",
      rights: "All rights reserved.",
      linksTitle: "Quick Links",
      pillarsTitle: "Capabilities",
      followTitle: "Follow Us",
    },
  },
};

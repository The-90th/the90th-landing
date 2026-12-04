export type Locale = "ar" | "en";

export type AudienceRoleId = "players" | "owners" | "organizers" | "academies";

export type WaitlistRole =
  | "player"
  | "pitch_owner"
  | "tournament_organizer"
  | "academy_coach"
  | "parent";

export interface PillarItem {
  id: string;
  tag: string;
  title: string;
  description: string;
  highlights: string[];
  icon: "calendar" | "trophy" | "graduation" | "swords";
}

export interface AudienceTab {
  id: AudienceRoleId;
  label: string;
  headline: string;
  summary: string;
  bullets: string[];
  badge: string;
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
    cta: string;
    switchLangLabel: string;
  };
  hero: {
    eyebrow: string;
    titleStart: string;
    titleHighlight: string;
    subtitle: string;
    primaryCta: string;
    secondaryCta: string;
    stats: { value: string; label: string }[];
    previewStatus: string;
    previewSlotLabel: string;
    previewSlotTime: string;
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
    items: { title: string; description: string }[];
  };
  waitlist: {
    eyebrow: string;
    title: string;
    subtitle: string;
    rolesLabel: string;
    roles: { id: WaitlistRole; label: string }[];
    nameLabel: string;
    namePlaceholder: string;
    contactLabel: string;
    contactPlaceholder: string;
    cityLabel: string;
    cityPlaceholder: string;
    notesLabel: string;
    notesPlaceholder: string;
    submit: string;
    submitting: string;
    successTitle: string;
    successBody: string;
    submitAnother: string;
    validationError: string;
    privacyNote: string;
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
      cta: "سجّل اهتمامك",
      switchLangLabel: "EN",
    },
    hero: {
      eyebrow: "منظومة كرة القدم المتكاملة في مصر",
      titleStart: "من أول حجز ساعة لحد ",
      titleHighlight: "تتويج البطولة.. كل كورة القدم المحلية في مكان واحد.",
      subtitle:
        "The 90th بتجمع اللاعبين، أصحاب الملاعب، منظمي البطولات، الأكاديميات، المدربين، وأولياء الأمور في تجربة منظمة من أول حجز الساعة لحد التتويج بالبطولة.",
      primaryCta: "انضم لقائمة الإطلاق المبكر",
      secondaryCta: "اكتشف ماذا نقدم",
      stats: [
        { value: "4", label: "محاور مترابطة في الإطلاق الأول" },
        { value: "0", label: "تضارب في مواعيد الملاعب" },
        { value: "1", label: "حساب واحد لكل أدوارك" },
      ],
      previewStatus: "متاح للحجز الفوري",
      previewSlotLabel: "حجز ملعب • خماسي / سباعي",
      previewSlotTime: "21:00 – 22:00 • EGP 450",
    },
    about: {
      eyebrow: "من نحن ولماذا The 90th؟",
      title: "بنحوّل الفوضى اليومية في تنظيم الكرة إلى تجربة احترافية وواضحة",
      body: "الكرة في الشارع والأكاديميات والدورات الرمضانية والمحلية محتاجة نظام يريح الجميع. بدل رسائل واتساب المتفرقة، وتضارب الحجوزات، وجداول الورق في البطولات، The 90th بتوفر بنية واحدة موثوقة تحفظ وقت اللاعب ومجهود صاحب الملعب وحقوق المنظم وولي الأمر.",
      cards: [
        {
          title: "الحجوزات وتوافر الملاعب",
          before: "مكالمات متكررة، أسئلة عن السعر والمواعيد الفاضية، واحتمال حجز نفس الساعة مرتين.",
          with90th: "عرض لحظي للمواعيد والأسعار، حجز مؤقت محمي من التضارب، وسياسات دفع وإلغاء واضحة.",
        },
        {
          title: "تنظيم البطولات",
          before: "جداول يدوية، صعوبة تنسيق الملاعب مع المنظمين، وتأخر في تحديث الترتيب والنتائج.",
          with90th: "إعداد البطولة، تسجيل الفرق، القرعة والترتيب التلقائي، وصفحة عامة للمشاركة بدون حساب.",
        },
        {
          title: "الأكاديميات والمباريات الودية",
          before: "متابعة اشتراكات وحضور الأطفال برسائل عشوائية وصعوبة إيجاد مباريات ودية مناسبة.",
          with90th: "مجموعات تدريب بقيادة ولي الأمر، متابعة الحضور، وتنسيق وديات حسب السن والمستوى.",
        },
      ],
    },
    pillars: {
      eyebrow: "ماذا نقدم",
      title: "أربع قدرات مترابطة على جدول ملاعب واحد",
      subtitle:
        "كل خدمة مبنية لتتكامل مع الباقي — مواعيد البطولات وتدريبات الأكاديميات والوديات كلها تحترم نفس قواعد التوفر والحجز.",
      items: [
        {
          id: "booking",
          tag: "F01 & F02",
          title: "استكشاف وحجز الملاعب",
          description:
            "تصفح الملاعب حسب المنطقة والسعر والنوع، واحجز جلسة واحدة أو جدولاً أسبوعياً متكرراً بشفافية كاملة في السعر والدفع.",
          highlights: [
            "تأكيد فوري أو بموافقة المالك حسب إعداد الملعب",
            "حماية حصرية للموعد لمنع الحجز المزدوج",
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
            "ابحث عن أكاديمية أو فريق منافس في نفس منطقتك وفئتك العمرية واتفق على الموعد والملعب مباشرة بدون إنشاء بطولة.",
          highlights: [
            "فلترة حسب المنطقة، الفئة العمرية، والمستوى",
            "إرسال طلب، قبول، رفض، أو اقتراح بديل",
            "تأكيد الملعب عبر نظام الحجز المشترك",
          ],
          icon: "swords",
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
          headline: "احجز ملعبك في ثوانٍ وشارك مع فريقك في البطولات",
          summary:
            "قارن الأسعار والمرافق، اعرف سياسة الإلغاء والعربون قبل الدفع، واحفظ تاريخ فريقك ومشاركاته.",
          bullets: [
            "استكشاف الملاعب بالمنطقة، الميعاد، السعر، ونوع الملعب",
            "حجوزات فردية أو أسبوعية متكررة لفرقتك الثابتة",
            "تقييمات حقيقية مبنية على تأكيد الحضور الفعلي",
            "متابعة جدول بطولاتك والنتائج والترتيب لحظياً",
          ],
        },
        {
          id: "owners",
          label: "أصحاب الملاعب",
          badge: "للملاعب والطاقم",
          headline: "تحكم كامل في جدول ملعبك وزيادة الإشغال بدون تضارب",
          summary:
            "حدّد أسعارك وساعات عملك، استقبل حجوزات اللاعبين والبطولات والأكاديميات، وفوّض طاقمك بصلاحيات محددة.",
          bullets: [
            "اختيار التأكيد الفوري أو مراجعة الطلبات بموعد نهائي واضح",
            "تحديد سياسة الدفع (في الملعب / عربون / دفع كامل أونلاين)",
            "تعيين موظفين لإدارة الحجوزات بدون كشف الإعدادات المالية الحساسة",
            "حماية من الـ Double Booking وتتبع الحضور والتقارير",
          ],
        },
        {
          id: "organizers",
          label: "منظمو البطولات",
          badge: "للمنظمين",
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
          headline: "إدارة منظمة للتدريبات والالتحاق مع أمان كامل للأطفال",
          summary:
            "ندعم المدرب المستقل والأكاديمية الكبيرة في إدارة المجموعات والوديات، مع تحكم كامل لولي الأمر في ملف الطفل.",
          bullets: [
            "ملف احترافي للأكاديمية يعرض الفئات العمرية والمدربين والرسوم",
            "تقديم طلب التحاق للطفل ومتابعة الجدول والحضور من حساب ولي الأمر",
            "حجز مواعيد التدريب المتكررة عبر نفس جدول الملاعب",
            "تنظيم مباريات ودية مع أكاديميات مناسبة في السن والمستوى",
          ],
        },
      ],
    },
    trust: {
      eyebrow: "مبادئ البناء والأمان",
      title: "منصة مصممة على هندسة واضحة قبل أول سطر كود",
      subtitle:
        "نحن نبني The 90th على أسس تقنية وتشغيلية صارمة تحمي الحقوق المالية، التوفر، وخصوصية المستخدمين.",
      items: [
        {
          title: "جدولة واحدة تمنع التضارب",
          description:
            "البطولات والأكاديميات والوديات والحجوزات العادية تمر جميعها عبر نظام تحقق خادمي صارم يمنع تعارض المواعيد.",
        },
        {
          title: "حماية مالية وشفافية",
          description:
            "فصل تام بين حالة الحجز وحالة الدفع، وحساب الأسعار من السيرفر مع حفظ لقطة السعر وتوثيق كل معاملة.",
        },
        {
          title: "صلاحيات دقيقة لكل مورد",
          description:
            "صلاحيات مالك الملعب مستقلة عن منظم البطولة وعن مدير الأكاديمية، مع سجل تدقيق (Audit Log) للقرارات المهمة.",
        },
        {
          title: "خصوصية وأمان الأطفال",
          description:
            "ملفات الأطفال تابعة لولي الأمر فقط، مع تقليل البيانات المنشورة وقنوات تواصل آمنة تحت إشراف البالغين.",
        },
      ],
    },
    waitlist: {
      eyebrow: "الإطلاق المبكر",
      title: "كن من أوائل الشركاء واللاعبين على The 90th",
      subtitle:
        "سجّل بياناتك الآن لنرسل لك دعوة الوصول المبكر عند فتح التسجيل التجريبي في محافظتك.",
      rolesLabel: "اختر دورك الأساسي:",
      roles: [
        { id: "player", label: "لاعب / كابتن فريق" },
        { id: "pitch_owner", label: "صاحب ملعب" },
        { id: "tournament_organizer", label: "منظم بطولات" },
        { id: "academy_coach", label: "أكاديمية / مدرب" },
        { id: "parent", label: "ولي أمر" },
      ],
      nameLabel: "الاسم الكامل",
      namePlaceholder: "مثال: أحمد محمود",
      contactLabel: "رقم واتساب أو البريد الإلكتروني",
      contactPlaceholder: "010xxxxxxxx أو name@example.com",
      cityLabel: "المدينة / المنطقة",
      cityPlaceholder: "مثال: القاهرة — مدينة نصر",
      notesLabel: "ملاحظة (اختياري)",
      notesPlaceholder: "عدد الملاعب، اسم الأكاديمية، أو نوع البطولات التي تنظمها...",
      submit: "سجّل في قائمة الانتظار",
      submitting: "جاري التسجيل...",
      successTitle: "تم تسجيل اهتمامك بنجاح!",
      successBody:
        "شكرًا لانضمامك إلى قائمة الإطلاق المبكر لـ The 90th. سنتواصل معك بمجرد فتح المرحلة التجريبية.",
      submitAnother: "تسجيل شخص أو ملعب آخر",
      validationError: "من فضلك أدخل الاسم، وسيلة التواصل، والمدينة.",
      privacyNote: "بياناتك تُستخدم فقط للتواصل بخصوص إطلاق The 90th ولن يتم مشاركتها مع أي طرف ثالث.",
    },
    footer: {
      tagline: "منظومة كرة القدم المتكاملة — حجز الملاعب، البطولات، الأكاديميات، والمباريات الودية.",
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
      cta: "Join Waitlist",
      switchLangLabel: "عربي",
    },
    hero: {
      eyebrow: "The Connected Football Ecosystem",
      titleStart: "From First Kickoff to Final Whistle — ",
      titleHighlight: "All Local Football in One Place.",
      subtitle:
        "The 90th connects players, football pitch owners, tournament organizers, academies, coaches, and parents in one reliable platform — from booking a pitch to lifting the trophy.",
      primaryCta: "Join Early Access",
      secondaryCta: "Explore What We Do",
      stats: [
        { value: "4", label: "Connected pillars at launch" },
        { value: "0", label: "Double-booked pitch slots" },
        { value: "1", label: "Account for all your roles" },
      ],
      previewStatus: "Available Now",
      previewSlotLabel: "Pitch Slot • 5v5 / 7v7",
      previewSlotTime: "21:00 – 22:00 • EGP 450",
    },
    about: {
      eyebrow: "Who We Are & Why The 90th",
      title: "Replacing fragmented chats and manual schedules with one dependable system",
      body: "Local football deserves better than scattered WhatsApp threads, double-booked slots, and spreadsheet tournaments. The 90th brings pitch discovery, tournament operations, academy administration, and friendly matchmaking together on a single verified foundation.",
      cards: [
        {
          title: "Pitch Discovery & Booking",
          before: "Endless phone calls to check empty hours, unclear pricing, and overlapping reservations.",
          with90th: "Live availability, transparent pricing & deposits, exclusive slot holds, and clear policies.",
        },
        {
          title: "Tournament Operations",
          before: "Manual draws, delayed score sheets, and messy venue coordination with pitch owners.",
          with90th: "Configured formats, automatic standings, shared venue booking, and a shareable public page.",
        },
        {
          title: "Academies & Friendlies",
          before: "Informal attendance tracking, scattered parent messages, and hard-to-find friendly opponents.",
          with90th: "Guardian-controlled child enrollment, group schedules, and age/level friendly matchmaking.",
        },
      ],
    },
    pillars: {
      eyebrow: "What We Do",
      title: "Four core capabilities powered by one shared schedule",
      subtitle:
        "Every feature connects seamlessly — tournament fixtures, academy training, and friendly matches all respect the same real-time pitch availability.",
      items: [
        {
          id: "booking",
          tag: "F01 & F02",
          title: "Pitch Discovery & Booking",
          description:
            "Compare pitches by area, price, and pitch type, then book a single slot or a recurring weekly schedule with full price transparency.",
          highlights: [
            "Instant confirmation or owner approval mode per pitch",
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
          title: "Academy & Team Friendlies",
          description:
            "Discover suitable opponents by location, age group, and level, negotiate time and venue, and confirm the pitch in one flow.",
          highlights: [
            "Filter opponents by area, age group, and skill level",
            "Send requests, accept, reject, or propose alternatives",
            "Reserve venue slots through the shared booking engine",
          ],
          icon: "swords",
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
          headline: "Book faster, avoid surprises, and build a lasting team record",
          summary:
            "See exact pricing and cancellation terms upfront, book recurring games, and enter tournaments with a durable team profile.",
          bullets: [
            "Filter pitches by area, date, time, price range, and pitch type",
            "Single or recurring weekly bookings for your regular squad",
            "Verified reviews unlocked only after confirmed attendance",
            "Track fixtures, standings, and team history across seasons",
          ],
        },
        {
          id: "owners",
          label: "Pitch Owners",
          badge: "For Venues & Staff",
          headline: "Maximize pitch utilization while eliminating booking conflicts",
          summary:
            "Configure pricing, durations, confirmation modes, and payment rules, and delegate daily operations safely to pitch staff.",
          bullets: [
            "Choose instant confirmation or owner approval with deadlines",
            "Support pay-at-pitch, online deposits, or full online payment",
            "Assign staff permissions without exposing payouts or ownership",
            "Receive bookings from individuals, academies, and tournaments",
          ],
        },
        {
          id: "organizers",
          label: "Tournament Organizers",
          badge: "For Organizers",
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
          headline: "Structured coaching operations with guardian-first child safety",
          summary:
            "Supports both independent coaches and multi-coach academies, while parents stay in control of their child's profile and schedule.",
          bullets: [
            "Showcase age groups, coaches, facilities, schedules, and fees",
            "Guardian-submitted enrollment requests and attendance tracking",
            "Book recurring training slots on shared pitch calendars",
            "Arrange age-matched friendly matches with nearby academies",
          ],
        },
      ],
    },
    trust: {
      eyebrow: "Engineering & Trust",
      title: "Designed for real-world reliability before a single shortcut",
      subtitle:
        "Every workflow in The 90th is backed by strict backend verification, conflict protection, and privacy-by-design.",
      items: [
        {
          title: "Conflict-Free Shared Scheduling",
          description:
            "Player bookings, recurring trainings, tournament fixtures, and friendlies all validate against the same server-enforced holds.",
        },
        {
          title: "Financial & State Integrity",
          description:
            "Booking and payment lifecycles are tracked separately, with server-calculated price snapshots and verified payment webhooks.",
        },
        {
          title: "Resource-Scoped Authorization",
          description:
            "Pitch, tournament, team, and academy permissions never leak across resources, backed by traceable audit logs.",
        },
        {
          title: "Child Safeguarding First",
          description:
            "Dependent child profiles remain under verified parent/guardian control with minimal visibility and adult-only coordination.",
        },
      ],
    },
    waitlist: {
      eyebrow: "Early Access",
      title: "Be among the first partners & players on The 90th",
      subtitle:
        "Leave your details below and we will reach out as soon as our early beta opens in your area.",
      rolesLabel: "Select your primary role:",
      roles: [
        { id: "player", label: "Player / Captain" },
        { id: "pitch_owner", label: "Pitch Owner" },
        { id: "tournament_organizer", label: "Tournament Organizer" },
        { id: "academy_coach", label: "Academy / Coach" },
        { id: "parent", label: "Parent / Guardian" },
      ],
      nameLabel: "Full Name",
      namePlaceholder: "e.g., Ahmed Mahmoud",
      contactLabel: "WhatsApp Number or Email",
      contactPlaceholder: "010xxxxxxxx or name@example.com",
      cityLabel: "City / Area",
      cityPlaceholder: "e.g., Cairo — Nasr City",
      notesLabel: "Notes (Optional)",
      notesPlaceholder: "Number of pitches, academy name, or tournament format...",
      submit: "Join the Waitlist",
      submitting: "Submitting...",
      successTitle: "You're on the Early Access list!",
      successBody:
        "Thanks for registering your interest in The 90th. We will contact you as soon as early onboarding opens.",
      submitAnother: "Register another person or venue",
      validationError: "Please enter your name, contact info, and city.",
      privacyNote: "Your details are used solely to contact you about The 90th launch and are never shared.",
    },
    footer: {
      tagline: "The connected football platform — pitch booking, tournaments, academies, and friendly matches.",
      ecosystemNote: "Built for local football communities.",
      rights: "All rights reserved.",
      linksTitle: "Quick Links",
      pillarsTitle: "Capabilities",
      followTitle: "Follow Us",
    },
  },
};

export type Locale = "ar" | "en";

export type AudienceRoleId =
  | "players"
  | "owners"
  | "organizers"
  | "academies"
  | "merchants";

export type WaitlistRole =
  | "player"
  | "pitch_owner"
  | "tournament_organizer"
  | "academy_coach"
  | "parent"
  | "merchant";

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
        "The 90th بتجمع اللاعبين، أصحاب الملاعب، منظمي البطولات، الأكاديميات، المدربين، أولياء الأمور، والتجار الرياضيين في تجربة منظمة من أول حجز الساعة لحد التتويج بالبطولة وتجهيز الفريق.",
      primaryCta: "انضم لقائمة الإطلاق المبكر",
      secondaryCta: "اكتشف ماذا نقدم",
      stats: [
        { value: "5", label: "محاور متكاملة في الإطلاق الأول" },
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
          title: "حماية مالية وفصل واضح",
          description:
            "فصل تام بين حالة الحجز وحالة الدفع، وحساب الأسعار من السيرفر، مع فصل محاسبي بين عروض الملاك، الولاء، وطلبات المتجر.",
        },
        {
          title: "صلاحيات دقيقة لكل مورد",
          description:
            "صلاحيات مالك الملعب ومنظم البطولة ومدير الأكاديمية والتاجر المعتمد معزولة تماماً، مع سجل تدقيق (Audit Log) للقرارات المهمة.",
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
        { id: "merchant", label: "تاجر / متجر رياضي" },
      ],
      nameLabel: "الاسم الكامل",
      namePlaceholder: "مثال: أحمد محمود",
      contactLabel: "رقم واتساب أو البريد الإلكتروني",
      contactPlaceholder: "010xxxxxxxx أو name@example.com",
      cityLabel: "المدينة / المنطقة",
      cityPlaceholder: "مثال: القاهرة — مدينة نصر",
      notesLabel: "ملاحظة (اختياري)",
      notesPlaceholder: "عدد الملاعب، اسم الأكاديمية، نوع البطولات، أو المنتجات الرياضية...",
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
      cta: "Join Waitlist",
      switchLangLabel: "عربي",
    },
    hero: {
      eyebrow: "The Connected Football Ecosystem",
      titleStart: "From First Kickoff to Final Whistle — ",
      titleHighlight: "All Local Football in One Place.",
      subtitle:
        "The 90th connects players, football pitch owners, tournament organizers, academies, coaches, parents, and approved sports merchants in one reliable platform — from booking a pitch to lifting the trophy and gearing up your squad.",
      primaryCta: "Join Early Access",
      secondaryCta: "Explore What We Do",
      stats: [
        { value: "5", label: "Connected pillars at launch" },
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
          title: "Financial & Domain Separation",
          description:
            "Booking, payment, owner-funded discounts, platform loyalty, and marketplace order lifecycles stay separate and server-verified.",
        },
        {
          title: "Resource-Scoped Authorization",
          description:
            "Pitch, tournament, team, academy, and merchant store permissions never leak across resources, backed by audit logs.",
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
        { id: "merchant", label: "Sports Merchant" },
      ],
      nameLabel: "Full Name",
      namePlaceholder: "e.g., Ahmed Mahmoud",
      contactLabel: "WhatsApp Number or Email",
      contactPlaceholder: "010xxxxxxxx or name@example.com",
      cityLabel: "City / Area",
      cityPlaceholder: "e.g., Cairo — Nasr City",
      notesLabel: "Notes (Optional)",
      notesPlaceholder: "Number of pitches, academy name, tournament format, or sports products...",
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
      tagline: "The connected football platform — pitch booking, tournaments, academies, friendly matches, and sports marketplace.",
      ecosystemNote: "Built for local football communities.",
      rights: "All rights reserved.",
      linksTitle: "Quick Links",
      pillarsTitle: "Capabilities",
      followTitle: "Follow Us",
    },
  },
};

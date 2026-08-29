export const contacts = {
  egyptNumber: "+2010 430 150 45",
  gulfNumber: "+2010 430 150 45",
  email: "operations@teleradglobal.com",
  facebook: "facebook.com/TeleRadGlobal",
  telegram: "@TeleRadGlobalSupport",
  telegramLink: "https://t.me/TeleRadGlobalSupport",
  facebookLink: "https://facebook.com/TeleRadGlobal",
}

export interface ContactsType {
  egyptNumber: string
  gulfNumber: string
  email: string
  facebook: string
  telegram: string
  telegramLink: string
  facebookLink: string
}

export interface TranslationSet {
  seo: {
    title: string
    description: string
  }
  nav: {
    logo: string
    services: string
    stats: string
    testimonials: string
    calculator: string
    career: string
    contact: string
  }
  hero: {
    badge: string
    title: string
    titleHighlight: string
    subtitle: string
    ctaPrimary: string
    ctaSecondary: string
    trustInfo: string
  }
  stats: {
    sectionTitle: string
    sectionSubtitle: string
    reports: string
    reportsLabel: string
    patients: string
    patientsLabel: string
    turnaround: string
    turnaroundLabel: string
    accuracy: string
    accuracyLabel: string
  }
  services: {
    sectionTitle: string
    sectionSubtitle: string
    // Feature 1: Flexible arrangement
    f1Title: string
    f1Desc: string
    // Feature 2: 24/7 coverage
    f2Title: string
    f2Desc: string
    // Feature 3: All modalities
    f3Title: string
    f3Desc: string
    // Feature 4: Subspecialized consultants
    f4Title: string
    f4Desc: string
    // Feature 5: TAT (featured stat card)
    f5Stat: string
    f5Title: string
    f5Desc: string
    // Feature 6: Financial packages
    f6Title: string
    f6Desc: string
    // Feature 7: Tech infrastructure + support
    f7Title: string
    f7Desc: string
    // Bottom CTA
    cta: string
  }
  calculator: {
    sectionTitle: string
    sectionSubtitle: string
    scanType: string
    mri: string
    ct: string
    xray: string
    monthlyVolume: string
    scansMonth: string
    timeSaved: string
    timeSavedDesc: string
    capacityBoost: string
    capacityBoostDesc: string
    cta: string
    hoursLabel: string
    volumeLabel: string
    savingsLabel: string
    volumeLabelGraph: string
  }
  testimonials: {
    sectionTitle: string
    sectionSubtitle: string
    list: Array<{
      name: string
      role: string
      organization: string
      country: string
      text: string
    }>
  }
  careerForm: {
    sectionTitle: string
    sectionSubtitle: string
    name: string
    email: string
    phone: string
    country: string
    subspecialties: string
    subspecialtiesList: string[]
    cvUpload: string
    cvDragDrop: string
    cvUploaded: string
    submit: string
    submitting: string
    successTitle: string
    successDesc: string
    anotherSubmission: string
  }
  contactForm: {
    sectionTitle: string
    sectionSubtitle: string
    name: string
    email: string
    phone: string
    message: string
    submit: string
    successTitle: string
    successDesc: string
    hospitalOption: string
    otherOption: string
    iAmA: string
  }
  contactInfo: {
    title: string
    subtitle: string
    egyptOffice: string
    egyptOfficeVal: string
    gulfRegion: string
    gulfRegionVal: string
    emailLabel: string
    emailVal: string
    whatsappLabel: string
    whatsappVal: string
    telegramLabel: string
    telegramVal: string
    facebookLabel: string
    facebookVal: string
  }
  faqs: {
    sectionTitle: string
    sectionSubtitle: string
    list: Array<{
      q: string
      a: string
    }>
  }
  footer: {
    tagline: string
    coverage: string
    rights: string
  }
}

export const translations: Record<"en" | "ar", TranslationSet> = {
  en: {
    seo: {
      title: "TeleRad Global | 24/7 Teleradiology Reporting Services",
      description:
        "Premium 24/7 teleradiology coverage for hospitals and radiology centers across Egypt, the Gulf, Yemen,Iraq, Libya, Somalia, and Africa. Subspecialized reads in under 40 minutes from experienced consultants.",
    },
    nav: {
      logo: "TeleRad Global",
      services: "Our Services",
      stats: "Platform Stats",
      testimonials: "Testimonials",
      calculator: "Savings Calculator",
      career: "Radiologists Career",
      contact: "Contact Us",
    },
    hero: {
      badge: "⚡ 24/7 Premium Teleradiology & Telereporting Services",
      title: "Fast, Subspecialized",
      titleHighlight: "Radiology Reporting",
      subtitle:
        "Empowering hospitals and radiology centers in Egypt, the Gulf, Yemen, Iraq, Libya, and Africa with secure, ultra-fast, expert radiological interpretation within 40 minutes. Driven by world-class consultants.",
      ctaPrimary: "Request a Partner Package",
      ctaSecondary: "Explore Our Services",
      trustInfo:
        "✓ PACS/DICOM Integrated | ✓ Joint Commission Compliant Protocol | ✓ No Setup Fee or Minimums",
    },
    stats: {
      sectionTitle: "Teleradiology in Numbers",
      sectionSubtitle:
        "Empirical proof of our rigorous operational scale and medical reporting speed",
      reports: "10,000+",
      reportsLabel: "Verified Reports Written",
      patients: "24/7",
      patientsLabel: "Reporting Service Uptime",
      turnaround: "40 Minutes",
      turnaroundLabel: "Turnaround Time (TAT)\nfor urgent cases",
      accuracy: "99.8%",
      accuracyLabel: "Medical Quality Accuracy",
    },
    services: {
      sectionTitle: "Why partner with TeleRad Global",
      sectionSubtitle: "Everything your radiology department needs",

      f1Title: "Zero commitment to start",
      f1Desc:
        "Full or partial workload coverage, nights-only, or on-demand backup. No minimum volume, no upfront fees, no recurring contract costs. Begin from a single case.",

      f2Title: "Always on. No Exceptions",
      f2Desc:
        "Fully active every day of the year — weekends, public holidays, peak seasons. No blackouts, no coverage gaps.",

      f3Title: "Full modality coverage",
      f3Desc:
        "MRI · CT · X-Ray · Ultrasound · Mammography · Fluoroscopy. Everything from routine plain films to complex advanced studies.",

      f4Title: "Subspecialized consultants",
      f4Desc:
        "FRCR, Egyptian MD, FEBR & Arab Board certified with 10+ years subspecialized all radiological subspecialities including Neuro, MSK, Thoracic, Pediatric, Abdominal imaging and more.",

      f5Stat: "< 40 MIN",
      f5Title: "Avg. urgent case turnaround time",
      f5Desc:
        "Average turnaround for STAT and emergency cases. Swift structured reporting for routine cases with zero queue buildup.",

      f6Title: "Volume-based flexible pricing",
      f6Desc:
        "Variable and fully customizable packages priced around your actual workload — designed to grow with your center, not strain it.",

      f7Title: "Full tech stack & 24/7 support",
      f7Desc:
        "Cloud PACS, doctor & patient portals, zero-footprint DICOM viewers, flexible routing — fully configurable with round-the-clock support included.",

      cta: "Get your custom partner package",
    },
    calculator: {
      sectionTitle: "Diagnostic Efficiency Calculator",
      sectionSubtitle:
        "Estimate how much you can save and th extra capacity your facility can gain using TeleRad Global",
      scanType: "Primary Scan Type",
      mri: "MRI (Resonance)",
      ct: "CT (Tomography)",
      xray: "X-Ray / Ultrasound",
      monthlyVolume: "Estimated Monthly Scan Volume",
      scansMonth: "scans/month",
      timeSaved: "Hours Saved per Month",
      timeSavedDesc:
        "Reallocated from typing and manual dictation back to primary clinical patient care.",
      capacityBoost: "Reporting Capacity Boost",
      capacityBoostDesc:
        "Estimated increase in active scan intake without hiring additional full-time on-site staff.",
      cta: "Instantly Claim Your Partner Rate via WhatsApp",
      hoursLabel: "Daily hours covered by an on-site radiologist",
      volumeLabel: "Average daily CT & MRI scans",
      volumeLabelGraph: "Extra monthly scans",
      savingsLabel: "Budget savings",
    },
    testimonials: {
      sectionTitle: "Trusted by Clinical Leaders",
      sectionSubtitle:
        "Read how medical centers, clinics, and hospitals across the region achieve fast diagnostic turnarounds",
      list: [
        {
          name: "Dr. Ahmed Al-Shammari",
          role: "Director of Radiology",
          organization: "Al-Hayat Medical Center",
          country: "Riyadh, Saudi Arabia 🇸🇦",
          text: "TeleRad Global transformed our night-shift reporting. Their subspecialized Neuroradiology reports are delivered in less than 40 minutes. Our clinicians are incredibly satisfied with the depth and clarity of the findings, which has directly elevated our hospital's reputation.",
        },
        {
          name: "Dr. Mayada El-Fayoumi",
          role: "Chief Operating Officer",
          organization: "Nile Diagnostic Group",
          country: "Cairo, Egypt 🇪🇬",
          text: "We faced a severe backup in our MRI workload after our primary radiologist went on leave. TeleRad Global stepped in seamlessly. They set up PACS integration within 2 hours, and reported over 450 backlogged cases in 3 days with exceptional diagnostic precision.",
        },
        {
          name: "Dr. Tareq Al-Barzani",
          role: "Clinical Administrator",
          organization: "Kurdistan General Hospital",
          country: "Erbil, Iraq 🇮🇶",
          text: "For a medical center in Erbil, finding subspecialized pediatric radiologists is a massive challenge. TeleRad Global gives us instant access to elite consultants in Egypt. Highly recommended for any hospital looking to enhance reporting legitimacy.",
        },
      ],
    },
    careerForm: {
      sectionTitle: "Radiologist Recruitment Portal",
      sectionSubtitle:
        "Submit your subspecialties and CV to join our expanding clinical reporting team",
      name: "Full Name (English / Arabic)",
      email: "Email Address",
      phone: "WhatsApp Number (with Country Code)",
      country: "Country of Residence",
      subspecialties: "Radiology Subspecialties (Select all that apply)",
      subspecialtiesList: [
        "Neuroradiology (Brain & Spine)",
        "Musculoskeletal (MSK)",
        "Cardiopulmonary (Thoracic)",
        "Abdominal & Pelvic Imaging",
        "Pediatric Radiology",
        "Women's Imaging & Breast",
        "Emergency / General Reporting",
        "Nuclear Medicine & PET-CT",
      ],
      cvUpload: "Upload Professional CV / Resume (PDF, DOCX)",
      cvDragDrop: "Drag and drop your CV file here, or click to browse",
      cvUploaded: "CV File Prepared",
      submit: "Submit Application",
      submitting: "Processing Submission...",
      successTitle: "Application Successfully Received!",
      successDesc:
        "Our medical director will review your clinical subspecialties. To expedite your onboarding, you can instantly message our recruitment coordinator on WhatsApp with your CV reference.",
      anotherSubmission: "Submit another application",
    },
    contactForm: {
      sectionTitle: "Get a Custom Quote Instantly",
      sectionSubtitle:
        "Send a request and our regional representatives will contact you within 15 minutes",
      name: "Contact Name / Hospital Name",
      email: "Business Email",
      phone: "Phone Number (with WhatsApp)",
      message:
        "How can we support your radiology workflow? (e.g., daily volume, modalities)",
      submit: "Submit Request",
      successTitle: "Inquiry Sent Successfully!",
      successDesc:
        "Thank you for reaching out. We have logged your request. For immediate response, please click the WhatsApp button to initiate a direct chat with our regional sales lead.",
      hospitalOption: "Hospital / Radiology Center",
      otherOption: "Other Inquiry",
      iAmA: "I am a...",
    },
    contactInfo: {
      title: "Direct Channels",
      subtitle:
        "Skip the forms and get in touch with our operations desk directly, available 24/7/365",
      egyptOffice: "Egypt & North Africa Desk",
      egyptOfficeVal: contacts.egyptNumber,
      gulfRegion: "Gulf, Iraq & Middle East Coordinator",
      gulfRegionVal: contacts.gulfNumber,
      emailLabel: "Clinical Email Desk",
      emailVal: contacts.email,
      whatsappLabel: "Official WhatsApp",
      whatsappVal: "Start Direct Chat",
      telegramLabel: "Official Telegram",
      telegramVal: contacts.telegram,
      facebookLabel: "Official Facebook Page",
      facebookVal: contacts.facebook,
    },
    faqs: {
      sectionTitle: "Frequently Asked Questions",
      sectionSubtitle:
        "Answers to common operational inquiries from regional hospital directors and radiology center managers",
      list: [
        {
          q: "What is your typical turnaround time (TAT) for reports?",
          a: "Our average turnaround time for STAT and emergency cases is under 40 minutes. For standard routine cases, reports are delivered in a swift time. We operate 24 hours a day, 365 days a year, including all national holidays in Egypt and the Gulf.",
        },
        {
          q: "How does the cloud DICOM / PACS integration work?",
          a: "Integration is extremely straightforward and secure. We support direct PACS routing, auto-upload routers, or secure web-based uploads. Your IT team can connect your scanner or PACS to our secure gateway in under 20 minutes with zero downtime.",
        },
        {
          q: "Are the reports written by certified specialists?",
          a: "Yes. Every report is compiled and signed by an elite, board-certified consultant radiologist who specializes in the specific modality or body area (e.g. Neuroradiology, MSK). Additionally, we implement a double-read Quality Assurance protocol.",
        },
        {
          q: "Is there an upfront setup fee or minimum contract volume?",
          a: "No. There are no setup fees, hidden costs, or minimum case commitments. We offer a fully flexible pay-per-case model that is ideal for small and medium hospitals and radiology centers with variable daily workloads.",
        },
        {
          q: "What modalities do you cover?",
          a: "We cover the full range of diagnostic imaging: MRI, CT, X-Ray, Ultrasound, Mammography, and Fluoroscopy. Our subspecialized consultants include Neuroradiology, MSK, Thoracic, Abdominal, Pediatric, and Women's Imaging specialists.",
        },
      ],
    },
    footer: {
      tagline:
        "Sleek, trusted, and highly accurate medical imaging reporting at your fingertips.",
      coverage:
        "Proudly serving Egypt, Saudi Arabia, Yemen, UAE, Qatar, Kuwait, Oman, Bahrain, Sudan, Palestine, Iraq, Libya, Somalia, and Africa.",
      rights:
        "© 2026 TeleRad Global. All rights reserved. Professional Teleradiology Solutions.",
    },
  },

  ar: {
    seo: {
      title: "تيلي راد جلوبال | خدمات كتابة تقارير الأشعة عن بعد 24/7",
      description:
        "تغطية تيليراديولوجي متميزة على مدار الساعة للمستشفيات ومراكز الأشعة في مصر والخليج واليمن والعراق وليبيا والصومال و أفريقيا. تقارير متكاملة خلال أقل من أربعين دقيقة من استشاريين خبراء معتمدين.",
    },
    nav: {
      logo: "تيلي راد جلوبال",
      services: "خدماتنا المتميزة",
      stats: "إحصائيات المنصة",
      testimonials: "آراء عملائنا",
      calculator: "حاسبة التوفير",
      career: "وظائف الأطباء",
      contact: "اتصل بنا",
    },
    hero: {
      badge:
        "⚡ خدمات تيلي راديولوجي وكتابة تقارير الأشعة عن بعد على مدار الساعة",
      title: "تقارير أشعة تخصصية فائقة",
      titleHighlight: "السرعة والدقة",
      subtitle:
        "نمكن المستشفيات ومراكز الأشعة في مصر، الخليج، اليمن، العراق، ليبيا, وإفريقيا من الحصول على تقارير تشخيصية معتمدة من نخبة الاستشاريين في أقل من أربعين دقيقة وبأعلى معايير الأمان.",
      ctaPrimary: "طلب باقة شراكة مخصصة",
      ctaSecondary: "استكشف خدماتنا",
      trustInfo:
        "✓ حلول مختلفة لبنية PACS/DICOM | ✓ نظام جودة مزدوج متكامل | ✓ بدون رسوم تأسيس أو حد أدنى",
    },
    stats: {
      sectionTitle: "التيلي راديولوجي في أرقام",
      sectionSubtitle:
        "أدلة واقعية على حجم أعمالنا التشغيلية وسرعة كتابة التقارير الطبية",
      reports: "10,000+",
      reportsLabel: "تقرير أشعة تشخيصي",
      patients: "24/7",
      patientsLabel: "تقارير على مدار اليوم",
      turnaround: "40 دقيقة",
      turnaroundLabel: "وقت كتابة وتسليم\nالتقارير العاجلة (TAT)",
      accuracy: "99.8%",
      accuracyLabel: "ضمان دقة التشخيص الطبي",
    },
    services: {
      sectionTitle: "لماذا الشراكة مع تيلي راد جلوبال",
      sectionSubtitle: "كل ما يحتاجه قسم الأشعة لديك",

      f1Title: "لا التزام للبدء",
      f1Desc:
        "تغطية كاملة أو جزئية لحجم العمل أو نوبات ليلية فقط أو عند الطلب — بدون حد أدنى للحالات، بدون رسوم تأسيسية، بدون أي تكاليف مسبقة. ابدأ بحالة واحدة.",

      f2Title: "متاحون دائماً. بلا استثناء",
      f2Desc:
        "فريقنا نشط على مدار الساعة طوال أيام السنة — بما في ذلك عطلات نهاية الأسبوع والأعياد الرسمية وأوقات الذروة. لا فجوات في التغطية.",

      f3Title: "تغطية شاملة لجميع الفحوصات",
      f3Desc:
        "رنين مغناطيسي · أشعة مقطعية · أشعة عادية · سونار · ماموجرام · فلوروسكوبي — من الفحوصات البسيطة حتى الأكثر تعقيدا.",

      f4Title: "استشاريون معتمدون ومتخصصون",
      f4Desc:
        "حاصلين على FRCR أوالدكتوراه المصرية أو الزمالة المصرية و البورد العربي بخبرة تزيد على 10 سنوات في الأشعة بمختلف تخصصاتها مثل الجهاز العصبي والعظام والصدر والأطفال والبطن وخلافه.",

      f5Stat: "40 دقيقة",
      f5Title: "متوسط وقت تسليم الحالات الطارئة",
      f5Desc:
        "متوسط وقت الاستجابة للحالات الطارئة (STAT). تقارير سريعة ومنظمة للحالات الروتينية دون أي تراكم.",

      f6Title: "باقات مخصصة بتسعير مرن يناسبك",
      f6Desc:
        "باقات وأسعار مفصلة لك خصيصا ولاحتياجاتك بناءً على حجم حالاتك الفعلية — تنمو معك ولا تُثقلك.",

      f7Title: "بنية تقنية متكاملة ودعم مستمر",
      f7Desc:
        "PACS سحابي، بوابة أطباء ومرضى، مشاهدة DICOM بدون تثبيت، وحلول توجيه مرنة — مع دعم فني على مدار الساعة بدون رسوم إضافية.",

      cta: "احصل على باقة شراكتك المخصصة",
    },
    calculator: {
      sectionTitle: "حاسبة الكفاءة والإنتاجية الطبية",
      sectionSubtitle:
        "احسب قيمة التوفير والقدرة الاستيعابية التي يمكن لمركزك أو مستشفاك توفيرها عند التعاون معنا",
      scanType: "نوع الفحص الرئيسي",
      mri: "رنين مغناطيسي (MRI)",
      ct: "أشعة مقطعية (CT Scan)",
      xray: "أشعة عادية / موجات فوق صوتية",
      monthlyVolume: "عدد الفحوصات الشهري التقريبي",
      scansMonth: "فحص / شهرياً",
      timeSaved: "ساعة عمل نوفرها شهرياً",
      timeSavedDesc:
        "ساعات عمل يتم توفيرها لإعادة توجيه فريقك الطبي لرعاية المرضى بدلاً من إملاء وكتابة التقارير يدوياً.",
      capacityBoost: "زيادة الاستيعاب التشغيلي",
      capacityBoostDesc:
        "زيادة متوقعة في استقبال حالات أشعة جديدة دون الحاجة لتوظيف أطباء أشعة إضافيين بدوام كامل.",
      cta: "احصل على تسعيرة مركزك فوراً عبر واتساب",
      hoursLabel: "ساعات اليوم المتواجد فيها طبيب بقسم الأشعة",
      volumeLabel: "متوسط فحوصات المقطعية و الرنين",
      savingsLabel: "توفير في الميزانية",
      volumeLabelGraph: "زيادة متوقعة في عدد الفحوصات",
    },
    testimonials: {
      sectionTitle: "ثقة المؤسسات الطبية بالمنطقة",
      sectionSubtitle:
        "اقرأ تجارب حقيقية لمستشفيات ومراكز أشعة في الشرق الأوسط و إفريقيا طورت من الرعاية الصحية بفضل خدماتنا",
      list: [
        {
          name: "د. أحمد الشمري",
          role: "مدير قسم الأشعة",
          organization: "مركز الحياة الطبي",
          country: "الرياض، المملكة العربية السعودية 🇸🇦",
          text: "غيرت خدمات تيلي راد جلوبال مسار العمل لدينا في النوبتجيات الليلية بشكل كامل. تقارير الأشعة العصبية تصلنا بدقة مذهلة في أقل من 40 دقيقة. الأطباء المعالجون لدينا في غاية الرضا والامتنان لسرعة وجودة التقارير التشخيصية.",
        },
        {
          name: "د. ميادة الفيومي",
          role: "المدير التنفيذي للعمليات",
          organization: "مجموعة النيل التشخيصية",
          country: "القاهرة، جمهورية مصر العربية 🇪🇬",
          text: "واجهنا تراكماً كبيراً في حالات الرنين المغناطيسي بعد سفر طبيبنا الأساسي. تدخلت تيلي راد جلوبال بسرعة فائقة، وتم الربط مع نظام الـ PACS الخاص بنا في غضون ساعتين فقط، وقاموا بكتابة تقارير لأكثر من 450 حالة متراكمة خلال 3 أيام بدقة تامة.",
        },
        {
          name: "د. طارق البرزاني",
          role: "المدير الإداري والطبي",
          organization: "مستشفى كردستان العام",
          country: "أربيل، العراق 🇮🇶",
          text: "في مدينة أربيل، يمثل العثور على أطباء أشعة متخصصين في أشعة الأطفال تحدياً كبيراً جداً. تيلي راد جلوبال منحتنا وصولاً فورياً لنخبة من الاستشاريين المرموقين في مصر. نوصي بشدة بالتعامل معهم لكل مستشفى يبحث عن الاحترافية.",
        },
      ],
    },
    careerForm: {
      sectionTitle: "بوابة انضمام أطباء الأشعة",
      sectionSubtitle:
        "قدم تخصصاتك الطبية وسيرتك الذاتية للانضمام إلى فريق كتابة التقارير المتخصص لدينا",
      name: "الاسم الكامل (ثنائي أو ثلاثي)",
      email: "البريد الإلكتروني",
      phone: "رقم الواتساب (مع رمز الدولة)",
      country: "بلد الإقامة الحالي",
      subspecialties: "التخصصات الدقيقة في الأشعة (يمكنك اختيار أكثر من تخصص)",
      subspecialtiesList: [
        "أشعة الجهاز العصبي والعمود الفقري",
        "أشعة الجهاز الحركي والعظام (MSK)",
        "أشعة الصدر والقلب والأوعية الدموية",
        "أشعة البطن والحوض والجهاز الهضمي",
        "أشعة الأطفال والرضع",
        "أشعة المرأة وتصوير الثدي (ماموجرام)",
        "أشعة الطوارئ والتقارير العامة السريعة",
        "الطب النووي والتصوير البوزيتروني (PET-CT)",
      ],
      cvUpload: "ارفع سيرتك الذاتية / ملف الخبرات (PDF, DOCX)",
      cvDragDrop: "اسحب وأسقط ملف السيرة الذاتية هنا، أو انقر للتصفح من جهازك",
      cvUploaded: "تم تجهيز ملف السيرة الذاتية",
      submit: "إرسال طلب الانضمام",
      submitting: "جاري معالجة طلبك...",
      successTitle: "تم استلام طلب الانضمام بنجاح!",
      successDesc:
        "سيقوم المدير الطبي بمراجعة تخصصاتك وسيرتك الذاتية بعناية فائقة. لتسريع عملية التفعيل، يمكنك إرسال سيرتك الذاتية مباشرة إلى منسق التوظيف لدينا عبر واتساب.",
      anotherSubmission: "تقديم طلب آخر",
    },
    contactForm: {
      sectionTitle: "احصل على عرض أسعار مخصص لمركزك",
      sectionSubtitle:
        "أرسل تفاصيل متطلبات مركزك وسيتواصل معك ممثلنا الإقليمي في غضون 15 دقيقة",
      name: "اسم جهة الاتصال / اسم المستشفى والمستوصف",
      email: "البريد الإلكتروني للعمل",
      phone: "رقم الهاتف والواتساب",
      message:
        "كيف يمكننا دعم قسم الأشعة لديكم؟ (مثال: الحجم اليومي، أنواع الأجهزة، أوقات التغطية المطلوبة)",
      submit: "إرسال الطلب",
      successTitle: "تم إرسال طلبك بنجاح!",
      successDesc:
        "شكرًا لتواصلك معنا. لقد قمنا بتسجيل طلبك في نظام الدعم الطبي. للحصول على رد فوري ومباشر، يرجى النقر على زر الواتساب لبدء محادثة مباشرة مع مسؤول المبيعات الإقليمي.",
      hospitalOption: "مستشفى / مركز أشعة",
      otherOption: "استفسار آخر عام",
      iAmA: "أنا...",
    },
    contactInfo: {
      title: "قنوات الاتصال المباشرة",
      subtitle:
        "تواصل مباشرة مع مكتب العمليات والمتابعة الطبية لدينا، متواجدون على مدار الساعة 24/7/365",
      egyptOffice: "مكتب مصر وشمال إفريقيا",
      egyptOfficeVal: contacts.egyptNumber,
      gulfRegion: "منسق منطقة الخليج، العراق والشرق الأوسط",
      gulfRegionVal: contacts.gulfNumber,
      emailLabel: "البريد الإلكتروني للعمليات الطبية",
      emailVal: contacts.email,
      whatsappLabel: "محادثة واتساب رسمية",
      whatsappVal: "ابدأ محادثة فورية الآن",
      telegramLabel: "حساب تليجرام الرسمي",
      telegramVal: contacts.telegram,
      facebookLabel: "صفحتنا الرسمية على فيسبوك",
      facebookVal: contacts.facebook,
    },
    faqs: {
      sectionTitle: "الأسئلة الشائعة",
      sectionSubtitle:
        "إجابات وافية على كافة التساؤلات التشغيلية من مدراء المستشفيات وأصحاب المراكز",
      list: [
        {
          q: "ما هو الوقت المستغرق لكتابة وتسليم تقارير الأشعة؟",
          a: "متوسط وقت استجابتنا للحالات الطارئة (STAT) هو أقل من أربعين دقيقة. أما بالنسبة للحالات الاعتيادية، فيتم تسليم التقارير في أوقات قياسية. نعمل على مدار 24 ساعة يومياً، طوال أيام السنة بما في ذلك العطلات الرسمية والأعياد.",
        },
        {
          q: "كيف تتم عملية الربط الإلكتروني السحابي مع أجهزتنا الطبية؟",
          a: "عملية الربط سهلة للغاية وآمنة تماماً. ندعم الربط المباشر لشبكات الـ PACS، أو برامج الإرسال التلقائي، أو الرفع المباشر البسيط عبر الويب. يستطيع فريق تكنولوجيا المعلومات لديكم ربط جهاز الأشعة بالسيرفر الآمن الخاص بنا في أقل من 20 دقيقة وبدون أي توقف للعمل.",
        },
        {
          q: "هل التقارير يكتبها أطباء أشعة استشاريون معتمدون؟",
          a: "نعم وبلا شك. كل تقرير طبي يتم كتابته وتوقيعه بواسطة استشاري أشعة حاصل على الزمالة أو الدكتوراه ومتخصص بدقة في فحص الحالة. بالإضافة إلى خضوع التقارير لنظام الجودة والتدقيق المزدوج قبل الإرسال.",
        },
        {
          q: "هل توجد أي رسوم تأسيس أو حد أدنى لعدد الحالات شهرياً؟",
          a: "لا، لا توجد أي رسوم خفية أو مصاريف تأسيسية أولية. نوفر لعملائنا نظام محاسبة مرن يدفع بالحالة (Pay-per-case)، وهو مثالي للمستشفيات والمراكز الصغيرة والمتوسطة التي تتغير لديها أحجام العمل اليومية.",
        },
        {
          q: "ما هي أنواع الفحوصات التي تغطونها؟",
          a: "نغطي الطيف الكامل للتصوير التشخيصي: رنين مغناطيسي، أشعة مقطعية، أشعة عادية، سونار، ماموجرام، وفلوروسكوبي. يشمل فريقنا متخصصين في أشعة الجهاز العصبي، العظام والمفاصل، الصدر، البطن، الأطفال، وأشعة المرأة.",
        },
      ],
    },
    footer: {
      tagline:
        "تقارير طبية احترافية، فائقة السرعة، وبأعلى درجات الدقة التشخيصية بين يديك.",
      coverage:
        "نخدم بكل فخر عملائنا في مصر، المملكة العربية السعودية، اليمن، الإمارات العربية المتحدة، قطر، الكويت، سلطنة عمان، البحرين، السودان، فلسطين، العراق، ليبيا، الصومال، وإفريقيا.",
      rights:
        "© 2026 تيلي راد جلوبال. جميع الحقوق محفوظة لشركة تيلي راد لتشخيص الأشعة وكتابة التقارير الطبية عن بعد.",
    },
  },
}

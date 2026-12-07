// Generated from locales/en/common.json and locales/ar/common.json. Do not edit by hand.
export const en = {
  "nav": {
    "product": "Runs",
    "features": "What's inside",
    "how": "How it works",
    "pricing": "Pricing",
    "faq": "FAQ",
    "cta": "See a run log",
    "menu": "Menu",
    "close": "Close",
    "skip": "Skip to content",
    "lang": "العربية"
  },
  "hero": {
    "eyebrow": "Automation operations",
    "title": "Every automation, and what it did last night",
    "subtitle": "Loopwork runs the scripts your team depends on, then shows one line per run: what fired, what failed, what retried, and the exact step that broke. No more asking who owns the cron job.",
    "proof": "18 workflows · 2,412 runs last night · 3 failures",
    "trust": "Runs 240,000 jobs a month",
    "photoAlt": "A team reviewing a workflow on a whiteboard",
    "caption": "Runs, last 24 hours"
  },
  "panel": {
    "label": "Last night",
    "note": "Every run keeps its input, output and the step that failed.",
    "items": [
      {
        "name": "Nightly invoice sync",
        "meta": "412 invoices · 03:00 · owner: finance",
        "value": "Passed"
      },
      {
        "name": "CRM dedupe",
        "meta": "1,208 records · 03:20 · owner: sales ops",
        "value": "2 failed"
      },
      {
        "name": "Stock reorder alerts",
        "meta": "86 SKUs · 04:00 · owner: ops",
        "value": "Passed"
      },
      {
        "name": "Weekly digest email",
        "meta": "1,940 recipients · 06:00 · owner: growth",
        "value": "Retried"
      }
    ]
  },
  "stats": {
    "items": [
      {
        "value": "240,000",
        "label": "jobs a month on the shared runner"
      },
      {
        "value": "1 line",
        "label": "per run, with the failing step named"
      },
      {
        "value": "38 s",
        "label": "median time to notice a failure"
      },
      {
        "value": "18",
        "label": "workflows in a typical team"
      }
    ],
    "note": "Failures page the owner, not the whole channel."
  },
  "problem": {
    "eyebrow": "Why Loopwork",
    "title": "The cron job nobody owns",
    "text": "A script on a server, a webhook that fails silently at 3am, and a spreadsheet someone updates by hand when they remember. When it breaks, the first sign is a customer.",
    "items": [
      {
        "title": "An owner on every job",
        "text": "Each workflow names a person. Failures go to that person, with the failing step and the input that caused it."
      },
      {
        "title": "Retries that are visible",
        "text": "A retry is logged as a retry, with the attempt number, so you see a flaky job before it becomes an outage."
      },
      {
        "title": "Inputs and outputs kept",
        "text": "The payload that went in and the response that came out, kept for 30 days, so debugging does not start from a guess."
      }
    ]
  },
  "features": {
    "eyebrow": "What's inside",
    "title": "What you get per run",
    "items": [
      {
        "title": "Step-level logs",
        "text": "Which step ran, how long it took, and the exact line that raised the error."
      },
      {
        "title": "Schedules and triggers",
        "text": "Cron, webhook, queue or manual, all in one list with the next fire time."
      },
      {
        "title": "Alerts by owner",
        "text": "Email, Slack or SMS to the person who owns the job, with quiet hours."
      },
      {
        "title": "Replay",
        "text": "Re-run a failed job with the same input after a fix, without writing the same records twice."
      }
    ]
  },
  "steps": {
    "eyebrow": "How it works",
    "title": "Import, own, alert",
    "items": [
      {
        "title": "Import the jobs",
        "text": "Point Loopwork at your repo or paste a script. It reads the schedule and the entry point."
      },
      {
        "title": "Name an owner",
        "text": "Every workflow gets a person and a fallback. Unassigned jobs are flagged on the overview."
      },
      {
        "title": "Watch the first night",
        "text": "The morning summary lists every run, every retry and every failure, with the step that broke."
      }
    ]
  },
  "social": {
    "eyebrow": "Teams",
    "title": "What operators say",
    "items": [
      {
        "quote": "The invoice sync had been failing every third night for a month. Loopwork named the step in the first summary.",
        "name": "Hazem Adly",
        "role": "Finance ops, Nile Retail",
        "avatar": "avatar-1.jpg"
      },
      {
        "quote": "Naming an owner per job ended the argument about who gets paged at 3am.",
        "name": "Menna Samir",
        "role": "Head of ops, Sabaa",
        "avatar": "avatar-2.jpg"
      }
    ]
  },
  "pricing": {
    "eyebrow": "Pricing",
    "title": "Per workflow, not per run",
    "subtitle": "Unlimited runs on every plan. You pay for the number of workflows you keep running.",
    "monthly": "Monthly",
    "yearly": "Yearly",
    "yearlyNote": "Save 20%",
    "note": "Prices in USD per workspace.",
    "popular": "Most teams pick this",
    "tiers": [
      {
        "name": "Starter",
        "desc": "Up to 10 workflows",
        "priceMonthly": "$39",
        "priceYearly": "$374",
        "period": "per workspace",
        "features": [
          "Unlimited runs",
          "Step logs",
          "Owner alerts",
          "7-day history"
        ],
        "cta": "See a run log"
      },
      {
        "name": "Team",
        "desc": "Up to 50 workflows",
        "priceMonthly": "$129",
        "priceYearly": "$1,238",
        "period": "per workspace",
        "features": [
          "Everything in Starter",
          "30-day history",
          "Replay",
          "Quiet hours"
        ],
        "cta": "Start free trial"
      },
      {
        "name": "Platform",
        "desc": "Unlimited workflows",
        "priceMonthly": "$340",
        "priceYearly": "$3,264",
        "period": "per workspace",
        "features": [
          "SSO",
          "Audit log",
          "Custom runner",
          "Named support"
        ],
        "cta": "Talk to us"
      }
    ]
  },
  "faq": {
    "eyebrow": "FAQ",
    "title": "Before you import",
    "items": [
      {
        "q": "Where do the jobs run?",
        "a": "On a shared runner by default, or on your own machine with an agent installed. Nothing leaves your network in the second case."
      },
      {
        "q": "What if a job runs long?",
        "a": "Timeouts are per workflow, and a timed-out run is marked with the step it was in."
      },
      {
        "q": "Can we keep our existing cron?",
        "a": "Yes. Loopwork can watch an existing scheduler and only collect the logs, without taking over the run."
      }
    ]
  },
  "final": {
    "title": "See last night in one page",
    "text": "Import a workflow and read the morning summary tomorrow.",
    "cta": "See a run log",
    "note": "First 10 workflows free · No card",
    "photoAlt": "A morning summary on a desk"
  },
  "form": {
    "label": "Work email",
    "placeholder": "you@company.com",
    "button": "See a run log",
    "errorRequired": "Enter your work email to see a sample log.",
    "errorEmail": "That address does not look right. Check it and try again.",
    "success": "Thanks. The sample run log is on its way.",
    "privacyNote": "We use your email only to send the sample log."
  },
  "footer": {
    "tagline": "Run your internal automations and see one line per run, with the step that broke.",
    "product": "Product",
    "company": "Company",
    "privacy": "Privacy policy",
    "terms": "Terms of service",
    "rights": "All rights reserved.",
    "privacyText": "This is a demo privacy notice. Loopwork stores run logs for 30 days and never writes credentials to them.",
    "termsText": "This is a demo terms notice. Workspaces are billed monthly or yearly and can be cancelled any time."
  },
  "cookie": {
    "text": "We use cookies to keep you signed in and remember your language.",
    "accept": "Accept",
    "decline": "Decline"
  },
  "misc": {
    "demo": "Sample runs",
    "backTop": "Back to top"
  }
} as const
export const ar = {
  "nav": {
    "product": "التشغيلات",
    "features": "جوّه الأداة",
    "how": "كيف يعمل",
    "pricing": "الأسعار",
    "faq": "أسئلة شائعة",
    "cta": "شوف سجل تشغيل",
    "menu": "القائمة",
    "close": "إغلاق",
    "skip": "تخطَّ إلى المحتوى",
    "lang": "English"
  },
  "hero": {
    "eyebrow": "تشغيل الأتمتة",
    "title": "كل أتمتة، واشتغلت إيه الليلة اللي فاتت",
    "subtitle": "لوب ورك بيشغّل السكريبتات اللي فريقك معتمد عليها، وبيوريك سطر واحد لكل تشغيل: إيه اللي اشتغل، وإيه اللي فشل، وإيه اللي أعاد المحاولة، والخطوة اللي باظت بالظبط. خلاص من سؤال مين مسؤول عن الكرون.",
    "proof": "١٨ وركفلو · ٢٬٤١٢ تشغيل الليلة · ٣ فشل",
    "trust": "بيشغّل ٢٤٠٬٠٠٠ جوب في الشهر",
    "photoAlt": "فريق بيراجع وركفلو على وايت بورد",
    "caption": "التشغيلات، آخر ٢٤ ساعة"
  },
  "panel": {
    "label": "الليلة اللي فاتت",
    "note": "كل تشغيل بيحفظ مدخلاته ومخرجاته والخطوة اللي فشلت.",
    "items": [
      {
        "name": "مزامنة الفواتير الليلية",
        "meta": "٤١٢ فاتورة · ٠٣:٠٠ · المسؤول: المالية",
        "value": "نجح"
      },
      {
        "name": "تنقية الـCRM",
        "meta": "١٬٢٠٨ سجل · ٠٣:٢٠ · المسؤول: عمليات البيع",
        "value": "٢ فشل"
      },
      {
        "name": "تنبيهات إعادة الطلب",
        "meta": "٨٦ صنف · ٠٤:٠٠ · المسؤول: التشغيل",
        "value": "نجح"
      },
      {
        "name": "إيميل الملخص الأسبوعي",
        "meta": "١٬٩٤٠ مستلم · ٠٦:٠٠ · المسؤول: النمو",
        "value": "أعاد المحاولة"
      }
    ]
  },
  "stats": {
    "items": [
      {
        "value": "٢٤٠٬٠٠٠",
        "label": "جوب في الشهر على رَنَر مشترك"
      },
      {
        "value": "سطر واحد",
        "label": "لكل تشغيل، باسم الخطوة اللي فشلت"
      },
      {
        "value": "٣٨ ثانية",
        "label": "متوسط ملاحظة الفشل"
      },
      {
        "value": "١٨",
        "label": "وركفلو في فريق نموذجي"
      }
    ],
    "note": "الفشل بيوصل لصاحب الشغل، مش للقناة كلها."
  },
  "problem": {
    "eyebrow": "ليه لوب ورك",
    "title": "الكرون اللي ملوش صاحب",
    "text": "سكريبت على سيرفر، وويب هوك بيفشل في السكات الساعة ٣، وشيت حد بيحدّثه بإيده لما يفتكر. ولما بيبوظ، أول إشارة بتكون عميل.",
    "items": [
      {
        "title": "صاحب لكل جوب",
        "text": "كل وركفلو باسم شخص. الفشل بيروح له هو، مع الخطوة اللي فشلت والمدخل اللي سببها."
      },
      {
        "title": "إعادة محاولة ظاهرة",
        "text": "إعادة المحاولة بتتسجل كإعادة محاولة برقم المحاولة، فتشوف الجوب المتقطّع قبل ما يبقى عطل."
      },
      {
        "title": "المدخلات والمخرجات محفوظة",
        "text": "البيانات اللي دخلت والرد اللي رجع، محفوظة ٣٠ يوم، فالتصحيح مش بيبدأ بتخمين."
      }
    ]
  },
  "features": {
    "eyebrow": "جوّه الأداة",
    "title": "بتاخد إيه في كل تشغيل",
    "items": [
      {
        "title": "سجلات على مستوى الخطوة",
        "text": "أي خطوة اشتغلت، خدت وقت قد إيه، والسطر اللي رفع الخطأ بالظبط."
      },
      {
        "title": "مواعيد وترّيجرات",
        "text": "كرون أو ويب هوك أو كيو أو يدوي، كلهم في ليستة واحدة بوقت التشغيل الجاي."
      },
      {
        "title": "تنبيهات لصاحب الشغل",
        "text": "إيميل أو سلاك أو SMS للشخص المسؤول، مع ساعات هدوء."
      },
      {
        "title": "إعادة التشغيل",
        "text": "شغّل الجوب الفاشل تاني بنفس المدخل بعد التصليح، من غير ما تكتب نفس السجلات مرتين."
      }
    ]
  },
  "steps": {
    "eyebrow": "كيف يعمل",
    "title": "استورد، عيّن، تنبّه",
    "items": [
      {
        "title": "استورد الجوبات",
        "text": "وجّه لوب ورك على الريبو أو الصق السكريبت. بيقرا المواعيد ونقطة البداية."
      },
      {
        "title": "عيّن مسؤول",
        "text": "كل وركفلو بياخد شخص وبديل. الجوبات اللي ملهاش مسؤول بتتعلم على النظرة العامة."
      },
      {
        "title": "راقب أول ليلة",
        "text": "ملخص الصبح بيسرد كل تشغيل وكل إعادة محاولة وكل فشل، مع الخطوة اللي باظت."
      }
    ]
  },
  "social": {
    "eyebrow": "فرق",
    "title": "فرق التشغيل بتقول إيه",
    "items": [
      {
        "quote": "مزامنة الفواتير كانت بتفشل كل تالت ليلة لمدة شهر. لوب ورك سمّى الخطوة في أول ملخص.",
        "name": "حازم عدلي",
        "role": "عمليات مالية، نايل ريتيل",
        "avatar": "avatar-1.jpg"
      },
      {
        "quote": "تعيين مسؤول لكل جوب أنهى الخلاف على مين بيترن عليه الساعة ٣.",
        "name": "منّة سمير",
        "role": "مديرة التشغيل، سبعة",
        "avatar": "avatar-2.jpg"
      }
    ]
  },
  "pricing": {
    "eyebrow": "الأسعار",
    "title": "بالوركفلو مش بالتشغيل",
    "subtitle": "تشغيلات بلا حدود في كل خطة. بتدفع لعدد الوركفلوز اللي شغالة.",
    "monthly": "شهري",
    "yearly": "سنوي",
    "yearlyNote": "وفّر ٢٠٪",
    "note": "الأسعار بالدولار للمساحة.",
    "popular": "أغلب الفرق بتختار دا",
    "tiers": [
      {
        "name": "بداية",
        "desc": "لحد ١٠ وركفلوز",
        "priceMonthly": "٣٩$",
        "priceYearly": "٣٧٤$",
        "period": "للمساحة",
        "features": [
          "تشغيلات بلا حدود",
          "سجلات خطوات",
          "تنبيهات المسؤول",
          "تاريخ ٧ أيام"
        ],
        "cta": "شوف سجل تشغيل"
      },
      {
        "name": "فريق",
        "desc": "لحد ٥٠ وركفلو",
        "priceMonthly": "١٢٩$",
        "priceYearly": "١٬٢٣٨$",
        "period": "للمساحة",
        "features": [
          "كل حاجة في بداية",
          "تاريخ ٣٠ يوم",
          "إعادة تشغيل",
          "ساعات هدوء"
        ],
        "cta": "ابدأ التجربة"
      },
      {
        "name": "منصة",
        "desc": "وركفلوز بلا حدود",
        "priceMonthly": "٣٤٠$",
        "priceYearly": "٣٬٢٦٤$",
        "period": "للمساحة",
        "features": [
          "SSO",
          "سجل تدقيق",
          "رَنَر خاص",
          "دعم باسم"
        ],
        "cta": "كلّمنا"
      }
    ]
  },
  "faq": {
    "eyebrow": "أسئلة شائعة",
    "title": "قبل ما تستورد",
    "items": [
      {
        "q": "الجوبات بتشتغل فين؟",
        "a": "على رَنَر مشترك افتراضيًا، أو على جهازك بتركيب وكيل. مفيش حاجة بتخرج من شبكتك في الحالة التانية."
      },
      {
        "q": "لو جوب خد وقت طويل؟",
        "a": "المهلة لكل وركفلو، والتشغيل اللي يعديها بيتعلّم مع الخطوة اللي كان فيها."
      },
      {
        "q": "ينفع نسيب الكرون بتاعنا؟",
        "a": "أيوه. لوب ورك يقدر يراقب الجدولة الموجودة ويجمع السجلات بس، بدون ما ياخد التشغيل."
      }
    ]
  },
  "final": {
    "title": "شوف الليلة اللي فاتت في صفحة",
    "text": "استورد وركفلو واقرا ملخص الصبح بكرة.",
    "cta": "شوف سجل تشغيل",
    "note": "أول ١٠ وركفلوز مجانًا · بدون كارت",
    "photoAlt": "ملخص صباحي على مكتب"
  },
  "form": {
    "label": "إيميل الشغل",
    "placeholder": "you@company.com",
    "button": "شوف سجل تشغيل",
    "errorRequired": "اكتب إيميل شغلك عشان تشوف سجل تجريبي.",
    "errorEmail": "العنوان دا مش مظبوط. راجعه وحاول تاني.",
    "success": "شكرًا. سجل التشغيل التجريبي في السكة.",
    "privacyNote": "بنستخدم إيميلك لبعت السجل التجريبي بس."
  },
  "footer": {
    "tagline": "شغّل أتمتتك الداخلية وشوف سطر لكل تشغيل، بالخطوة اللي باظت.",
    "product": "المنتج",
    "company": "الشركة",
    "privacy": "سياسة الخصوصية",
    "terms": "شروط الخدمة",
    "rights": "كل الحقوق محفوظة.",
    "privacyText": "دا إشعار خصوصية تجريبي. لوب ورك بيحفظ سجلات التشغيل ٣٠ يوم ومش بيكتب بيانات الدخول فيها.",
    "termsText": "دا إشعار شروط تجريبي. المساحات بتتحسب شهري أو سنوي وبتتلغي في أي وقت."
  },
  "cookie": {
    "text": "بنستخدم الكوكيز نخليك مسجّل دخول ونفتكر لغتك.",
    "accept": "موافق",
    "decline": "رفض"
  },
  "misc": {
    "demo": "تشغيلات تجريبية",
    "backTop": "لأعلى الصفحة"
  }
} as const
export type Lang = 'en' | 'ar'
export const dicts: Record<Lang, unknown> = { en, ar }
export function getText(dict: unknown, path: string): string {
  const parts = path.split('.')
  let cur: unknown = dict
  for (const p of parts) {
    if (cur && typeof cur === 'object' && p in (cur as Record<string, unknown>)) cur = (cur as Record<string, unknown>)[p]
    else return path
  }
  return typeof cur === 'string' ? cur : path
}
export function getList<T = unknown>(dict: unknown, path: string): T[] {
  const parts = path.split('.')
  let cur: unknown = dict
  for (const p of parts) {
    if (cur && typeof cur === 'object' && p in (cur as Record<string, unknown>)) cur = (cur as Record<string, unknown>)[p]
    else return []
  }
  return Array.isArray(cur) ? (cur as T[]) : []
}
export function loadLang(storageKey: string): Lang {
  try { const v = localStorage.getItem(storageKey); return v === 'ar' ? 'ar' : 'en' } catch { return 'en' }
}
export function saveLang(storageKey: string, lang: Lang): void {
  try { localStorage.setItem(storageKey, lang) } catch { /* storage unavailable */ }
}

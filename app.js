(() => {
  "use strict";
  const translations = {
    ar: {
      brand:"عبدالكريم بصل", official:"الموقع الرسمي", language:"اللغة",
      nav_home:"الرئيسية",nav_about:"نبذة عني",nav_content:"المحتوى",nav_social:"منصاتي",nav_contact:"تواصل",
      eyebrow:"أهلاً وسهلاً بكم",hero_title:"الكلمة الطيبة<br><em>أثرٌ يبقى</em>",
      hero_text:"مساحة تجمع رسائل هادفة، وتذكيرات نافعة، ومحتوى قريب من القلب.",
      explore:"اكتشف المحتوى",more_about:"تعرّف عليّ",hero_note:"رسالة طيبة قد تصنع فرقاً كبيراً.",
      signature:"عبدالكريم بصل · المنصة الرسمية",strip:"محتوى هادف • كلمة طيبة • أثر إيجابي",
      about_kicker:"من أنا",about_title:"أهتمّ بأن تصل <em>الفكرة بصدق.</em>",
      about_text:"أنا عبدالكريم بصل، صانع محتوى أشارك من خلال منصاتي مقاطع ورسائل وتذكيرات هادفة، وأسعى إلى نشر الكلمة الطيبة والمعلومة النافعة بأسلوب واضح وقريب من القلب.",
      content_kicker:"ماذا أشارك؟",content_title:"مساحات <em>للفائدة.</em>",content_intro:"اختر القسم الذي يهمّك وتابع جديد المحتوى عبر منصاتي.",
      card1_title:"تذكيرات إيمانية",card1_text:"رسائل قصيرة تذكّر بالخير وتقرّب المعنى إلى القلب.",
      card2_title:"مقاطع ورسائل",card2_text:"مقاطع مختارة وأفكار هادفة قابلة للمشاركة.",
      card3_title:"معلومة نافعة",card3_text:"محتوى يهدف إلى توضيح المعلومة ونشر الوعي.",watch:"شاهد المحتوى",
      social_kicker:"ابقَ على تواصل",social_title:"تابعني عبر <em>منصاتي.</em>",social_text:"يسعدني وجودك ومتابعتك للمحتوى الجديد.",
      contact_kicker:"كلمة أو استفسار؟",contact_title:"يسعدني <em>تواصلك.</em>",contact_text:"يمكنك مراسلتي أو الوصول إلى جميع حساباتي من خلال الروابط الرسمية.",
      contact_button:"كل روابط التواصل",copyright:"© 2026 عبدالكريم بصل. جميع الحقوق محفوظة.",back_top:"العودة للأعلى ↑"
    },
    de: {
      brand:"Abdlkarim Bassal",official:"Offizielle Website",language:"Sprache",
      nav_home:"Startseite",nav_about:"Über mich",nav_content:"Inhalte",nav_social:"Social Media",nav_contact:"Kontakt",
      eyebrow:"Herzlich willkommen",hero_title:"Ein gutes Wort<br><em>bleibt in Erinnerung</em>",
      hero_text:"Ein Ort für sinnvolle Botschaften, hilfreiche Erinnerungen und Inhalte, die Menschen erreichen.",
      explore:"Inhalte entdecken",more_about:"Mehr über mich",hero_note:"Ein gutes Wort kann viel bewirken.",
      signature:"Abdlkarim Bassal · Offizielle Plattform",strip:"Sinnvolle Inhalte • Gute Worte • Positive Wirkung",
      about_kicker:"Über mich",about_title:"Mir ist wichtig, dass <em>die Botschaft ehrlich ankommt.</em>",
      about_text:"Ich bin Abdlkarim Bassal. Auf meinen Plattformen teile ich Videos, Botschaften und hilfreiche Erinnerungen. Mein Ziel ist es, gute Worte und nützliche Informationen klar und nahbar zu vermitteln.",
      content_kicker:"Was teile ich?",content_title:"Inhalte mit <em>Mehrwert.</em>",content_intro:"Wähle einen Bereich und entdecke neue Inhalte auf meinen Plattformen.",
      card1_title:"Inspirierende Erinnerungen",card1_text:"Kurze Botschaften, die an das Gute erinnern und zum Nachdenken anregen.",
      card2_title:"Videos und Botschaften",card2_text:"Ausgewählte Clips und sinnvolle Gedanken zum Teilen.",
      card3_title:"Nützliche Informationen",card3_text:"Inhalte, die Wissen verständlich machen und Bewusstsein fördern.",watch:"Inhalte ansehen",
      social_kicker:"Bleib in Kontakt",social_title:"Folge mir auf <em>meinen Kanälen.</em>",social_text:"Ich freue mich über deinen Besuch und deine Unterstützung.",
      contact_kicker:"Eine Nachricht oder Frage?",contact_title:"Ich freue mich auf <em>deine Nachricht.</em>",contact_text:"Schreib mir oder finde alle meine Profile über die offiziellen Links.",
      contact_button:"Alle Kontaktlinks",copyright:"© 2026 Abdlkarim Bassal. Alle Rechte vorbehalten.",back_top:"Nach oben ↑"
    },
    en: {
      brand:"Abdlkarim Bassal",official:"Official Website",language:"Language",
      nav_home:"Home",nav_about:"About",nav_content:"Content",nav_social:"Social",nav_contact:"Contact",
      eyebrow:"Welcome",hero_title:"A kind word<br><em>leaves a lasting أثر</em>",
      hero_text:"A space for meaningful messages, helpful reminders, and content that speaks to the heart.",
      explore:"Explore content",more_about:"About me",hero_note:"A kind word can make a real difference.",
      signature:"Abdlkarim Bassal · Official Platform",strip:"Meaningful content • Kind words • Positive impact",
      about_kicker:"Who I am",about_title:"I believe in sharing <em>ideas with sincerity.</em>",
      about_text:"I’m Abdlkarim Bassal, a content creator sharing videos, messages, and thoughtful reminders across my platforms. My aim is to spread kind words and useful information in a clear, approachable way.",
      content_kicker:"What I share",content_title:"Content with <em>purpose.</em>",content_intro:"Choose a topic and follow new content across my platforms.",
      card1_title:"Faith reminders",card1_text:"Short messages that encourage goodness and reflection.",
      card2_title:"Videos and messages",card2_text:"Selected clips and meaningful ideas worth sharing.",
      card3_title:"Useful knowledge",card3_text:"Content designed to explain information and raise awareness.",watch:"Watch content",
      social_kicker:"Stay connected",social_title:"Follow me on <em>social media.</em>",social_text:"Thank you for visiting and following my new content.",
      contact_kicker:"A message or a question?",contact_title:"I’d love to <em>hear from you.</em>",contact_text:"Send me a message or find all my profiles through the official links.",
      contact_button:"All social links",copyright:"© 2026 Abdlkarim Bassal. All rights reserved.",back_top:"Back to top ↑"
    }
  };
  const $ = (id) => document.getElementById(id);
  const menu = $("mobileMenu"), backdrop = $("mobileBackdrop"), toggle = $("menuToggle");
  function closeMenu() {
    menu.classList.remove("open"); backdrop.classList.remove("open");
    menu.setAttribute("aria-hidden","true"); toggle.setAttribute("aria-expanded","false");
    document.body.classList.remove("menu-open");
  }
  function openMenu() {
    menu.classList.add("open"); backdrop.classList.add("open");
    menu.setAttribute("aria-hidden","false"); toggle.setAttribute("aria-expanded","true");
    document.body.classList.add("menu-open");
  }
  toggle.addEventListener("click", () => menu.classList.contains("open") ? closeMenu() : openMenu());
  $("menuClose").addEventListener("click", closeMenu);
  backdrop.addEventListener("click", closeMenu);
  menu.querySelectorAll('a[href^="#"]').forEach(a => a.addEventListener("click", closeMenu));
  document.addEventListener("keydown", e => { if(e.key === "Escape") closeMenu(); });

  function applyLanguage(lang) {
    if (!translations[lang]) lang = "ar";
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
    document.querySelectorAll("[data-i18n]").forEach(el => {
      const key = el.getAttribute("data-i18n");
      if (translations[lang][key] !== undefined) el.innerHTML = translations[lang][key];
    });
    $("languageSelect").value = lang;
    $("mobileLanguageSelect").value = lang;
    try { localStorage.setItem("abdlkarim-language", lang); } catch (_) {}
    closeMenu();
  }
  $("languageSelect").addEventListener("change", e => applyLanguage(e.target.value));
  $("mobileLanguageSelect").addEventListener("change", e => applyLanguage(e.target.value));
  let saved = "ar";
  try { saved = localStorage.getItem("abdlkarim-language") || "ar"; } catch (_) {}
  applyLanguage(saved);
})();
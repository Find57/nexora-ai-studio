
/* =========================================
   NEXORA AI STUDIO
   MULTI-LANGUAGE + MOBILE NAVIGATION
========================================= */

document.addEventListener("DOMContentLoaded", () => {

  // =========================================
  // TRANSLATIONS
  // =========================================

  const translations = {

    en: {
      welcomeTitle: "WELCOME<br>TO THE FUTURE.",
      welcomeDescription: "Select your language to enter AI Studio.",

      home: "Home",
      studio: "AI Studio",
      features: "Features",
      pricing: "Pricing",
      startCreating: "Start Creating ↗",

      heroEyebrow: "✦ THE FUTURE OF CREATION",
      heroTitle: "Imagine Beyond.",
      heroSubtitle: "Create Anything.",
      heroDescription: "Transform your imagination into cinematic AI images and videos. One creative studio. Unlimited possibilities.",
      exploreStudio: "Explore AI Studio ↗",
      discoverMore: "Discover More",
      heroNote: "✦ IMAGE GENERATION · AI VIDEO · CINEMATIC STUDIO",

      studioEyebrow: "YOUR CREATIVE SPACE",
      studioTitle: "Welcome to AI Studio",
      studioDescription: "Choose your creative starting point.",

      imageTitle: "AI Image Generator",
      imageDescription: "Turn written ideas into beautiful AI visuals.",
      imageLink: "Explore Generator ↗",

      videoTitle: "Script to Video",
      videoDescription: "Transform scripts into cinematic AI videos.",
      videoLink: "Create Video ↗",

      animateTitle: "Picture to Video",
      animateDescription: "Bring your still images to life with motion.",
      animateLink: "Animate Image ↗",

      featuresEyebrow: "CREATIVE POSSIBILITIES",
      featuresTitle: "Everything Starts With An Idea.",
      featureOne: "01 — Cinematic Scene Creation",
      featureTwo: "02 — Background Customization",
      featureThree: "03 — Music & Sound Effects",
      featureFour: "04 — Creative Styles & Motion",

      pricingEyebrow: "SIMPLE SUBSCRIPTIONS",
      pricingTitle: "Choose Your Creative Plan.",
      basicPlan: "Basic",
      basicDescription: "For individual creators.",
      businessPlan: "Business",
      businessDescription: "For growing creative teams.",
      proPlan: "Pro",
      proDescription: "For advanced creators.",

      footerTagline: "Imagine It. Create It. Experience It.",
      copyright: "© 2026 Nexora AI Studio. All rights reserved."
    },


    ur: {
      welcomeTitle: "خوش آمدید<br>مستقبل کی دنیا میں۔",
      welcomeDescription: "AI Studio میں داخل ہونے کے لیے اپنی زبان منتخب کریں۔",

      home: "ہوم",
      studio: "اے آئی اسٹوڈیو",
      features: "خصوصیات",
      pricing: "قیمتیں",
      startCreating: "تخلیق شروع کریں ↗",

      heroEyebrow: "✦ تخلیق کا مستقبل",
      heroTitle: "تصور کی نئی حدیں۔",
      heroSubtitle: "کچھ بھی تخلیق کریں۔",
      heroDescription: "اپنے خیالات کو شاندار AI تصاویر اور ویڈیوز میں تبدیل کریں۔ ایک تخلیقی اسٹوڈیو، بے شمار امکانات۔",
      exploreStudio: "AI اسٹوڈیو دیکھیں ↗",
      discoverMore: "مزید جانیں",
      heroNote: "✦ تصویر سازی · AI ویڈیو · سنیماٹک اسٹوڈیو",

      studioEyebrow: "آپ کی تخلیقی دنیا",
      studioTitle: "AI اسٹوڈیو میں خوش آمدید",
      studioDescription: "اپنی تخلیق کا آغاز منتخب کریں۔",

      imageTitle: "AI امیج جنریٹر",
      imageDescription: "تحریری خیالات کو خوبصورت AI تصاویر میں بدلیں۔",
      imageLink: "امیج جنریٹر دیکھیں ↗",

      videoTitle: "اسکرپٹ سے ویڈیو",
      videoDescription: "اپنی اسکرپٹس کو سنیماٹک AI ویڈیوز میں تبدیل کریں۔",
      videoLink: "ویڈیو بنائیں ↗",

      animateTitle: "تصویر سے ویڈیو",
      animateDescription: "اپنی ساکن تصاویر میں حرکت پیدا کریں۔",
      animateLink: "تصویر متحرک کریں ↗",

      featuresEyebrow: "تخلیقی امکانات",
      featuresTitle: "ہر چیز ایک خیال سے شروع ہوتی ہے۔",
      featureOne: "01 — سنیماٹک مناظر کی تخلیق",
      featureTwo: "02 — پس منظر میں تبدیلی",
      featureThree: "03 — موسیقی اور صوتی اثرات",
      featureFour: "04 — تخلیقی انداز اور حرکت",

      pricingEyebrow: "آسان سبسکرپشن پلانز",
      pricingTitle: "اپنا تخلیقی پلان منتخب کریں۔",
      basicPlan: "بیسک",
      basicDescription: "انفرادی تخلیق کاروں کے لیے۔",
      businessPlan: "بزنس",
      businessDescription: "ترقی کرتی تخلیقی ٹیموں کے لیے۔",
      proPlan: "پرو",
      proDescription: "ماہر تخلیق کاروں کے لیے۔",

      footerTagline: "تصور کریں۔ تخلیق کریں۔ تجربہ کریں۔",
      copyright: "© 2026 Nexora AI Studio۔ جملہ حقوق محفوظ ہیں۔"
    },


    zh: {
      welcomeTitle: "欢迎来到<br>未来世界。",
      welcomeDescription: "请选择您的语言，进入 AI 创作工作室。",

      home: "首页",
      studio: "AI 工作室",
      features: "功能",
      pricing: "价格",
      startCreating: "开始创作 ↗",

      heroEyebrow: "✦ 创作的未来",
      heroTitle: "突破想象。",
      heroSubtitle: "创造无限可能。",
      heroDescription: "将您的想象力转化为电影级 AI 图像和视频。一个创意工作室，无限可能。",
      exploreStudio: "探索 AI 工作室 ↗",
      discoverMore: "了解更多",
      heroNote: "✦ 图像生成 · AI 视频 · 电影级工作室",

      studioEyebrow: "您的创意空间",
      studioTitle: "欢迎来到 AI 工作室",
      studioDescription: "选择您的创作起点。",

      imageTitle: "AI 图像生成器",
      imageDescription: "将文字创意转化为精美的 AI 图像。",
      imageLink: "探索图像生成器 ↗",

      videoTitle: "脚本转视频",
      videoDescription: "将脚本转化为电影级 AI 视频。",
      videoLink: "创建视频 ↗",

      animateTitle: "图片转视频",
      animateDescription: "让静态图片动起来，赋予画面生命。",
      animateLink: "制作动态图片 ↗",

      featuresEyebrow: "创意无限可能",
      featuresTitle: "一切都始于一个想法。",
      featureOne: "01 — 电影场景创作",
      featureTwo: "02 — 背景自定义",
      featureThree: "03 — 音乐与音效",
      featureFour: "04 — 创意风格与动态效果",

      pricingEyebrow: "简单订阅方案",
      pricingTitle: "选择您的创作计划。",
      basicPlan: "基础版",
      basicDescription: "适合个人创作者。",
      businessPlan: "商业版",
      businessDescription: "适合成长中的创意团队。",
      proPlan: "专业版",
      proDescription: "适合高级创作者。",

      footerTagline: "想象它。创造它。体验它。",
      copyright: "© 2026 Nexora AI Studio。保留所有权利。"
    }

  };


  // =========================================
  // APPLY LANGUAGE
  // =========================================

  function applyLanguage(language) {

    const selected = translations[language] || translations.en;

    document.documentElement.lang = language;
    document.documentElement.dir = language === "ur" ? "rtl" : "ltr";

    document.querySelectorAll("[data-i18n]").forEach((element) => {

      const key = element.dataset.i18n;

      if (selected[key] !== undefined) {
        element.innerHTML = selected[key];
      }

    });

  }


  // =========================================
  // LANGUAGE POPUP
  // =========================================

  const languageOverlay = document.getElementById("languageOverlay");

  const languageButtons = document.querySelectorAll(".language-option");

  const savedLanguage = localStorage.getItem("nexoraLanguage");

  if (savedLanguage && translations[savedLanguage]) {

    applyLanguage(savedLanguage);

    if (languageOverlay) {
      languageOverlay.style.display = "none";
    }

  } else {

    applyLanguage("en");

  }


  languageButtons.forEach((button) => {

    button.addEventListener("click", () => {

      const selectedLanguage = button.dataset.language;

      if (!translations[selectedLanguage]) return;

      localStorage.setItem("nexoraLanguage", selectedLanguage);

      applyLanguage(selectedLanguage);

      if (languageOverlay) {

        languageOverlay.style.opacity = "0";
        languageOverlay.style.transition = "opacity 0.3s ease";

        setTimeout(() => {
          languageOverlay.style.display = "none";
        }, 300);

      }

    });

  });


  // =========================================
  // MOBILE NAVIGATION
  // =========================================

  const menuBtn = document.getElementById("menuBtn");
  const navigation = document.getElementById("navigation");

  if (menuBtn && navigation) {

    menuBtn.setAttribute("aria-expanded", "false");

    menuBtn.addEventListener("click", () => {

      navigation.classList.toggle("active");

      const isOpen = navigation.classList.contains("active");

      menuBtn.setAttribute("aria-expanded", String(isOpen));
      menuBtn.textContent = isOpen ? "✕" : "☰";

    });

    navigation.querySelectorAll("a").forEach((link) => {

      link.addEventListener("click", () => {

        navigation.classList.remove("active");

        menuBtn.setAttribute("aria-expanded", "false");
        menuBtn.textContent = "☰";

      });

    });

  }

});

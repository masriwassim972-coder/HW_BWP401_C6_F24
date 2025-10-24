const langFlag = document.getElementById("lang-flag");
  const langLabel = document.getElementById("lang-label");

  // جميع النصوص القابلة للترجمة
  const translations = {
    ar: {
      events: "الفعاليات",
      about: "حول",
      contact: "اتصل بنا",
      title: "مرحبًا بكم في دليل دمشق",
      language: "العربية"
    },
    en: {
      events: "Events",
      about: "About",
      contact: "Contact",
      title: "Welcome to Damascus Guide",
      language: "English"
    }
  };

  // الحالة الحالية
  let currentLang = localStorage.getItem("lang") || "ar";

  function setLanguage(lang) {
    const t = translations[lang];

    // غيّر نصوص الـ Navbar
    document.querySelectorAll(".nav-item a")[0].textContent = t.events;
    document.querySelectorAll(".nav-item a")[1].textContent = t.about;
    document.querySelectorAll(".nav-item a")[2].textContent = t.contact;

    // غيّر عنوان الصفحة (إن وجد عنصر العنوان)
    const pageTitle = document.querySelector(".page-title, h1, h2");
    if (pageTitle) pageTitle.textContent = t.title;

    // غيّر العلم والوسم
    langFlag.src = lang === "ar" ? "assets/img/saudi.svg" : "assets/img/usa.svg";
    langLabel.textContent = t.language;

    // احفظ اللغة في Local Storage
    localStorage.setItem("lang", lang);
  }

  // عند النقر على العلم أو النص
  langFlag.addEventListener("click", toggleLang);
  langLabel.addEventListener("click", toggleLang);

  function toggleLang() {
    currentLang = currentLang === "ar" ? "en" : "ar";
    setLanguage(currentLang);
  }

  // تحميل اللغة المخزّنة مسبقًا
  setLanguage(currentLang);
document.addEventListener("DOMContentLoaded", () => {
  const themeToggle = document.getElementById("theme-toggle");
  const savedTheme = localStorage.getItem("theme");

  // تطبيق الحالة المحفوظة
  if (savedTheme === "dark") {
    document.body.classList.add("dark-mode");
  }

  // الزر موجود فقط في الصفحة الرئيسية
  if (themeToggle) {
    if (savedTheme === "dark") {
      themeToggle.textContent = "☀️";
    }

    themeToggle.addEventListener("click", () => {
      document.body.classList.toggle("dark-mode");
      const isDark = document.body.classList.contains("dark-mode");
      themeToggle.textContent = isDark ? "☀️" : "🌙";
      localStorage.setItem("theme", isDark ? "dark" : "light");
    });
  }
});

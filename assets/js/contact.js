document.getElementById("contactForm").addEventListener("submit", function(e) {
  e.preventDefault();

  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const message = document.getElementById("message").value.trim();
  const alertPlaceholder = document.getElementById("alert-placeholder");

  // التحقق من الحقول
  if (!name || !email || !message) {
    showAlert("جميع الحقول مطلوبة!", "danger");
    return;
  }

  // التحقق من صيغة البريد الإلكتروني
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailPattern.test(email)) {
    showAlert("البريد الإلكتروني غير صالح!", "danger");
    return;
  }

  // محاكاة إرسال النموذج
  showAlert("تم إرسال رسالتك بنجاح!", "success");
  document.getElementById("contactForm").reset();
});

// دالة لإظهار التنبيهات
function showAlert(message, type) {
  const alertPlaceholder = document.getElementById("alert-placeholder");
  alertPlaceholder.innerHTML = `
    <div class="alert alert-${type} alert-dismissible fade show" role="alert">
      ${message}
      <button type="button" class="btn-close" data-bs-dismiss="alert" aria-label="Close"></button>
    </div>`;
}

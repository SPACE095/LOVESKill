document.getElementById("signupForm")?.addEventListener("submit", function(e) {
  e.preventDefault();
  const email = document.getElementById("signupEmail").value;
  const password = document.getElementById("signupPassword").value;

  // حفظ الحساب في LocalStorage
  localStorage.setItem("userEmail", email);
  localStorage.setItem("userPassword", password);

  alert("تم إنشاء الحساب بنجاح!");

  // 🔹 تحويل المستخدم لصفحة تسجيل الدخول
  window.location.href = "the_main_page.html"; // أو index.html حسب اسم صفحتك
localStorage.setItem("loggedIn", "true"); // علشان يبقى مسجل دخول

});

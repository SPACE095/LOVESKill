document.getElementById("loginForm")?.addEventListener("submit", function(e) {
  e.preventDefault(); // يمنع الصفحة من إعادة التحميل
  const email = document.getElementById("loginEmail").value;
  const password = document.getElementById("loginPassword").value;

  // استدعاء البيانات المخزنة
  const storedEmail = localStorage.getItem("userEmail");
  const storedPassword = localStorage.getItem("userPassword");

  if(email === storedEmail && password === storedPassword){
    // المستخدم دخل بيانات صحيحة
    localStorage.setItem("loggedIn", "true"); // حفظ حالة تسجيل الدخول

    // 🔹 هذا هو السطر المهم:
    window.location.href = "the_main_page.html"; // هنا حدد اسم الصفحة اللي عايز يروح لها
  } else {
    alert("البريد الإلكتروني أو كلمة المرور غير صحيحة!");
  }
});

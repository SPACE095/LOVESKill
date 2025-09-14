// ==== حماية الصفحات ====
const body = document.body;
if(body.classList.contains("protected")){
  if(localStorage.getItem("loggedIn") !== "true"){
    window.location.href = "login.html";
  }
}

// ==== الوضع الداكن/الفاتح على كل الصفحات ====
const savedTheme = localStorage.getItem("theme") || "light";
body.classList.remove("light-mode", "dark-mode");
body.classList.add(savedTheme === "dark" ? "dark-mode" : "light-mode");

// ==== تخزين اللون الأساسي ====
const savedColor = localStorage.getItem("primaryColor") || "#8e6fff";

// تحديث ألوان العناصر اللي تستخدم primaryColor
document.documentElement.style.setProperty("--primary-color", savedColor);

// ==== أزرار تبديل الوضع ====
document.querySelectorAll("#toggleTheme").forEach(btn => {
  btn.addEventListener("click", () => {
    if(body.classList.contains("dark-mode")){
      body.classList.remove("dark-mode");
      body.classList.add("light-mode");
      localStorage.setItem("theme", "light");
    } else {
      body.classList.remove("light-mode");
      body.classList.add("dark-mode");
      localStorage.setItem("theme", "dark");
    }
  });
});

// ==== أزرار تسجيل الخروج ====
document.querySelectorAll("#logoutBtn").forEach(btn => {
  btn.addEventListener("click", () => {
    localStorage.removeItem("loggedIn");
    window.location.href = "login.html";
  });
});

// ==== تغيير اللون الأساسي ====
document.querySelectorAll("#changeColor").forEach(btn => {
  btn.addEventListener("click", () => {
    const color = prompt("أدخل اللون الأساسي (مثال: #ff00ff أو blue):", savedColor);
    if(color){
      document.documentElement.style.setProperty("--primary-color", color);
      localStorage.setItem("primaryColor", color);
    }
  });
});

// ==== إعادة تعيين الوضع ====
document.querySelectorAll("#resetTheme").forEach(btn => {
  btn.addEventListener("click", () => {
    body.classList.remove("dark-mode");
    body.classList.add("light-mode");
    localStorage.setItem("theme", "light");
  });
});

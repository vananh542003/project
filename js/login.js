
const loginForm = document.querySelector("#loginForm");
const emailInput = document.querySelector("#email");
const passwordInput = document.querySelector("#password");

// Lắng nghe 
loginForm.addEventListener("submit", function (event) {
  event.preventDefault(); // chặn reload trang

  const email = emailInput.value.trim();
  const password = passwordInput.value.trim();

  // Valida
  if (!email) {
    alert("Email không được để trống");
    emailInput.focus();
    return;
  }

  if (!password) {
    alert("Mật khẩu không được để trống");
    passwordInput.focus();
    return;
  }

  // ĐĂNG NHẬP ok
 
  alert("Đăng nhập thành công");

  // CHUYỂN TRANG
  window.location.href = "../pages/dashboard.html";


});

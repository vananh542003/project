const registerForm = document.getElementById("registerForm");
const fullNameInput = document.getElementById("fullName");
const emailInput = document.getElementById("email");
const nameInput = document.getElementById("name");
const passwordInput = document.getElementById("password");
const confirmPasswordInput = document.getElementById("confirmPassword");

registerForm.addEventListener("submit", function (event) {
  event.preventDefault(); // ngăn load trang

 /let hasError = false;hasError
  const fullName = fullNameInput.value.trim();
  const name = nameInput.value.trim();
  const email = emailInput.value.trim();
  const password = passwordInput.value.trim();
  const confirmPassword = confirmPasswordInput.value.trim();

  if (!fullName) {
    alert("Họ và tên đệm không được để trống");
    hasError = true;
  }

  if (!name) {
    alert("Tên không được để trống");
    hasError = true;
  }

  if (!email) {
    alert("Email không được để trống");
    hasError = true;
  } else if (!email.endsWith("@gmail.com")) {
    alert("Email phải có đuôi : @gmail.com");
    hasError = true;
  }

  if (!password) {
    alert("Mật khẩu không được để trống");
    hasError = true;
  }

  if (!confirmPassword) {
    alert("Xác nhận mật khẩu không được để trống");
    hasError = true;
  }

  if (password && confirmPassword && password !== confirmPassword) {
    alert("Mật khẩu xác nhận không khớp");
    hasError = true;
  }

  if (hasError) return;

  alert("Đăng ký thành công ");
  // CHUYỂN TRANG
  window.location.href = "../pages/login.html";
 


  
}); 
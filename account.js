// ================= TÀI KHOẢN DÙNG CHUNG =================

document.addEventListener("DOMContentLoaded", function () {
  const savedUser = localStorage.getItem("thaiCucUser");

  let user = null;

  try {
    user = savedUser ? JSON.parse(savedUser) : null;
  } catch (error) {
    localStorage.removeItem("thaiCucUser");
  }

  // Hiển thị tên tài khoản
  document.querySelectorAll("[data-user-name]").forEach(function (element) {
    element.textContent = user ? user.username : "Vô Danh Đạo Hữu";
  });

  // Ẩn hoặc hiện nút đăng nhập
  document.querySelectorAll("[data-auth-trigger], [data-auth-link]").forEach(function (element) {
    element.classList.toggle("hidden", !!user);

    if (!user && element.tagName === "A") {
      element.href = "auth.html?mode=login";
    }
  });

  // Hiện nút đăng xuất khi đã đăng nhập
  document.querySelectorAll("[data-logout]").forEach(function (button) {
    button.classList.toggle("hidden", !user);

    button.addEventListener("click", function () {
      localStorage.removeItem("thaiCucUser");
      window.location.href = "index.html";
    });
  });
});
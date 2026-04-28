function login() {
  const username = document.getElementById("username").value.trim();
  const password = document.getElementById("password").value;
  const errorEl = document.getElementById("login-error");

  errorEl.innerText = "";

  if (!username || !password) {
    errorEl.innerText = "Please fill in all fields.";
    return;
  }

  const user = { username, password };
  localStorage.setItem("user", JSON.stringify(user));

  const btn = document.querySelector(".login-btn");
  btn.innerText = "Signing in...";
  btn.disabled = true;

  setTimeout(() => {
    window.location.href = "index.html";
  }, 800);
}

document.addEventListener("keydown", e => {
  if (e.key === "Enter") login();
});

const API = "https://db-practica04.onrender.com"; 
let userId = null;

function toggleForm() {
  document.getElementById("loginCard").classList.toggle("hidden");
  document.getElementById("registerCard").classList.toggle("hidden");
}

async function register() {
  const name = document.getElementById("regName").value;
  const email = document.getElementById("regEmail").value;
  const password = document.getElementById("regPass").value;

  const res = await fetch(`${API}/users/register`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ name, email, password })
  });

  if (res.ok) {
    Swal.fire({
      text: "Usuario registrado con éxito!",
      icon: "success"
    });
    toggleForm(); 
  } else {
    const error = await res.json();
    Swal.fire({
      text: error.message || "Oops... Algo ha salido mal, intenta de nuevo.",
      icon: "error"
    });
  }
}

async function login() {
  const email = document.getElementById("logEmail").value;
  const password = document.getElementById("logPass").value;

  const res = await fetch(`${API}/users/login`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ email, password })
  });

  const data = await res.json();

  if (res.ok) {
  userId = data.user.id;
  localStorage.setItem("userId", userId); // << guardar
  Swal.fire({
    text: "Bienvenido " + data.user.name + " 🎉",
    icon: "success"
  }).then(() => {
    window.location.href = "dashboard.html"; // redirigir
  });
} else {
    Swal.fire({
      text: data.error || "Credenciales inválidas",
      icon: "error"
    });
  }
}

const API = "https://db-practica04.onrender.com";
const userId = localStorage.getItem("userId");

if (!userId) {
  Swal.fire({ text: "No has iniciado sesión", icon: "error" })
    .then(() => window.location.href = "index.html");
}

// Cargar tareas
// Cargar tareas en tabla
async function loadTasks() {
  const res = await fetch(`${API}/tasks/${userId}`);
  const tasks = await res.json();

  const taskList = document.getElementById("taskList");
  taskList.innerHTML = "";

  if (tasks.length === 0) {
    taskList.innerHTML = `
      <tr>
        <td colspan="5" style="text-align:center; color:#666;">
          No tienes tareas. ¡Crea la primera!
        </td>
      </tr>
    `;
    return;
  }

  tasks.forEach((task, index) => {
    const tr = document.createElement("tr");
    tr.innerHTML = `
      <td>${index + 1}</td>
      <td>${task.title}</td>
      <td>${task.description || "-"}</td>
      <td>
        <span class="status ${task.status}">
          ${task.status === "done" ? "Hecha" : task.status}
        </span>
      </td>
      <td>
        <button class="btn-icon" ${task.status === "done" ? "disabled" : ""}
          onclick="advanceTask(${task.id})"> Avanzar</button>
      </td>
    `;
    taskList.appendChild(tr);
  });
}


// Crear una tarea nueva
async function createTask() {
  const title = document.getElementById("taskTitle").value.trim();
  const description = document.getElementById("taskDesc").value.trim();

  if (!title) {
    return Swal.fire({ text: "El título es obligatorio", icon: "warning" });
  }

  const res = await fetch(`${API}/tasks`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ user_id: userId, title, description })
  });

  if (res.ok) {
    Swal.fire({ text: "Tarea creada!", icon: "success" });
    document.getElementById("taskTitle").value = "";
    document.getElementById("taskDesc").value = "";
    loadTasks();
  } else {
    Swal.fire({ text: "Error al crear la tarea", icon: "error" });
  }
}

// Avanzar en el flujo de la tarea
async function advanceTask(taskId) {
  const res = await fetch(`${API}/tasks/${taskId}/status`, {
    method: "PUT"
  });

  if (res.ok) {
    Swal.fire({ text: "Tarea actualizada!", icon: "success" });
    loadTasks();
  } else {
    const error = await res.json();
    Swal.fire({ text: error.error || "Error al avanzar la tarea", icon: "error" });
  }
}


loadTasks();
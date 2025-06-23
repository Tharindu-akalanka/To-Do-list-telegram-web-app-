let tg = window.Telegram.WebApp;
tg.expand(); // Expand full view

function addTask() {
  const input = document.getElementById("taskInput");
  const taskText = input.value.trim();
  if (!taskText) return;

  const li = document.createElement("li");
  li.innerHTML = `
    <span>${taskText}</span>
    <button onclick="removeTask(this)">❌</button>
  `;
  li.onclick = () => {
    li.classList.toggle("done");
  };
  document.getElementById("taskList").appendChild(li);
  input.value = "";
}

function removeTask(btn) {
  btn.parentElement.remove();
}

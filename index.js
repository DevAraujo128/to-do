// Seleção dos elementos do DOM
const todo = {
  input: document.querySelector(".input-task"),
  btnAdd: document.querySelector(".btn-add-task"),
  listTask: document.querySelector(".list-task"),
};

// Array para armazenar as tarefas
let myList = [];

// Função para adicionar nova tarefa
function addNewTask() {
  // Validar se o input está vazio
  if (!todo.input.value.trim()) {
    alert("Por favor, preencha o campo antes de adicionar uma tarefa.");
    todo.input.focus();
    return;
  }

  myList.push({
    task: todo.input.value,
    completed: false,
  });

  // Limpar o input
  todo.input.value = "";

  showTasks();
}

// Função para exibir as tarefas
function showTasks() {
  let newTask = "";

  // Percorrer o array de tarefas e criar os elementos HTML
  myList.forEach((item, index) => {
    newTask =
      newTask +
      `
        <li class="task ${item.completed && "done"} ">
            <p class="task-text">${item.task}</p>
            <div class="task-icons">
                <i class="fa-solid fa-trash" onclick="deleteTask(${index})"></i>
                <i class="fa-solid fa-check" onclick="completeTask(${index})"></i>
            </div>
        </li>
      `;
  });
  todo.listTask.innerHTML = newTask;

  localStorage.setItem("list", JSON.stringify(myList));
}

function completeTask(index) {
  myList[index].completed = !myList[index].completed;

  showTasks();
}

// Função para deletar tarefa
function deleteTask(index) {
  myList.splice(index, 1); // Remover a tarefa do array

  showTasks();
}

function recupLocalStorage() {
  const tasksLocalStorage = localStorage.getItem("list");

  if (tasksLocalStorage) {
    myList = JSON.parse(tasksLocalStorage);
  }

  showTasks();
}

recupLocalStorage();

todo.btnAdd.addEventListener("click", addNewTask);

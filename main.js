// <li class="task">
//   <input type="checkbox" />
//   <span>name</span>
//   <button>x</button>
// </li>;

const createInputElement = document.querySelector("#todo-input");
const createButtonElement = document.querySelector("#todo-form button");
const todoListElement = document.querySelector ("#todo-list");

createButtonElement.addEventListener("click", (event) => {
    event.preventDefault();

    const taskElement = document.createElement("li");
    todoListElement.append(taskElement);
    taskElement.setAttribute("class", "task");

    const checkboxElement = document.createElement("input");
    taskElement.append(checkboxElement);
    checkboxElement.setAttribute("type", "checkbox");

    const nameElement = document.createElement("span");
    taskElement.append(nameElement);
    nameElement.innerText = createInputElement.value;
    createInputElement.value = "";

    const deleteElement = document.createElement("button");
    taskElement.append(deleteElement);
    deleteElement.innerText = "x";

    checkboxElement.addEventListener("change", () => {
        if (checkboxElement.checked) {
            taskElement.classList.add("completed");
            alert('Задача" +nameElement.innerText+ "успешно выполнена');
        } else {
            taskElement.classList.remove("completed");
        }
    });

    deleteElement.addEventListener("click", () => {
        taskElement.remove();
    });
});
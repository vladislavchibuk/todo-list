const inputText = document.getElementById("inputText");
const addTextBtn = document.getElementById("addText");
const taskList = document.getElementById("task-list");

let taskValue = [];

addTextBtn.addEventListener("click", () => {
  const inputValue = inputText.value.trim();
  if (inputValue !== "") {
    const li = document.createElement("li");
    const button = document.createElement("button");

    button.id = "btn-close";
    li.id = "li-box";
    button.innerText = "X";

    li.textContent = inputValue;
    li.appendChild(button);
    taskList.prepend(li);

    taskValue.unshift(inputValue);

    console.log(taskValue);

    inputText.value = "";

    button.addEventListener("click", () => {
      li.remove();

      const index = taskValue.indexOf(inputValue);
      if (index > -1) taskValue.splice(index, 1);
    });
  }
});

inputText.addEventListener("keydown", (event) => {
  if (event.key === "Enter") {
    addTextBtn.click();
  }
});

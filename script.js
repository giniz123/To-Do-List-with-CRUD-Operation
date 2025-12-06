const form = document.getElementById("form");
const textInput = document.getElementById("text-input");
const msg = document.getElementsByClassName("text-input-msg")[0];
const dateInput = document.getElementById("date-input");
const textArea = document.getElementById("textarea-input");
const tasks = document.getElementById("tasks");
const add = document.getElementById("add");

form.addEventListener("submit", (e) => {
  e.preventDefault();
  formValidation();
});

const formValidation = () => {
  if (textInput.value !== "") {
    msg.innerHTML = "";
    storeData();
    displayData();

    // const modal = bootstrap.Modal.getInstance(form);
    // modal.hide();
    add.setAttribute("data-bs-dismiss", "modal");
    add.click();
    (() => {
      add.setAttribute("data-bs-dismiss", "");
    })();
    console.log(data);
  } else {
    msg.innerHTML = `<small style="color: red;">Task cannot be blank</small>`;
    add.removeAttribute("data-bs-dismiss");
  }
};

const data = {};

const storeData = () => {
  data["text"] = textInput.value;
  data["date"] = dateInput.value;
  data["description"] = textArea.value;

  console.log(data);
};

const displayData = () => {
  const { text, date, description } = data;
  tasks.innerHTML += `
   <div>
          <span>${text}</span>
          <span>${date || "N/A"}</span>
          <p>${description || "N/A"}</p>
          <div class="options">
            <span><i onClick="updateTask(this)" data-bs-toggle="modal" data-bs-target="#form" class="fa-solid fa-pen-to-square"></i></span>
            <span><i onClick="deleteTask(this)" class="fa-solid fa-trash-can"></i></span>
          </div>
        </div>
    `;
  resetForm();
};

const resetForm = () => {
  textInput.value = "";
  dateInput.value = "";
  textArea.value = "";
};

let deleteTask = (e) => {
  const removeParent = e.parentNode.parentNode.parentNode;
  removeParent.remove();
};

const updateTask = (e) => {
  const selectedTaskDescription =
    e.parentNode.parentNode.previousElementSibling.textContent;
  const selectedTaskDate =
    e.parentNode.parentNode.previousElementSibling.previousElementSibling
      .textContent;
  const selectedTasktext =
    e.parentNode.parentNode.previousElementSibling.previousElementSibling
      .previousElementSibling.textContent;

  textInput.value = selectedTasktext;
  dateInput.value = selectedTaskDate;
  textArea.value = selectedTaskDescription;

  e.parentNode.parentNode.parentNode.remove();
};

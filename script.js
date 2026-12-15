// Select Items
const filters = document.querySelector("#formask");
const input = document.querySelector("#taskField");
const form = document.querySelector("#taskAdd");
const content = document.querySelector("#content");
const trashs = document.querySelectorAll(".fa-trash");
const all = document.querySelector("#all");
const active = document.querySelector("#active");
const finished = document.querySelector("#finished");
const othersFilter = document.querySelectorAll(".filter");
const total = document.querySelector("#total");
const inProgress = document.querySelector("#inProgress");
const done = document.querySelector("#completed");
const noTask = document.querySelector("#noTask");
const dateText = document.querySelector("#date");

// variables
// let toDo = [];
// Functions
function checkEmptyInput(text) {
    if (text === "") throw new Error('Empty Input');
}
function checkLocalStoragePosition(taskAndLine) {
    const label = taskAndLine.querySelector('label');
    const backup = JSON.parse(localStorage.getItem('toDo'));
    for (let i = 0; i < backup.length; i++) {
        if (backup[i].name === label.textContent) {
            return i;
        }
    }
}
function updateTask(label, localStoragePosition) {
    const updateText = label.textContent;
    let backup = JSON.parse(localStorage.getItem('toDo'));
    backup[localStoragePosition].name = updateText.trim();
    localStorage.setItem('toDo', JSON.stringify(backup));
}

function editTask(taskAndLine) {
    // const label = taskAndLine.querySelector('label');
    // const checkTask = taskAndLine.querySelector();
    // const form = document.createElement('form');
    // const input = document.createElement('input');
    // input.value = label.textContent;
    // input.type = "text";
    // form.append(input);

    const localStoragePosition = checkLocalStoragePosition(taskAndLine);
    const label = taskAndLine.querySelector('label');
    label.contentEditable = "true";
    label.focus();

    // label.addEventListener('keyup', () => {
    //     if (label.textContent.trim().length >= 3) {
    //         // alert("The number of characters must not exceed 60");
    //         throw new Error("The number of characters must not exceed 60");
    //     }
    // });

    label.addEventListener('keydown', (e) => {
        if (e.key === 'Enter') {
            e.preventDefault();
            try {
                checkEmptyInput(label.textContent.trim());
                label.blur();
            } catch (error) {
                // alert(error.ssage);
                label.focus();
                label.contentEditable = "true";
            }
        }
    });

    label.addEventListener('blur', () => {
        label.contentEditable = "false";
        checkEmptyInput(label.textContent.trim());
        updateTask(label, localStoragePosition);
    });
}

function deleteTask(taskAndLine) {
    const position = checkLocalStoragePosition(taskAndLine);
    const backup = JSON.parse(localStorage.getItem('toDo'));
    backup.splice(position, 1);
    localStorage.setItem('toDo', JSON.stringify(backup));
    taskAndLine.remove();
    checkStorage();
    totalCounter();
    progressCounter();
    doneCounter();
}

function savedTask(task) {
    if (localStorage.getItem("toDo") === null) {
        localStorage.setItem('toDo', JSON.stringify([task]));
    } else {
        let backup = JSON.parse(localStorage.getItem('toDo'));
        backup.push(task);
        localStorage.setItem('toDo', JSON.stringify(backup));
    }
}

function displayFilters() {
    filters.style.display = "block";
}

function displayTask(task) {
    const check = task.check;
    // create the tags
    const taskAndLine = document.createElement("div");
    const tag = document.createElement("div");
    const classA = document.createElement("div");
    const classB = document.createElement("div");
    const checkbox = document.createElement("input");
    const label = document.createElement("label");
    const line = document.createElement("div");
    const i1 = document.createElement("i");
    const i2 = document.createElement("i");

    // customize icone
    i1.classList.add("fa-solid");
    i1.classList.add("fa-pen");
    i2.classList.add("fa-solid");
    i2.classList.add("fa-trash");
    // i1.dataset.id = task;
    // i2.dataset.id = task;

    // customize the checkbox
    checkbox.type = "checkbox";
    checkbox.classList.add("task");
    checkbox.name = "task";

    // customize label
    label.classList.add("label");
    label.htmlFor = "task";
    label.textContent = task.name;

    // customize line
    line.classList.add("line");

    // customize tag
    tag.classList.add("checkTask");
    // tag.id = task;

    // customize taskAndLine
    taskAndLine.classList.add("taskLine");

    // customize classA & classB
    classA.classList.add("sep1");
    classB.classList.add("sep2");

    // put tags
    // classB.innerHTML = '<i class="fa-solid fa-pen"></i><i class="fa-solid fa-trash"></i>';
    classB.append(i1, i2);
    // console.log(classB);
    classA.append(checkbox, label);
    tag.append(classA, classB);
    taskAndLine.append(tag, line);
    content.append(taskAndLine);

    // 
    changeAppearance(label, checkbox, check);
}
function addTheTask(task) {
    checkEmptyInput(task);
    // displayTask(task);
    displayFilters();
    savedTask(task);
    input.value = "";
    // noTask.style.display = "none";
    DisplayTasksInTheAllFilter();
    totalCounter();
    progressCounter();
    doneCounter();
}

function limitNumbersCharacters() {
    if (input.value.trim().length >= 50) {
        input.style.border = "2px solid red";
        throw new Error("The number of characters must not exceed 50");
    }
}

function changeCheckbox(tag, checkbox) {
    const label = tag.querySelector("label");
    if (checkbox.checked) {
        label.style.color = "#7247e994"
        label.style.textDecoration = "line-through";
        updateStorageCheckbox(tag, checked = true);
        totalCounter();
        progressCounter();
        doneCounter();
    } else {
        label.style.color = "#3f3f3f";
        label.style.textDecoration = "none";
        updateStorageCheckbox(tag, checked = false);
        totalCounter();
        progressCounter();
        doneCounter();
    }
}

function updateStorageCheckbox(tag, checked) {
    const position = checkLocalStoragePosition(tag);
    const backup = JSON.parse(localStorage.getItem('toDo'));
    if (checked) {
        backup[position].check = true;
        localStorage.setItem('toDo', JSON.stringify(backup));
    } else {
        backup[position].check = false;
        localStorage.setItem('toDo', JSON.stringify(backup));
    }
}

function maskFilters() {
    filters.style.display = "none";
}

function checkStorage() {
    const backup = JSON.parse(localStorage.getItem('toDo'));
    if (localStorage.getItem('toDo') === null || backup.length === 0) {
        maskFilters();
    }
}

function changeAppearance(label, checkbox, check) {
    if (check) {
        label.style.color = "#7247e994"
        label.style.textDecoration = "line-through";
        checkbox.checked = true;
    } else {
        label.style.color = "#3f3f3f";
        label.style.textDecoration = "none";
    }
}

function completedFilters() {
    const backup = JSON.parse(localStorage.getItem('toDo'));
    return backup.filter(element => element.check === true);
}

function activeFilters() {
    const backup = JSON.parse(localStorage.getItem('toDo'));
    return backup.filter(element => element.check === false);
}
function allFilters() {
    return JSON.parse(localStorage.getItem('toDo'));
}

function filtersAppearance(tag) {
    othersFilter.forEach(element => {
        element.style.textDecoration = "none";
        element.style.color = "#666666";
    });
    tag.style.color = "#7347E9";
    tag.style.textDecoration = "underline";
}

// counters
function totalCounter() {
    total.textContent = allFilters().length;
}

function progressCounter() {
    inProgress.textContent = activeFilters().length;
}

function doneCounter() {
    done.textContent = completedFilters().length;
}

function checkStorageContent(content) {
    if (content.length === 0) {
        throw new Error("No tasks have been added here yet");
    } else {
        noTask.style.display = "none";
    }
}

function displayNoTaskMessage() {
    noTask.style.display = "block";
}

function DisplayTasksInTheAllFilter() {
    filtersAppearance(all);
    const Together = allFilters();
    content.replaceChildren();
    checkStorageContent(Together);
    Together.forEach(element => displayTask(element));
}

function theDate() {
    const now = new Date();
    const date = now.toLocaleDateString('fr-FR', {
        weekday: 'long',
        day: 'numeric',
        month: 'long',
        year: 'numeric'
    });
    dateText.textContent = date;
}
// Detect events

// detect limit characters 
input.addEventListener('keyup', () => {
    try {
        limitNumbersCharacters()
    } catch (error) {
        alert(error.message);
        console.log(error.message);
    }
});

// submit form
form.addEventListener('submit', (e) => {
    e.preventDefault();
    const value = input.value.trim();
    try {
        limitNumbersCharacters();
        checkEmptyInput(value);
        addTheTask({
            name: value, 
            check: false
        });
    } catch (error) {
        alert(error.message);
        console.log(error.message);
    }
});

// Detect click on delete
document.addEventListener('click', (event) => {
    const trash = event.target.closest('.fa-trash');
    if (!trash) return;
    const taskAndLine = trash.closest('.taskLine');
    deleteTask(taskAndLine);
});

// Detect edit 
document.addEventListener('click', event => {
    const edit = event.target.closest('.fa-pen');
    if (!edit) return;
    const taskAndLine = edit.closest(".taskLine");
    editTask(taskAndLine);
});

// detect checkbox
document.addEventListener('change', (event) => {
    const checkbox = event.target.closest('input[type="checkbox"]');
    const taskAndLine = checkbox.closest('.taskLine');
    changeCheckbox(taskAndLine, checkbox);
});

// detect click filters
finished.addEventListener('click', () => {
    try {
        filtersAppearance(finished);
        const completed = completedFilters();
        content.replaceChildren();
        checkStorageContent(completed);
        completed.forEach(element => displayTask(element));
    } catch (error) {
        console.log(error.message);
        displayNoTaskMessage();
        // alert(error.message);
    }
});

active.addEventListener('click', () => {
    try {
        filtersAppearance(active);
        const actived = activeFilters();
        content.replaceChildren();
        checkStorageContent(actived);
        actived.forEach(element => displayTask(element));
    } catch (error) {
        console.log(error.message);
        displayNoTaskMessage();
        // alert(error.message);
    }
});

all.addEventListener('click', () => {
    try {
        DisplayTasksInTheAllFilter();
    } catch (error) {
        console.log(error.message);
        displayNoTaskMessage();
        // alert(error.message);
    }
});


// Mask the filters
noTask.style.display = "none";
checkStorage();
totalCounter();
progressCounter();
doneCounter();
theDate();

if (localStorage.getItem("toDo") !== null) {
    const backup = JSON.parse(localStorage.getItem("toDo"));
    backup.forEach(element => {
        displayTask(element);
    });
}

// function changeAppearance(element) {
//     if (element.check === true) {
//         label.style.color = "#7247e994"
//         label.style.textDecoration = "line-through";
//     }
// }
// console.log(trashs);



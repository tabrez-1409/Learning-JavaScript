let formsec = document.querySelector("#create-reminder");
formsec.classList.add("form-section");
let newReminder = document.querySelector(".add-btn");

let toggle = false;
newReminder.addEventListener("click", function () {

    if (toggle === false) {
        formsec.style.display = "block";
        toggle = true;
    } else {
        formsec.style.display = "none"
        toggle = false;
    }
});

//Dom manuplulation for form Submition

let formHeading = document.createElement("div");
formHeading.classList.add("form-heading");
let h2 = document.createElement("h2")
let eyebrow = document.createElement("p")
eyebrow.id = "eyebrow";
let p = document.createElement("p")
eyebrow.textContent = "CREATE SOMETHING NEW"
h2.textContent = "Create a Reminder"
p.textContent = "Add your details and never forget an important task."

formHeading.append(eyebrow, h2, p);
formsec.append(formHeading);

//Form

let form = document.createElement("form")
form.classList.add("reminder-form");

let titlediv = document.createElement("div")
titlediv.classList.add("input-group")

let titleLevel = document.createElement("label");
titleLevel.setAttribute("for", "title");
titleLevel.textContent = "Reminder Title"

let titleInput = document.createElement("input");
titleInput.setAttribute("type", "text");
titleInput.setAttribute("id", "title");
titleInput.setAttribute("placeholder", "e.g. Call Fatima");

titlediv.append(titleLevel, titleInput);

let descriptionGroup = document.createElement("div");
descriptionGroup.classList.add("input-group");

let descriptionLabel = document.createElement("label");
descriptionLabel.setAttribute("for", "description");
descriptionLabel.textContent = "Description";

let descriptionInput = document.createElement("textarea");
descriptionInput.setAttribute("id", "description");
descriptionInput.setAttribute(
    "placeholder",
    "Write something you want to remember..."
);

descriptionGroup.append(descriptionLabel, descriptionInput);


let firstRow = document.createElement("div");
firstRow.classList.add("input-row");

let personGroup = document.createElement("div");
personGroup.classList.add("input-group");

let personLabel = document.createElement("label");
personLabel.setAttribute("for", "person");
personLabel.textContent = "Person / Contact Name";

let personInput = document.createElement("input");
personInput.setAttribute("type", "text");
personInput.setAttribute("id", "person");
personInput.setAttribute("placeholder", "Enter person's name");

personGroup.append(personLabel, personInput);

// Category field
let categoryGroup = document.createElement("div");
categoryGroup.classList.add("input-group");

let categoryLabel = document.createElement("label");
categoryLabel.setAttribute("for", "category");
categoryLabel.textContent = "Category";

let categorySelect = document.createElement("select");
categorySelect.setAttribute("id", "category");


let categoryOption = [
    "Select Category",
    "Personal",
    "Work",
    "Call",
    "Meeting",
    "Important"
]

categoryOption.forEach(function (dtls) {
    let option = document.createElement("option");
    option.textContent = dtls;

    if (dtls === "Select Category") {
        option.value = "";
    }
    categorySelect.append(option);
});

categoryGroup.append(categoryLabel, categorySelect);

firstRow.append(personGroup, categoryGroup);


// ===== DATE AND TIME ROW =====

let secondRow = document.createElement("div");
secondRow.classList.add("input-row");

// Date field
let dateGroup = document.createElement("div");
dateGroup.classList.add("input-group");

let dateLabel = document.createElement("label");
dateLabel.setAttribute("for", "date");
dateLabel.textContent = "Reminder Date";

let dateInput = document.createElement("input");
dateInput.setAttribute("type", "date");
dateInput.setAttribute("id", "date");

dateGroup.append(dateLabel, dateInput);


// Time field
let timeGroup = document.createElement("div");
timeGroup.classList.add("input-group");

let timeLabel = document.createElement("label");
timeLabel.setAttribute("for", "time");
timeLabel.textContent = "Reminder Time";

let timeInput = document.createElement("input");
timeInput.setAttribute("type", "time");
timeInput.setAttribute("id", "time");

timeGroup.append(timeLabel, timeInput);

secondRow.append(dateGroup, timeGroup);

// ===== PRIORITY FIELD =====

let priorityGroup = document.createElement("div");
priorityGroup.classList.add("input-group");

let priorityLabel = document.createElement("label");
priorityLabel.setAttribute("for", "priority");
priorityLabel.textContent = "Priority";

let prioritySelect = document.createElement("select");
prioritySelect.setAttribute("id", "priority");

let priorityOption = [
    "Select Priority",
    "LOW",
    "Medium",
    "High"
]

priorityOption.forEach(function (dtls) {
    let option = document.createElement("option");
    option.textContent = dtls;

    if (dtls === "Select Priority") {
        option.value = "";
    }

    prioritySelect.append(option);
});

priorityGroup.append(priorityLabel, prioritySelect);

//button

let formActions = document.createElement("div");
formActions.classList.add("form-actions");

let clearButton = document.createElement("button");
clearButton.setAttribute("type", "reset");
clearButton.classList.add("cancel-btn");
clearButton.textContent = "Clear Form";

let submitButton = document.createElement("button");
submitButton.setAttribute("type", "submit");
submitButton.classList.add("submit-btn");
submitButton.textContent = "+ Create Reminder";

formActions.append(clearButton, submitButton);


form.append(titlediv, descriptionGroup, firstRow, secondRow,
    priorityGroup,
    formActions)

formsec.append(form);

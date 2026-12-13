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


form.append(titlediv, descriptionGroup, firstRow, secondRow, priorityGroup, formActions);

formsec.append(form);

function saveToLocalStorage(obj) {
    if (localStorage.getItem("task") === null) {
        let oldTask = [];
        oldTask.push(obj);
        localStorage.setItem("task", JSON.stringify(oldTask));

    } else {
        let oldTask = localStorage.getItem("task");
        oldTask = JSON.parse(oldTask);
        oldTask.push(obj);
        localStorage.setItem("task", JSON.stringify(oldTask));
    }
}


//form submition
form.addEventListener("submit", function (event) {

    event.preventDefault();
    //form validation
    // Get input values
    let titleValue = titleInput.value.trim();
    let descriptionValue = descriptionInput.value.trim();
    let personValue = personInput.value.trim();

    let categoryValue = categorySelect.value;
    let priorityValue = prioritySelect.value;

    let dateValue = dateInput.value;
    let timeValue = timeInput.value;

    // Validate fields
    if (titleValue === "") {
        alert("Please enter a title");
        return;
    }

    if (descriptionValue === "") {
        alert("Please enter a description");
        return;
    }

    if (personValue === "") {
        alert("Please enter a person name");
        return;
    }

    if (categoryValue === "") {
        alert("Please select a category");
        return;
    }

    if (priorityValue === "") {
        alert("Please select a priority");
        return;
    }

    if (dateValue === "") {
        alert("Please select a date");
        return;
    }

    if (timeValue === "") {
        alert("Please select a time");
        return;
    }

    // If everything is valid
    console.log("Form is valid!");

    saveToLocalStorage({
        titleValue,
        descriptionValue,
        personValue,
        categoryValue,
        priorityValue,
        dateValue,
        timeValue,
    })
    form.reset();
    formsec.style.display = "none"
});

//ShowCards

function ShowCards() {
    let allTask = JSON.parse(localStorage.getItem("task"));

    allTask.forEach(function (task,index) {

        // Select the container where cards will appear
        let cardContainer = document.querySelector(".notes-grid");

        // Create article
        let card = document.createElement("article");
        card.classList.add("note-card");

        // ===== CARD TOP =====

        let cardTop = document.createElement("div");
        cardTop.classList.add("card-top");

        // Avatar
        let avatar = document.createElement("div");
        avatar.classList.add("avatar", "orange");
        let person = task.personValue;
        avatar.textContent = person[0].toUpperCase();

        // Category
        let category = document.createElement("span");
        category.classList.add("category", "orange-text");
        category.textContent = task.categoryValue;

        cardTop.append(avatar, category);

        // ===== TITLE =====

        let title = document.createElement("h3");
        title.textContent = task.titleValue;

        // ===== DESCRIPTION =====

        let description = document.createElement("p");
        description.classList.add("description");
        description.textContent = task.descriptionValue;

        // ===== CARD INFO =====

        // Person
        let personInfo = document.createElement("div");
        personInfo.classList.add("card-info");

        let personLabel = document.createElement("span");
        personLabel.textContent = "Person";

        let personName = document.createElement("strong");
        personName.textContent = task.personValue;

        personInfo.append(personLabel, personName);

        // Date
        let dateInfo = document.createElement("div");
        dateInfo.classList.add("card-info");

        let dateLabel = document.createElement("span");
        dateLabel.textContent = "Date";

        let dateValue = document.createElement("strong");
        dateValue.textContent = task.dateValue;

        dateInfo.append(dateLabel, dateValue);

        // Time
        let timeInfo = document.createElement("div");
        timeInfo.classList.add("card-info");

        let timeLabel = document.createElement("span");
        timeLabel.textContent = "Time";

        let timeValue = document.createElement("strong");
        timeValue.textContent = task.timeValue;

        timeInfo.append(timeLabel, timeValue);

        // ===== CARD FOOTER =====

        let cardFooter = document.createElement("div");
        cardFooter.classList.add("card-footer");

        // Done button
        let doneButton = document.createElement("button");
        doneButton.classList.add("done-btn");
        doneButton.textContent = "✓ Done";
        doneButton.style.display = "none";

        // Edit button
        let editButton = document.createElement("button");
        editButton.classList.add("edit-btn");
        editButton.textContent = "Edit";
        editButton.style.display = "none";

        // More button
        let moreButton = document.createElement("button");
        moreButton.classList.add("more-btn");
        moreButton.textContent = "•••";

        let toggle = false;

        moreButton.addEventListener("click", function () {

            if (toggle === false) {
                doneButton.style.display = "inline-block";
                editButton.style.display = "inline-block";

                toggle = true;

            } else {
                doneButton.style.display = "none";
                editButton.style.display = "none";

                toggle = false;
            }
        });

        cardFooter.append(doneButton, editButton, moreButton);

        // Delete Cards

        doneButton.addEventListener("click", function(){
            card.remove();
            allTask.splice(index,1);
            localStorage.setItem("task", JSON.stringify(allTask));
        });

        // ===== APPEND EVERYTHING =====

        card.append(
            cardTop,
            title,
            description,
            personInfo,
            dateInfo,
            timeInfo,
            cardFooter
        );

        // Add card to dashboard
        cardContainer.append(card);

    })
}

ShowCards()



// =====================================
// 1. FORM SETUP
// =====================================

let formsec = document.querySelector("#create-reminder");
formsec.classList.add("form-section");

let newReminder = document.querySelector(".add-btn");

let toggle = false;
let editIndex = null;


// =====================================
// 2. FORM HEADING
// =====================================

let formHeading = document.createElement("div");
formHeading.classList.add("form-heading");

let h2 = document.createElement("h2");
let eyebrow = document.createElement("p");
eyebrow.id = "eyebrow";

let p = document.createElement("p");

eyebrow.textContent = "CREATE SOMETHING NEW";
h2.textContent = "Create a Reminder";
p.textContent = "Add your details and never forget an important task.";

formHeading.append(eyebrow, h2, p);
formsec.append(formHeading);


// =====================================
// 3. FORM CREATION
// =====================================

let form = document.createElement("form");
form.classList.add("reminder-form");


// Title field

let titlediv = document.createElement("div");
titlediv.classList.add("input-group");

let titleLevel = document.createElement("label");
titleLevel.setAttribute("for", "title");
titleLevel.textContent = "Reminder Title";

let titleInput = document.createElement("input");
titleInput.setAttribute("type", "text");
titleInput.setAttribute("id", "title");
titleInput.setAttribute("placeholder", "e.g. Call Fatima");

titlediv.append(titleLevel, titleInput);


// Description field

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


// Person and Category row

let firstRow = document.createElement("div");
firstRow.classList.add("input-row");


// Person field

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
];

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


// Date and Time row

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


// Priority field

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
];

priorityOption.forEach(function (dtls) {
    let option = document.createElement("option");

    option.textContent = dtls;

    if (dtls === "Select Priority") {
        option.value = "";
    }

    prioritySelect.append(option);
});

priorityGroup.append(priorityLabel, prioritySelect);


// Form buttons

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


// Append everything to form

form.append(
    titlediv,
    descriptionGroup,
    firstRow,
    secondRow,
    priorityGroup,
    formActions
);

formsec.append(form);


// =====================================
// 4. FORM MODE
// =====================================

function setCreateMode() {
    editIndex = null;

    form.reset();

    eyebrow.textContent = "CREATE SOMETHING NEW";
    eyebrow.style.fontSize = "";
    eyebrow.style.color = "";

    h2.textContent = "Create a Reminder";

    p.textContent =
        "Add your details and never forget an important task.";

    submitButton.textContent = "+ Create Reminder";
}


// =====================================
// 5. ADD REMINDER BUTTON
// =====================================

newReminder.addEventListener("click", function () {

    if (toggle === false) {

        setCreateMode();

        formsec.style.display = "block";
        toggle = true;

    } else {

        formsec.style.display = "none";
        toggle = false;

    }

});


// =====================================
// 6. FORM SUBMISSION
// =====================================

form.addEventListener("submit", function (event) {

    event.preventDefault();

    // Get input values

    let titleValue = titleInput.value.trim();
    let descriptionValue = descriptionInput.value.trim();
    let personValue = personInput.value.trim();

    let categoryValue = categorySelect.value;
    let priorityValue = prioritySelect.value;

    let dateValue = dateInput.value;
    let timeValue = timeInput.value;


    // Validation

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


    // Get existing reminders

    let allTask = JSON.parse(localStorage.getItem("task")) || [];


    // CREATE OR EDIT

    if (editIndex === null) {

        // Create a new reminder

        allTask.push({
            titleValue,
            descriptionValue,
            personValue,
            categoryValue,
            priorityValue,
            dateValue,
            timeValue
        });

    } else {

        // Update existing reminder

        allTask[editIndex] = {
            titleValue,
            descriptionValue,
            personValue,
            categoryValue,
            priorityValue,
            dateValue,
            timeValue
        };

    }


    // Save updated array to localStorage

    localStorage.setItem("task", JSON.stringify(allTask));


    // Reset form and mode

    setCreateMode();

    formsec.style.display = "none";
    toggle = false;


    // Refresh cards

    ShowCards();

});


// =====================================
// 7. SHOW CARDS
// =====================================

//number of completed task
let complete = 0;

function ShowCards() {

    let allTask = JSON.parse(localStorage.getItem("task")) || [];

    // Select card container

    let cardContainer = document.querySelector(".notes-grid");

    // Clear previous cards to prevent duplicates

    cardContainer.innerHTML = "";


    // Loop through all reminders

    allTask.forEach(function (task, index) {


        // Create article

        let card = document.createElement("article");
        card.classList.add("note-card");


        // =====================================
        // CARD TOP
        // =====================================

        let cardTop = document.createElement("div");
        cardTop.classList.add("card-top");


        // Avatar

        let avatar = document.createElement("div");
        avatar.classList.add("avatar", "orange");

        let person = task.personValue || "";

        avatar.textContent = person
            ? person[0].toUpperCase()
            : "?";


        // Category

        let category = document.createElement("span");
        category.classList.add("category", "orange-text");
        category.textContent = task.categoryValue;

        cardTop.append(avatar, category);


        // =====================================
        // TITLE
        // =====================================

        let title = document.createElement("h3");
        title.textContent = task.titleValue;


        // =====================================
        // DESCRIPTION
        // =====================================

        let description = document.createElement("p");
        description.classList.add("description");
        description.textContent = task.descriptionValue;


        // =====================================
        // PERSON INFO
        // =====================================

        let personInfo = document.createElement("div");
        personInfo.classList.add("card-info");

        let personLabel = document.createElement("span");
        personLabel.textContent = "Person";

        let personName = document.createElement("strong");
        personName.textContent = task.personValue;

        personInfo.append(personLabel, personName);


        // =====================================
        // DATE INFO
        // =====================================

        let dateInfo = document.createElement("div");
        dateInfo.classList.add("card-info");

        let dateLabel = document.createElement("span");
        dateLabel.textContent = "Date";

        let dateValue = document.createElement("strong");
        dateValue.textContent = task.dateValue;

        dateInfo.append(dateLabel, dateValue);


        // =====================================
        // TIME INFO
        // =====================================

        let timeInfo = document.createElement("div");
        timeInfo.classList.add("card-info");

        let timeLabel = document.createElement("span");
        timeLabel.textContent = "Time";

        let timeValue = document.createElement("strong");
        timeValue.textContent = task.timeValue;

        timeInfo.append(timeLabel, timeValue);


        // =====================================
        // CARD FOOTER
        // =====================================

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


        // Toggle More options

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


        // =====================================
        // DELETE REMINDER
        // =====================================

        doneButton.addEventListener("click", function () {

            complete = complete + 1;
            // Remove reminder from array

            allTask.splice(index, 1);

            // Save updated array

            localStorage.setItem("task", JSON.stringify(allTask));

            // Refresh cards

            ShowCards();

        });


        // =====================================
        // EDIT REMINDER
        // =====================================

        editButton.addEventListener("click", function () {

            // Store current reminder index

            editIndex = index;

            // Get current reminder data

            let updatedTask = allTask[index];


            // Open existing form

            formsec.style.display = "block";
            toggle = true;


            // Change form heading

            eyebrow.textContent = "UPDATE YOUR REMINDER";
            eyebrow.style.fontSize = "12px";
            eyebrow.style.color = "aqua";

            h2.textContent = "Update a Reminder";

            p.textContent =
                "Update your details and save your changes.";

            submitButton.textContent = "Update Reminder";


            // Fill existing input fields

            titleInput.value = updatedTask.titleValue;
            descriptionInput.value = updatedTask.descriptionValue;
            personInput.value = updatedTask.personValue;
            categorySelect.value = updatedTask.categoryValue;
            dateInput.value = updatedTask.dateValue;
            timeInput.value = updatedTask.timeValue;
            prioritySelect.value = updatedTask.priorityValue;

        });


        // =====================================
        // APPEND EVERYTHING
        // =====================================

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

    });

}


// =====================================
// 8. INITIAL RENDER
// =====================================

ShowCards();

//Total number of reminder

let totalTAsk = JSON.parse(localStorage.getItem("task")) || [];
let size = totalTAsk.length;

let stats = document.querySelector(".stats");

let taskCount = document.createElement("div");
taskCount.classList.add("stat-box");
let taskp = document.createElement("p");
let taskh2 = document.createElement("h2");
taskp.textContent = "Total Reminders";
taskh2.textContent = size;
taskCount.append(taskp, taskh2);
stats.append(taskCount);

let taskComplt = document.createElement("div");
taskComplt.classList.add("stat-box");
let taskcompltp = document.createElement("p");
let taskcomplth2 = document.createElement("h2");
taskcompltp.textContent = "Total Complition";
taskcomplth2.textContent = complete;
taskComplt.append(taskcompltp, taskcomplth2);
stats.append(taskComplt);
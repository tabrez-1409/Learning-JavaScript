let form = document.querySelector("form");
let username = document.querySelector("#userName");
let rol = document.querySelector("#role");
let bio = document.querySelector("#bio");
let photo = document.querySelector("#photo");

let userManager = {
    users: [],
    init: function () {
        form.addEventListener("submit", this.submitform.bind(this));
    },
    submitform: function (dtls) {
        dtls.preventDefault();
        this.addUser();
    },
    addUser: function () {
        this.users.push({
            username: username.value,
            rol: rol.value,
            bio: bio.value,
            photo: photo.value,
        })

        form.reset();
        this.renderUi();
    },

    renderUi: function () {

        document.querySelector(".card-container").innerHTML = "";
        this.users.forEach((user, index)=> {
            let card = document.createElement("div");
            card.classList.add("user-card");

            // Create image
            let img = document.createElement("img");
            img.src = user.photo;
            img.alt = "User";

            // Create h3
            let heading = document.createElement("h3");
            heading.textContent = user.username;

            // Create role paragraph
            let role = document.createElement("p");
            role.classList.add("role");
            role.textContent = user.rol;

            // Create bio paragraph
            let bio = document.createElement("p");
            bio.classList.add("bio");
            bio.textContent = user.bio;

            // Create delete button
            let deleteBtn = document.createElement("button");
            deleteBtn.textContent = "Delete";
            deleteBtn.classList.add("delete-btn");

            // Append all elements inside card
            card.append(img, heading, role, bio, deleteBtn);
            document.querySelector(".card-container").append(card);

            deleteBtn.addEventListener("click", () => {
                this.removeUser(index);
            });


        });
    },
    removeUser: function (index) {
        this.users.splice(index, 1);
        this.renderUi();
    }

}

userManager.init();
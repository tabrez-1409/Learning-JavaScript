let form = document.querySelector("form");
let username = document.querySelector("#userName");
let rol = document.querySelector("#role");
let bio = document.querySelector("#bio");
let photo = document.querySelector("#photo");

let userManager = {
    users: [],
    init : function(){ 
        form.addEventListener("submit", this.submitform.bind(this));
    },
    submitform: function(dtls){
        dtls.preventDefault();
        this.addUser();
    },
    addUser: function(){
        this.users.push({
            username : username.value,
            rol : rol.value,
            bio : bio.value,
            photo : photo.value,
        })
     },
    removeUser: function(){ }
    
}

userManager.init();
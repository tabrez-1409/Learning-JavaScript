let formsec = document.querySelector("#create-reminder")
let newReminder = document.querySelector(".add-btn")

let toggle = false;
newReminder.addEventListener("click", function(){

    if(toggle === false){
        formsec.style.display = "block";
        toggle = true;
    }else{
        formsec.style.display = "none"
        toggle = false;
    }
});

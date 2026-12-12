const loginForm = document.getElementById("loginForm");
const email = document.getElementById("email");
const password = document.getElementById("password");
const error_message = document.getElementById("error_message");

loginForm.addEventListener("submit", function(e){

    e.preventDefault();

    error_message.innerHTML = "";

    if(email.value === ""){
        error_message.innerHTML = "Email is required";
        email.focus();
        return;
    }

    if(password.value === ""){
        error_message.innerHTML = "Password is required";
       password.focus();
        return;
    }

    alert("Login Successfully");

    loginForm.reset();
});
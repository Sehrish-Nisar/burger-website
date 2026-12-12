const form = document.getElementById("form");
const userName = document.getElementById("name");
const email = document.getElementById("email");
const phone = document.getElementById("phone");
const password = document.getElementById("password");
const cPass = document.getElementById("confirm_password");
const error_message = document.getElementById("error_message");

form.addEventListener("submit", function(e){
    e.preventDefault();
    error_message.innerHTML = ""; 

    if(userName.value.length < 5){
        error_message.innerHTML = "Username must be at least 5 characters";
        userName.focus();
        return;
    }
    let emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if(!emailPattern.test(email.value)){
    error_message.innerHTML = "Please enter a valid email";
     email.focus();
       return;
    }

    if(phone.value.length !== 11){
        error_message.innerHTML = "Phone number must be 11 digits";
        phone.focus();
        return;
    }

    if(password.value.length < 8){
        error_message.innerHTML = "Password must be at least 8 characters";
        password.focus();
        return;
    }

    if(cPass.value === ""){
        error_message.innerHTML = "Confirm Password is required";
        cPass.focus();
        return;
    }
     if(password.value !== cPass.value){
        error_message.innerHTML = "Passwords do not match";
        password.focus();
        return;
    }
    alert("Form Submitted Successfully");
     form.reset();
});

function validation(){
const nameInput = document.getElementById("name");
const email = document.getElementById("email");
const subject = document.getElementById("subject");
const message = document.getElementById("message");
const error_message = document.getElementById("error_message");
let text = "";

error_message.style.padding = "10px";

if(nameInput.value.trim().length <5){
    text = "Please Enter Valid Name";
    error_message.innerHTML = text;
    nameInput.focus();
    return false;
}

let emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

if(!emailPattern.test(email.value)){
    text = "Please Enter Valid Email";
    error_message.innerHTML = text;
    email.focus();
    return false;
}

if(subject.value.trim().length < 10){
    text = "Please Enter Correct Subject";
    error_message.innerHTML = text;
    subject.focus();
    return false;
}

if(message.value.trim().length <= 140){
    text = "Please Enter More Than 140 Characters";
    error_message.innerHTML = text;
    message.focus();
    return false;
}
alert("Form Submitted Successfully!")
return true;
}


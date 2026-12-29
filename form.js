document.getElementById("register_form").addEventListener("submit",function(event){
    event.preventDefault();

    let message = document.getElementById("message");

    message.innerText = " ";

    let   fullname = document.getElementById("fullname").value.trim();
    if(fullname == " "){
        message.innerText = "Enter your full name";
        return;
    }

    let email = document.getElementById("email").value.trim();
    if (email == ""){
        message.innerText = "Enter your email";
        return;
    }

    let password = document.getElementById("password").value.trim();
    if (password == ""){
        message.innerText = "Enter your password";
        return;
    }

    let confirm_password = document.getElementById("confirm_password").value.trim();
    if (confirm_password == ""){
        message.innerText = "confirm password is empty";
        return;
    }

    if (password !== confirm_password){
        message.innerText = "Enter the same passwod";
        return;
    }

    document.getElementById("register_form").submit();

    
});
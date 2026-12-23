
let modal = document.createElement("div");
modal.className = "modal";

document.getElementById("container").appendChild(modal);

let close = document.createElement("span");
close.className = "close";
close.innerHTML = "&times;";

modal.appendChild(close);

let heading = document.createElement("h2");
heading.innerText = "Login Page";

modal.appendChild(heading);

let username = document.createElement("input");
username.type = "text";
username.placeholder = "Enter Username";

modal.appendChild(username);

let password = document.createElement("input");
password.type = "password";
password.placeholder = "Enter Password";

modal.appendChild(password);

let submit = document.createElement("button");
submit.className = "submit";
submit.innerText = "Submit";

modal.appendChild(submit);

close.addEventListener("click", function() {
    modal.remove();
});

submit.addEventListener("click", function() {
    modal.remove();
});

const form = document.getElementById("playerForm");
const message = document.getElementById("message");

form.addEventListener("submit", function(event){

    event.preventDefault();

    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const player = document.getElementById("player").value;
    const reason = document.getElementById("reason").value.trim();

    message.style.color = "red";

    if(name === ""){
        message.textContent = "Please enter your name.";
        return;
    }

    if(email === ""){
        message.textContent = "Please enter your email.";
        return;
    }

    if(player === ""){
        message.textContent = "Please select your favourite player.";
        return;
    }

    if(reason === ""){
        message.textContent = "Please tell us why you like this player.";
        return;
    }

    message.style.color = "green";
    message.textContent =
        `Thank you for your response, ${name}!`;

    form.reset();
});
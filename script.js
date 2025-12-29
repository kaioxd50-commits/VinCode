function checkPassword() {
    const input = document.getElementById("password").value;
    const message = document.getElementById("message");

    if (input.trim() !== "") {
        message.textContent = "¡Felicidades! No existe una sola fecha correcta. Existe el hecho de que nos elegimos.";

        setTimeout(() => {
            window.location.href = "morse.html";
        }, 3000);
    } else {
        message.textContent = "";
    }
}

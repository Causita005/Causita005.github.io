document.getElementById("loginForm").addEventListener("submit", function(e) {
    e.preventDefault();

    const usuario = document.getElementById("usuario").value;
    const password = document.getElementById("password").value;

    if(usuario === "admin" && password === "1234"){
        document.getElementById("mensaje").textContent = "Login exitoso";
        document.getElementById("mensaje").style.color = "green";
    } else {
        document.getElementById("mensaje").textContent = "Credenciales inválidas";
        document.getElementById("mensaje").style.color = "red";
    }
});

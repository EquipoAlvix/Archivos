// Aqui valida el inicio de sesión del alumno que ingreso, verifica su número de control y contraseña, despues guarda sus datos de acceso y permitirle entrar a la tienda de libros.

const formulario = document.getElementById("loginForm");
formulario.addEventListener("submit", function(event) {
    event.preventDefault();
    const control = document.getElementById("control").value.trim();
    const password = document.getElementById("password").value;
    const usuarios = JSON.parse(
        localStorage.getItem("usuarios") || "[]"
    );
    const usuarioEncontrado = usuarios.find(usuario =>
        usuario.control === control &&
        usuario.password === password
    );
    if (usuarioEncontrado) {
        alert("¡Bienvenido, " + usuarioEncontrado.nombre + "!");
        sessionStorage.setItem(
            "usuarioActivo",
            usuarioEncontrado.control
        );
        window.location.href = "inicio.html";
    } else {

        alert("Número de control o contraseña incorrectos.");
    }
});

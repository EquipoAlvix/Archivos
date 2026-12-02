//aqui es para que le de funcionalidad ala pagina web,de igual forma permite mostrar un mensaje de bienvenida y personalizado al usuario y controlar laseccion de semestre ya que si el ususrui elige 5to semestre, lo dirige a la pagina de los libros, y asi si selelcciona otro smestre
let nombre = localStorage.getItem("nombre");

if (nombre != null) {
    document.getElementById("bienvenida").innerHTML =
    "¡Bienvenido, " + nombre + "!";
}

function seleccionar(semestre) {

    if (semestre == 5) {
        window.location.href = "libros5.html";
    } else {
        alert("Este semestre estará disponible próximamente.");
    }

}

window.onload = inicio;

function inicio() {
    document.querySelectorAll(".boton")[0].addEventListener('click', accion1);
    document.querySelectorAll(".boton")[1].addEventListener('click', accion2);
    document.querySelectorAll(".boton")[2].addEventListener('click', cambiarTema);
    document.querySelectorAll(".boton")[3].addEventListener('click', accionAnimada);
    document.querySelectorAll(".boton")[4].addEventListener('click', mostrarFormulario);
    document.getElementById("enviar").addEventListener('click', enviarFormulario);
    document.querySelectorAll(".boton")[5].addEventListener('click', mostrarModal);  // Asegúrate de que este índice sea correcto
    document.querySelector(".cerrar").addEventListener('click', cerrarModal);
}

function accion1() {
    document.querySelector(".caja").innerHTML = "<br><br> Programando";
}

function accion2() {
    document.querySelector(".caja").innerHTML = "<img src='imagen/js.jpg'>";
}

function cambiarTema() {
    document.body.classList.toggle('modo-claro');  // Alterna entre clases (modo claro/oscuro)
}

function accionAnimada() {
    const caja = document.querySelector(".caja");
    caja.classList.add('animacion');
}

function mostrarFormulario() {
    document.getElementById("formulario").style.display = "block";  // Mostrar el formulario
}

function enviarFormulario() {
    const nombre = document.getElementById("nombre").value;
    if (nombre === "") {
        alert("¡Por favor, ingresa tu nombre!");
    } else {
        alert(`¡Hola, ${nombre}! Tu formulario ha sido enviado.`);
        document.getElementById("formulario").style.display = "none";  // Ocultar el formulario después de enviarlo
    }
}

function mostrarModal() {
    document.getElementById("modal").style.display = "block";  // Mostrar el modal
}

function cerrarModal() {
    document.getElementById("modal").style.display = "none";  // Cerrar el modal
}

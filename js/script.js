document.getElementById("formOnce").addEventListener("click", function() {

    const nombre = document.getElementById('nombre').value.trim();
    const correo = document.getElementById('correo').value.trim();
    const opinion = document.getElementById('opinion').value.trim();

    if (nombre === ''|| correo === '' || opinion === '') {
        alert('Por favor rellena los campos');
        return;
    }
    alert('✅ Formulario enviado correctamente. ¡Gracias por tu opinión, hincha del Once Caldas!');
});

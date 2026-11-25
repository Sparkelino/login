const formulario = document.getElementById('formLogin');

if (formulario) {
    let mensaje = document.getElementById('mensajeLogin');
    if (!mensaje) {
        mensaje = document.createElement('div');
        mensaje.id = 'mensajeLogin';
        mensaje.setAttribute('aria-live', 'polite');
        formulario.appendChild(mensaje);
    }

    formulario.addEventListener('submit', async function (e) {
        e.preventDefault();

        const boton = formulario.querySelector('button[type="submit"]');

        if (boton) boton.disabled = true;
        mensaje.textContent = '';

        try {
            const respuesta = await fetch(formulario.action, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(Object.fromEntries(new FormData(formulario).entries())),
            });

            let resultado;
            try {
                resultado = await respuesta.json();
            } catch {
                throw new Error(`El servidor respondió con código HTTP ${respuesta.status}`);
            }

            if (!resultado.success) {
                mensaje.textContent = resultado.error || resultado.message || 'No fue posible iniciar sesion. Por favor, verifica tus credenciales.';
                return;
            }

            localStorage.setItem('logueado', 'true');
            localStorage.setItem('rol', resultado.rol || 'Asociado');
            localStorage.setItem('nombre', resultado.nombre || 'Asociado');
            window.location.href = 'dashboard.html';
        } catch (error) {
            console.error('Error al iniciar sesion:', error);
            mensaje.textContent = error.message || 'Ocurrió un error al intentar iniciar sesión.';
        } finally {
            if (boton) boton.disabled = false;
        }
    });
}
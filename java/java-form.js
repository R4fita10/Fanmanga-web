const form = document.getElementById('form');
const submitBtn = form.querySelector('button[type="submit"]');

form.addEventListener('submit', async (e) => {
    e.preventDefault();

    const formData = new FormData(form);
    formData.append("access_key", "d30923fe-3310-4d34-afa0-1f8067e3303f");

    const originalText = submitBtn.textContent;

    submitBtn.textContent = "Sending...";
    submitBtn.disabled = true;

    try {
        const response = await fetch("https://api.web3forms.com/submit", {
            method: "POST",
            body: formData
        });

        const data = await response.json();

        if (response.ok) {
            alert("Success! Your message has been sent.");
            form.reset();
        } else {
            alert("Error: " + data.message);
        }

    } catch (error) {
        alert("Something went wrong. Please try again.");
    } finally {
        submitBtn.textContent = originalText;
        submitBtn.disabled = false;
    }
});

//Parte 2 de contacto: Mnesaje que se envio bien y limitacion de caracteres

document.addEventListener('DOMContentLoaded', () => {
    const formulario = document.getElementById('formulario-contacto');
    const textareaMensaje = document.getElementById('mensaje');
    const contador = document.getElementById('contador-caracteres');
    const mensajeEstado = document.getElementById('mensaje-estado');
    const btnEnviar = document.getElementById('btnEnviar');

    // 1. Cuenta las letras en tiempo real mientras escribes (máximo 800)
    textareaMensaje.addEventListener('input', () => {
        const letrasActuales = textareaMensaje.value.length;
        contador.textContent = `${letrasActuales} / 800`;
    });

    // Si le das al botón de "Limpiar", el contador vuelve a 0
    formulario.addEventListener('reset', () => {
        setTimeout(() => {
            contador.textContent = "0 / 800";
            mensajeEstado.style.display = 'none';
        }, 10);
    });

    // 2. Envía el formulario sin recargar la página
    formulario.addEventListener('submit', async (e) => {
        e.preventDefault(); // Evita que la página parpadee o se recargue

        const textoOriginal = btnEnviar.textContent;
        btnEnviar.textContent = "Enviando...";
        btnEnviar.disabled = true;

        mensajeEstado.style.display = 'block';
        mensajeEstado.style.background = 'rgba(138, 43, 226, 0.2)';
        mensajeEstado.style.color = 'var(--texto-runico)';
        mensajeEstado.textContent = "Enviando tu mensaje a las tinieblas...";

        const datosFormulario = new FormData(formulario);

        try {
            const respuesta = await fetch('https://api.web3forms.com/submit', {
                method: 'POST',
                body: datosFormulario
            });

            const resultado = await respuesta.json();

            if (resultado.success) {
                mensajeEstado.style.background = 'rgba(46, 204, 113, 0.15)';
                mensajeEstado.style.color = '#2ecc71';
                mensajeEstado.textContent = "✨ ¡Mensaje enviado con éxito a tu correo!";
                
                formulario.reset();
                contador.textContent = "0 / 800";
            } else {
                throw new Error();
            }
        } catch (error) {
            
            mensajeEstado.style.background = 'rgba(230, 57, 70, 0.15)';
            mensajeEstado.style.color = 'var(--carmesí-arcano)';
            mensajeEstado.textContent = "⚠️ Hubo un error al enviar. Inténtalo de nuevo.";
        } finally {
            btnEnviar.textContent = textoOriginal;
            btnEnviar.disabled = false;
        }
    });
});
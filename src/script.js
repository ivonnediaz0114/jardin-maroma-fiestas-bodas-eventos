// Carrusel 3D automático
const carousel = document.getElementById('carousel');
let angle = 0;
setInterval(() => {
    angle -= 120;
    carousel.style.transform = `rotateY(${angle}deg)`;
}, 6000);

// Formulario de inscripción
const form = document.getElementById('formulario');
form.addEventListener('submit', function(e) {
    e.preventDefault();
    const nombre = form.nombre.value.trim();
    const telefono = form.telefono.value.trim();
    const origen = form.origen.value.trim();
    if (!nombre || !telefono || !origen) {
        alert('Por favor, completa todos los campos.');
        return;
    }
    // Cambia este correo por el tuyo
    const destinatario = 'tucorreo@ejemplo.com';
    const asunto = encodeURIComponent('Inscripción Jardín Maroma');
    const cuerpo = encodeURIComponent(`Nombre: ${nombre}\nTeléfono: ${telefono}\nLugar de origen: ${origen}`);
    window.location.href = `mailto:${destinatario}?subject=${asunto}&body=${cuerpo}`;
});

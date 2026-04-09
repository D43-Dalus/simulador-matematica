// Función principal para cambiar de pestaña
function cargarSeccion(evento, ruta, idSeccion) {
    
    // 1. Manejar estilos visuales de los botones (si hay evento de clic)
    if (evento) {
        document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('activo'));
        evento.currentTarget.classList.add('activo');
    }

    // 2. Traer el archivo HTML correspondiente
    fetch(ruta)
        .then(respuesta => respuesta.text())
        .then(html => {
            const contenedor = document.getElementById('contenedor-principal');
            contenedor.innerHTML = html; // Inyectar el código en la pantalla

            // 3. Forzar a MathJax a leer las fórmulas del nuevo código inyectado
            if (window.MathJax) {
                MathJax.typesetPromise([contenedor]).catch((err) => console.log(err));
            }

            // 4. Si el usuario abrió el simulador, encender sus motores
            if (idSeccion === 'simulador') {
                inicializarSimulador();
            }
        })
        .catch(error => console.error('Error al cargar la sección:', error));
}

// Lógica aislada de tu simulador de la Trinidad Matemática
function inicializarSimulador() {
    const iBase = document.getElementById('inputBase');
    const iExp = document.getElementById('inputExp');
    
    // Si no existen en el DOM, no hacer nada
    if(!iBase || !iExp) return;

    const elems = {
        base: ['valBase', 'sumBase', 'eqPotBase', 'eqRaizRes', 'eqLogBase'],
        exp: ['valExp', 'sumExp', 'eqPotExp', 'eqRaizExp', 'eqLogRes'],
        val: ['sumValor', 'eqPotRes', 'eqRaizValor', 'eqLogValor']
    };

    function actualizar() {
        const b = parseInt(iBase.value);
        const e = parseInt(iExp.value);
        const v = Math.pow(b, e);
        
        // Actualizar valores en pantalla solo si los elementos existen
        elems.base.forEach(id => { let el = document.getElementById(id); if(el) el.textContent = b; });
        elems.exp.forEach(id => { let el = document.getElementById(id); if(el) el.textContent = e; });
        elems.val.forEach(id => { let el = document.getElementById(id); if(el) el.textContent = v; });
    }

    // Volver a colocar los oyentes de eventos
    iBase.addEventListener('input', actualizar); 
    iExp.addEventListener('input', actualizar); 
    actualizar();
}

// Cargar el simulador por defecto en cuanto la página se abra por primera vez
document.addEventListener("DOMContentLoaded", () => {
    cargarSeccion(null, 'tabs/simulador.html', 'simulador');
});
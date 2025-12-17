const app = document.getElementById('app');
const titulo = document.getElementById('titulo');
const subtitulo = document.getElementById('subtitulo');

let estado = 'inicial';
let tiempoInicio = 0;
let idTimeout = null;

app.addEventListener('mousedown', () => {
    if (estado === 'inicial' || estado === 'resultado') {
        iniciarEspera();
    } else if (estado === 'esperando') {
        fallar();
    } else if (estado === 'rojo') {
        finalizar();
    }
});

function iniciarEspera() {
    estado = 'esperando';
    app.className = 'w-full h-full flex flex-col justify-center items-center text-white text-center cursor-pointer select-none transition-colors duration-100 bg-blue-500'; 
    titulo.textContent = 'Espera...';
    subtitulo.textContent = 'Espera al color ROJO';
    
    const tiempoAleatorio = Math.floor(Math.random() * 3000) + 2000;
    
    clearTimeout(idTimeout);
    idTimeout = setTimeout(() => {
        ponerRojo();
    }, tiempoAleatorio);
}

function ponerRojo() {
    estado = 'rojo';
    app.className = 'w-full h-full flex flex-col justify-center items-center text-white text-center cursor-pointer select-none transition-colors duration-100 bg-red-600';
    titulo.textContent = '¡PULSA!';
    subtitulo.textContent = '';
    tiempoInicio = Date.now();
}

function finalizar() {
    const tiempo = Date.now() - tiempoInicio;
    estado = 'resultado';
    app.className = 'w-full h-full flex flex-col justify-center items-center text-white text-center cursor-pointer select-none transition-colors duration-100 bg-blue-500';
    titulo.textContent = tiempo + ' ms';
    subtitulo.textContent = 'Haz click para intentar de nuevo';
}

function fallar() {
    estado = 'resultado';
    clearTimeout(idTimeout);
    app.className = 'w-full h-full flex flex-col justify-center items-center text-white text-center cursor-pointer select-none transition-colors duration-100 bg-blue-500';
    titulo.textContent = '¡Demasiado pronto!';
    subtitulo.textContent = 'Haz click para intentar de nuevo';
}

$(document).ready(function() {
    const $app = $('#app');
    const $titulo = $('#titulo');
    const $subtitulo = $('#subtitulo');

    let estado = 'inicial';
    let tiempoInicio = 0;
    let idTimeout = null;

    const clasesBase = 'w-full h-full flex flex-col justify-center items-center text-white text-center cursor-pointer select-none transition-colors duration-100';
    const claseAzul = 'bg-blue-500';
    const claseRojo = 'bg-red-600';

    $app.on('mousedown', function() {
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
        $app.removeClass(claseRojo).addClass(claseAzul);
        $titulo.text('Espera...');
        $subtitulo.text('Espera al color ROJO');
        
        const tiempoAleatorio = Math.floor(Math.random() * 3000) + 2000;
        
        clearTimeout(idTimeout);
        idTimeout = setTimeout(function() {
            ponerRojo();
        }, tiempoAleatorio);
    }

    function ponerRojo() {
        estado = 'rojo';
        $app.removeClass(claseAzul).addClass(claseRojo);
        $titulo.text('¡PULSA!');
        $subtitulo.text('');
        tiempoInicio = Date.now();
    }

    function finalizar() {
        const tiempo = Date.now() - tiempoInicio;
        estado = 'resultado';
        $app.removeClass(claseRojo).addClass(claseAzul);
        $titulo.text(tiempo + ' ms');
        $subtitulo.text('Haz click para intentar de nuevo');
    }

    function fallar() {
        estado = 'resultado';
        clearTimeout(idTimeout);
        $app.removeClass(claseRojo).addClass(claseAzul);
        $titulo.text('¡Demasiado pronto!');
        $subtitulo.text('Haz click para intentar de nuevo');
    }
});


/* Recuperamos los elementos html */

/* const eventosDelSistema = document.querySelector(''); */

//Primera Funcion agrega unevento dentro de un item li con una clase list group item

function crearEventoEnItem(evento) {
    const nuevoEvento = document.createElement('li');
    nuevoEvento.textContent = evento;
    nuevoEvento.classList.add('list-group-item');
    return nuevoEvento;
}

// Usa la funcion anterior para agregar el evento li a un ul y lo pone de un color 

function actualizarEventoDelSistema(evento, tipo) {
    const listaEventos = document.querySelector('#ul-eventos');
    const nuevoEvento = crearEventoEnItem(evento);

    if (tipo === 'error') {
        nuevoEvento.classList.add('list-group-item-danger'); //Rojo si falla
    } else if (tipo === 'exito') {
        nuevoEvento.classList.add('list-group-item-success'); // Verde si es exito
    }

    // En el caso de que no sea error ni exito lo deja con la clase normal list-group-item y lo agrega
    listaEventos.appendChild(nuevoEvento);
}


function recorrerMazmorra(callback) {
  actualizarEventoDelSistema('🕯️ Entras a la mazmorra. Consultas tu mapa en busca del cofre legendario.'); 

  setTimeout(() => {
    actualizarEventoDelSistema('🧭 Analizas la ruta y eliges el camino más seguro.');
  }, 1000);

  setTimeout(() => {
    actualizarEventoDelSistema('🏃‍♂️✨ Usas Prisa y Sigilo para avanzar entre pasillos estrechos.', 'exito');
    callback(); 
  }, 2000);
}

function enfrentarEnemigos(callback) {
  actualizarEventoDelSistema('👹 Enemigos a la vista… te bloquean el paso.');

  setTimeout(() => {
    actualizarEventoDelSistema('⚔️ Te preparas: guardia arriba y mirada al frente.');
  }, 1000);

  setTimeout(() => {
    actualizarEventoDelSistema('🏆✅ Enemigos derrotados. El camino queda libre.', 'exito');
    callback(); 
  }, 3000);
}


function detectarTrampas(callback) {
  actualizarEventoDelSistema('🔊 Cambias de sala: tu habilidad Sensor detecta trampas peligrosas.');

  setTimeout(() => {
    actualizarEventoDelSistema('🧠 Analizas el entorno: placas de presión y runas antiguas cubren el suelo.');
  }, 1000);

  setTimeout(() => {
    actualizarEventoDelSistema('🧰 Intentas desactivar el mecanismo con extremo cuidado...');

    const exito = Math.random() >= 0.5;

    if (exito) {
      actualizarEventoDelSistema('✅ Trampas desactivadas con éxito. El pasillo es seguro.', 'exito');
    } else {
      actualizarEventoDelSistema('💥 ¡CLACK! Algo salió mal... La trampa se activa.', 'error');
      actualizarEventoDelSistema('🟥 La misión se detiene. No puedes avanzar.', 'error');
    }

    callback(exito); 
  }, 2500);
}

function abrirCofreLegendario(callback) {
  actualizarEventoDelSistema('🗝️ Te acercas al cofre legendario. Una energía antigua emana de él...');

  setTimeout(() => {
    actualizarEventoDelSistema('🔓 El cofre se abre lentamente. Una luz dorada inunda la sala.');
  }, 1500);

  setTimeout(() => {
    actualizarEventoDelSistema('🎁 ¡Botín legendario obtenido! Misión completada :D :D :D.', 'exito');
    callback(); // Este es final
  }, 2500);
}


// Botón Iniciar
document.querySelector('#btnIniciar').addEventListener('click', () => {
  
  document.querySelector('#loading').classList.remove('d-none');
  document.querySelector('#btnIniciar').disabled = true;

  // Una opcion que tengo  seria limpiar logs antes de empezar
  // document.querySelector('#ul-eventos').innerHTML = '';

  // Calback hell 
  recorrerMazmorra(() => {
    enfrentarEnemigos(() => {
      detectarTrampas((exito) => {
        // game over controlado
        if (!exito) {
          document.querySelector('#loading').classList.add('d-none');
          document.querySelector('#btnIniciar').disabled = false;
          return; // corta la ejecucion
        }

        //  final feliz
        abrirCofreLegendario(() => {
          document.querySelector('#loading').classList.add('d-none');
          document.querySelector('#btnIniciar').disabled = false;
        });
      });
    });
  });
});

document.querySelector('#btnLimpiar').addEventListener('click', () => {
  const listaEventos = document.querySelector('#ul-eventos');
  const loading = document.querySelector('#loading');
  const btnIniciar = document.querySelector('#btnIniciar');

  // limpiolos  logs
  listaEventos.innerHTML = '';

  // mensaje original
  actualizarEventoDelSistema('Sistema listo.');

  // resetea 
  loading.classList.add('d-none');
  btnIniciar.disabled = false;
});

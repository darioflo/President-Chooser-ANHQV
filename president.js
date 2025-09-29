const inputOpcion = document.getElementById('name');
const form = document.getElementById('app');
const opciones = [];

// Crear o seleccionar el div para mostrar el resultado
let resultado = document.getElementById('resultado');
if (!resultado) {
  resultado = document.createElement('div');
  resultado.id = 'resultado';
  document.body.appendChild(resultado);
}

// Crear o seleccionar el div para mostrar la lista de opciones
let listaOpciones = document.getElementById('lista-opciones');
if (!listaOpciones) {
  listaOpciones = document.createElement('div');
  listaOpciones.id = 'lista-opciones';
  // Insertar después del formulario
  const appDiv = document.querySelector('.app');
  if (appDiv) {
    appDiv.appendChild(listaOpciones);
  } else {
    document.body.appendChild(listaOpciones);
  }
}

function actualizarListaOpciones() {
  if (opciones.length === 0) {
    listaOpciones.innerHTML = '<em>No hay opciones agregadas.</em>';
  } else {
    listaOpciones.innerHTML =
      '<strong>Opciones:</strong><ul style="margin:8px 0 0 0;padding-left:18px;">' +
      opciones.map(op => `<li>${op}</li>`).join('') +
      '</ul>';
  }
}

function agregarOpcion(nombre) {
  if (nombre && nombre.trim() !== '') {
    opciones.push(nombre.trim());
    actualizarListaOpciones();
    inputOpcion.value = '';
  }
}

function presidentChooserActions() {
  if (opciones.length === 0) {
    resultado.textContent = 'No hay opciones para elegir.';
    return;
  }
  const elegido = opciones[Math.floor(Math.random() * opciones.length)];
  resultado.textContent = `El presidente elegido es: ${elegido}`;
}

form.addEventListener('submit', function (e) {
  e.preventDefault();
  presidentChooserActions();
});

// Inicializar la lista al cargar
actualizarListaOpciones();

// El primer botón es el de agregar opción
const botones = form.querySelectorAll('button');
if (botones.length > 0) {
  botones[0].addEventListener('click', function (e) {
    e.preventDefault();
    agregarOpcion(inputOpcion.value);
  });
}

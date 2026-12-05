// 1. Navegación entre las 3 pantallas
function cambiarPantalla(idPantalla) {
  document.querySelectorAll('.pantalla').forEach(sec => sec.classList.remove('activa'));
  document.getElementById(idPantalla).classList.add('activa');
}

// 2. Funcionalidad con localStorage
const form = document.getElementById('form-ejercicio');
const lista = document.getElementById('lista-ejercicios');
const contador = document.getElementById('contador-ejercicios');

let ejercicios = JSON.parse(localStorage.getItem('gym_ejercicios')) || [];

function renderizarEjercicios() {
  lista.innerHTML = '';
  if (ejercicios.length === 0) {
    lista.innerHTML = '<li style="color:#94a3b8; justify-content:center;">Aún no hay series registradas.</li>';
  } else {
    ejercicios.forEach((item, index) => {
      const li = document.createElement('li');
      li.innerHTML = `
        <span><strong>${item.nombre}</strong>: ${item.peso} kg × ${item.reps} reps</span>
        <button class="btn-borrar" onclick="borrarEjercicio(${index})" aria-label="Eliminar">✕</button>
      `;
      lista.appendChild(li);
    });
  }
  contador.textContent = ejercicios.length;
}

form.addEventListener('submit', (e) => {
  e.preventDefault();
  const nuevo = {
    nombre: document.getElementById('nombre-ejercicio').value.trim(),
    peso: document.getElementById('peso-ejercicio').value,
    reps: document.getElementById('reps-ejercicio').value
  };
  ejercicios.push(nuevo);
  localStorage.setItem('gym_ejercicios', JSON.stringify(ejercicios));
  form.reset();
  renderizarEjercicios();
});

function borrarEjercicio(index) {
  ejercicios.splice(index, 1);
  localStorage.setItem('gym_ejercicios', JSON.stringify(ejercicios));
  renderizarEjercicios();
}

renderizarEjercicios();

// 3. Indicador visual de conexión (Online / Offline)
function actualizarEstadoConexion() {
  const badge = document.getElementById('status-badge');
  if (navigator.onLine) {
    badge.textContent = 'En línea';
    badge.className = 'online';
  } else {
    badge.textContent = 'Sin conexión (Offline)';
    badge.className = 'offline';
  }
}

window.addEventListener('online', actualizarEstadoConexion);
window.addEventListener('offline', actualizarEstadoConexion);
actualizarEstadoConexion();

// 4. Registro del Service Worker
if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('./service-worker.js')
      .then(reg => console.log('Service Worker registrado con éxito:', reg.scope))
      .catch(err => console.error('Error al registrar el Service Worker:', err));
  });
}

# GymTrack PWA 💪

## Descripción del proyecto
**GymTrack** es una Aplicación Web Progresiva (PWA) enfocada en el ámbito fitness y entrenamiento de fuerza. Su función principal permite a los usuarios consultar rutinas base y registrar sus ejercicios, pesos y repeticiones en tiempo real mediante almacenamiento local (`localStorage`), eliminando la dependencia de conexión a internet dentro del gimnasio. La arquitectura PWA se implementó mediante un archivo `manifest.json` configurado en modo `standalone` con íconos adaptables (192x192 y 512x512) para permitir su instalación nativa en dispositivos móviles, junto con un `service-worker.js` que intercepta las peticiones de red y almacena en caché los recursos estáticos esenciales para garantizar disponibilidad completa sin conexión.

## Estructura de archivos
- `index.html`: Estructura principal con 3 pantallas (Inicio, Registro, Rutinas).
- `styles.css`: Estilos responsivos adaptados a dispositivos móviles.
- `app.js`: Navegación entre vistas, persistencia en `localStorage` y registro del Service Worker.
- `manifest.json`: Metadatos e íconos para instalación en pantalla principal.
- `service-worker.js`: Caché de archivos estáticos y soporte offline básico.
- `icons/`: Íconos PNG de 192×192 y 512×512 píxeles.

# Camino al B1

App de práctica para el Cambridge B1 Preliminary al estilo Duolingo: diagnóstico de nivel, 11 unidades semanales, 324 ejercicios, Writing y Speaking con corrección vía Claude (copiar y pegar), sonidos, rachas y festejos.

Es una página estática (sirve en GitHub Pages) y guarda el progreso:
- **Sin cuenta:** en el navegador del dispositivo.
- **Con Google (Firebase):** en la nube, y se sincroniza entre la compu y el celular.

## Archivos

| Archivo | Qué es |
|---|---|
| `index.html` | La app completa (contenido, estilos y lógica) |
| `firebase-config.js` | La configuración de tu proyecto de Firebase (en `null` = sin sincronización) |
| `firebase.js` | Login con Google y guardado en Firestore |
| `firestore.rules` | Reglas de seguridad: cada persona solo lee y escribe su progreso |
| `manifest.webmanifest`, `sw.js`, `icon-*.png` | Para instalarla como app en el celular y que abra sin conexión |

## Puesta en marcha

### 1. Firebase (sincronización)
1. Entrá a <https://console.firebase.google.com> y creá un proyecto (por ejemplo `camino-b1`). Google Analytics no hace falta.
2. **Authentication → Comenzar → Método de acceso → Google → Habilitar.**
3. **Firestore Database → Crear base de datos** (modo producción, ubicación `southamerica-east1` o la que prefieras).
4. En **Firestore → Reglas**, pegá el contenido de `firestore.rules` y publicá.
5. **Configuración del proyecto (engranaje) → Tus apps → Web (`</>`)**, registrá la app y copiá el objeto `firebaseConfig` dentro de `firebase-config.js`:
   ```js
   window.FIREBASE_CONFIG = { apiKey: "...", authDomain: "...", projectId: "...", storageBucket: "...", messagingSenderId: "...", appId: "..." };
   ```
6. **Authentication → Configuración → Dominios autorizados → Agregar dominio:** `TU-USUARIO.github.io`.

### 2. GitHub Pages
1. Creá un repositorio público llamado `camino-b1` en GitHub.
2. Subí estos archivos (desde esta carpeta):
   ```
   git remote add origin https://github.com/TU-USUARIO/camino-b1.git
   git push -u origin main
   ```
3. En el repo: **Settings → Pages → Source: Deploy from a branch → Branch: `main` / `(root)` → Save.**
4. En uno o dos minutos queda en `https://TU-USUARIO.github.io/camino-b1/`.

### 3. Instalar en el celular
- **Android (Chrome):** abrí la página → menú ⋮ → *Agregar a la pantalla principal* / *Instalar app*.
- **iPhone (Safari):** botón Compartir → *Agregar a inicio*.

## Actualizar la app
Cada vez que cambies archivos, subí la versión nueva del número de `CACHE` en `sw.js` (por ejemplo `camino-b1-v2`) para que los celulares tomen los cambios.

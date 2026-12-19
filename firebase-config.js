// Pegá acá la configuración de tu app web de Firebase
// (Consola de Firebase → Configuración del proyecto → Tus apps → Configuración del SDK).
// Estos datos no son secretos: lo que protege el progreso son las reglas de Firestore.
// Mientras esté en null, la app funciona igual pero guarda el progreso solo en el dispositivo.
window.FIREBASE_CONFIG = null;
/* Ejemplo:
window.FIREBASE_CONFIG = {
  apiKey: "...",
  authDomain: "tu-proyecto.firebaseapp.com",
  projectId: "tu-proyecto",
  storageBucket: "tu-proyecto.appspot.com",
  messagingSenderId: "...",
  appId: "..."
};
*/

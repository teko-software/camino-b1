// Sincronización con Firebase (Google + Firestore). La configuración va en firebase-config.js.
const V = 'https://www.gstatic.com/firebasejs/10.12.2/';
const cfg = window.FIREBASE_CONFIG;
if (cfg && cfg.apiKey) {
  try {
    const [{ initializeApp }, A, F] = await Promise.all([import(V + 'firebase-app.js'), import(V + 'firebase-auth.js'), import(V + 'firebase-firestore.js')]);
    const app = initializeApp(cfg);
    const auth = A.getAuth(app);
    const db = F.getFirestore(app);
    window.SYNC = {
      async login() {
        const provider = new A.GoogleAuthProvider();
        try { await A.signInWithPopup(auth, provider); }
        catch (e) {
          if (/popup-blocked|operation-not-supported/.test(e.code || '')) await A.signInWithRedirect(auth, provider);
          else if (!/popup-closed|cancelled-popup/.test(e.code || '')) throw e;
        }
      },
      logout: () => A.signOut(auth),
      async load(uid) { const s = await F.getDoc(F.doc(db, 'users', uid)); return s.exists() ? s.data() : null; },
      save: (uid, data) => F.setDoc(F.doc(db, 'users', uid), { ...data, updatedAt: F.serverTimestamp() })
    };
    A.onAuthStateChanged(auth, u => dispatchEvent(new CustomEvent('sync-user', { detail: u })));
  } catch (e) { console.warn('Sin sincronización:', e); }
}
dispatchEvent(new Event('sync-ready'));

// TS99 runtime configuration (loaded before ts99-data.js).
// firebase: null        -> local test mode (localStorage, this browser only).
// firebase: { ... }     -> real Firebase mode. Paste the web config from the Firebase console
//                          (see firebase/SETUP.bn.md). These values are not secrets; security
//                          comes from firebase/firestore.rules.
window.TS99_CONFIG = { firebase: {
  apiKey: "AIzaSyDrQvrjRmt16QWAu6ADFojmuv3kjRzsiCo",
  authDomain: "ts99-arcade.firebaseapp.com",
  projectId: "ts99-arcade",
  storageBucket: "ts99-arcade.firebasestorage.app",
  messagingSenderId: "993068825672",
  appId: "1:993068825672:web:65a338975efe10a8bb2c7d"
} };

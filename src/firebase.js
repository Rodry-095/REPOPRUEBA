

// Inicializar Firebase (SDK)
import { initializeApp } from "firebase/app";
// Usar el servicio de Autenticación
import { getAuth } from "firebase/auth";
// Usar el servicio de Almacenamiento
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
apiKey: "AIzaSyCqGeA_B-A2ykIFnlLkSX_RqcosV6P62jA",
authDomain: "maquetsmartpropio2.firebaseapp.com",
projectId: "maquetsmartpropio2",
storageBucket: "maquetsmartpropio2.firebasestorage.app",
messagingSenderId: "442831136036",
appId: "1:442831136036:web:2131cc357518811ff3ffb1"
};

const appFirebase = initializeApp(firebaseConfig);

export const authFirebase = getAuth(appFirebase);
export const dbFirebase = getFirestore(appFirebase);

export default appFirebase;
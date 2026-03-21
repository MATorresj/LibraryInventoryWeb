import { initializeApp, FirebaseApp } from 'firebase/app';
import { getAuth, Auth, connectAuthEmulator } from 'firebase/auth';
import { getFirestore, Firestore, connectFirestoreEmulator } from 'firebase/firestore';
import { getStorage, FirebaseStorage, connectStorageEmulator } from 'firebase/storage';
import { getFunctions, Functions, connectFunctionsEmulator } from 'firebase/functions';

/**
 * 🔥 Configuración de Firebase
 *
 * IMPORTANTE: Estas credenciales deben ser las MISMAS que usa la aplicación móvil
 * para compartir la misma base de datos Firestore.
 *
 * Obtener de: Firebase Console > Project Settings > General > Your apps
 */
const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN,
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID,
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID,
  appId: import.meta.env.VITE_FIREBASE_APP_ID,
};

/**
 * Validar que todas las variables de entorno estén configuradas
 */
const validateFirebaseConfig = (): void => {
  const requiredVars = [
    'VITE_FIREBASE_API_KEY',
    'VITE_FIREBASE_AUTH_DOMAIN',
    'VITE_FIREBASE_PROJECT_ID',
    'VITE_FIREBASE_STORAGE_BUCKET',
    'VITE_FIREBASE_MESSAGING_SENDER_ID',
    'VITE_FIREBASE_APP_ID',
  ];

  const missingVars = requiredVars.filter(
    (varName) => !import.meta.env[varName]
  );

  if (missingVars.length > 0) {
    console.error(
      '❌ Faltan las siguientes variables de entorno Firebase:',
      missingVars
    );
    console.error('Por favor configurar en el archivo .env');
    throw new Error(
      `Variables de entorno Firebase faltantes: ${missingVars.join(', ')}`
    );
  }

  console.log('✅ Configuración de Firebase validada correctamente');
};

// Validar configuración
validateFirebaseConfig();

/**
 * Inicializar Firebase App
 */
export const app: FirebaseApp = initializeApp(firebaseConfig);

/**
 * Inicializar servicios de Firebase
 */
export const auth: Auth = getAuth(app);
export const db: Firestore = getFirestore(app);
export const storage: FirebaseStorage = getStorage(app);
export const functions: Functions = getFunctions(app);

/**
 * 🛠️ Conectar a emuladores en desarrollo (opcional)
 * Descomentar para usar emuladores locales de Firebase
 */
if (import.meta.env.DEV && import.meta.env.VITE_USE_FIREBASE_EMULATORS === 'true') {
  console.log('🔧 Conectando a emuladores de Firebase...');

  try {
    connectAuthEmulator(auth, 'http://localhost:9099', { disableWarnings: true });
    connectFirestoreEmulator(db, 'localhost', 8080);
    connectStorageEmulator(storage, 'localhost', 9199);
    connectFunctionsEmulator(functions, 'localhost', 5001);

    console.log('✅ Emuladores de Firebase conectados');
  } catch (error) {
    console.error('❌ Error conectando emuladores:', error);
  }
}

/**
 * 📊 Log de inicialización
 */
console.log('🔥 Firebase inicializado correctamente');
console.log('📱 Proyecto:', firebaseConfig.projectId);
console.log('🌍 Entorno:', import.meta.env.MODE);

/**
 * Exportar configuración para uso en otros archivos
 */
export default app;

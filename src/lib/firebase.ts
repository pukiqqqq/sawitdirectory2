import { initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';

const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY || '',
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN || '',
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID || '',
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET || '',
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID || '',
  appId: import.meta.env.VITE_FIREBASE_APP_ID || '',
};

const isConfigured = !!(firebaseConfig.projectId && firebaseConfig.apiKey);

if (!isConfigured) {
  console.warn('Firebase environment variables are not configured. The app will display UI without backend functionality.');
}

let app: any;
let auth: any;
let db: any;

try {
  app = initializeApp(firebaseConfig);
  auth = getAuth(app);
  db = getFirestore(app);
} catch (error) {
  console.warn('Failed to initialize Firebase. The app will display UI without backend functionality.', error);
  auth = null;
  db = null;
}

export { auth, db, isConfigured };

export interface Mill {
  id: string;
  nama_pabrik: string;
  nama_perusahaan: string;
  provinsi: string;
  kabupaten_kota: string;
  kapasitas_olah: number;
  tahun_operasi: number;
  latitude: number;
  longitude: number;
  createdAt: string;
  updatedAt: string;
  createdBy?: string;
}

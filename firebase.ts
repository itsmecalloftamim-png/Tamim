
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
import { getMessaging, getToken, isSupported } from "firebase/messaging";

const firebaseConfig = {
  apiKey: "AIzaSyB0WQJDdzjXQ5Vk59z67_UTKV-YyaZpr_I",
  authDomain: "golobal-20766.firebaseapp.com",
  projectId: "golobal-20766",
  storageBucket: "golobal-20766.firebasestorage.app",
  messagingSenderId: "45372597708",
  appId: "1:45372597708:web:2b05587a00925de121a969",
  measurementId: "G-PVME9HFJMV"
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);

// Safe initialization for messaging
export const getSafeMessaging = async () => {
  if (typeof window !== 'undefined' && await isSupported()) {
    return getMessaging(app);
  }
  return null;
};

// Helper function to get FCM token
export const requestForToken = async () => {
  try {
    const messaging = await getSafeMessaging();
    if (!messaging) return null;
    
    const currentToken = await getToken(messaging, { 
      vapidKey: 'BIsy6H9-Y2Xz1A_9t7v8R3-L3p_3oY-1B0-9F-7Y9X-9_0_1_2_3_4_5' 
    });
    return currentToken || null;
  } catch (err) {
    console.log('An error occurred while retrieving token. ', err);
    return null;
  }
};

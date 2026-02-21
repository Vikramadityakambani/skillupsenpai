import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getAnalytics } from "firebase/analytics";

// Your web app's Firebase configuration
const firebaseConfig = {
    apiKey: "AIzaSyAEe8KDj1VSTNVcf_AR1C_J-DEf3v9be0U",
    authDomain: "skillupsenpai-d19d2.firebaseapp.com",
    projectId: "skillupsenpai-d19d2",
    storageBucket: "skillupsenpai-d19d2.firebasestorage.app",
    messagingSenderId: "402210364270",
    appId: "1:402210364270:web:94dcc9c0eae14aafebff7f",
    measurementId: "G-9BM0T0QD1B"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Firebase Authentication and get a reference to the service
export const auth = getAuth(app);

// Initialize Analytics (optional, ensure it's supported in the environment)
// We wrap it in a try-catch or check environment support if needed, 
// but standard initialization is usually fine for web.
const analytics = getAnalytics(app);

export default app;


// ==============================
// moodie : Firebase
// ==============================

import { initializeApp }
    from "https://www.gstatic.com/firebasejs/12.15.0/firebase-app.js";

import {
    getAuth,
    GoogleAuthProvider
} from "https://www.gstatic.com/firebasejs/12.15.0/firebase-auth.js";

import { getFirestore }
    from "https://www.gstatic.com/firebasejs/12.15.0/firebase-firestore.js";

// Firebase設定
const firebaseConfig = {
    apiKey: "AIzaSyD-19TDME_siVixdlGvJ9NRK8PUrRgKK6o",
    authDomain: "moodie-a6b4b.firebaseapp.com",
    projectId: "moodie-a6b4b",
    storageBucket: "moodie-a6b4b.firebasestorage.app",
    messagingSenderId: "335148563148",
    appId: "1:335148563148:web:45e4b1545bc4f1f467a069"
};

// Firebase初期化
const app = initializeApp(firebaseConfig);

// Authentication
export const auth = getAuth(app);
export const googleProvider = new GoogleAuthProvider();

// Firestore
export const db = getFirestore(app);

import {
    signInWithPopup,
    onAuthStateChanged,
    signOut
} from "https://www.gstatic.com/firebasejs/12.15.0/firebase-auth.js";
import {
    signInWithPopup,
    signOut
} from "https://www.gstatic.com/firebasejs/12.15.0/firebase-auth.js";

import { auth, googleProvider } from "./firebase.js";

// Googleログイン
export async function loginWithGoogle() {
    try {
        await signInWithPopup(auth, googleProvider);
        window.location.href = "home.html";
    } catch (error) {
        console.error("ログインエラー:", error);
        alert("ログインできませんでした。もう一度試してください。");
    }
}

// ログアウト
export async function logout() {
    try {
        await signOut(auth);
        window.location.href = "../index.html";
    } catch (error) {
        console.error("ログアウトエラー:", error);
    }
}
import { auth, googleProvider } from "./firebase.js";

// Googleログイン
export async function loginWithGoogle() {
    try {
        await signInWithPopup(auth, googleProvider);
        window.location.href = "home.html";
    } catch (error) {
        console.error("ログインエラー:", error);
        alert("ログインできませんでした。もう一度試してください。");
    }
}

// ログアウト
export async function logout() {
    try {
        await signOut(auth);
        window.location.href = "../index.html";
    } catch (error) {
        console.error("ログアウトエラー:", error);
    }
}

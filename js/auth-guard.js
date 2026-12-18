import { onAuthStateChanged } from
    "https://www.gstatic.com/firebasejs/12.15.0/firebase-auth.js";

import { auth } from "./firebase.js";

// ログイン状態を確認
onAuthStateChanged(auth, (user) => {
    if (!user) {
        window.location.href = "../pages/login.html";
    }
});

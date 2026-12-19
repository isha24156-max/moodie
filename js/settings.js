
/* ==============================
   moodie : settings
   ============================== */

// ==============================
// moodie : settings
// ==============================

import { auth } from "./firebase.js";

import {
    onAuthStateChanged
} from "https://www.gstatic.com/firebasejs/12.15.0/firebase-auth.js";

// ==============================
// テーマカラーの設定
// ==============================

const themes = {
    mint: {
        background: "#F5FAF9",
        secondary: "#EAF3F2",
        main: "#DDEDEB",
        accent: "#C6DDE0",
        text: "#718F99",
        border: "#E2ECEB"
    },

    pink: {
        background: "#FCF6F7",
        secondary: "#F8E9ED",
        main: "#F3DDE3",
        accent: "#EBC5D1",
        text: "#A77D8A",
        border: "#F0DFE3"
    },

    lavender: {
        background: "#F8F6FC",
        secondary: "#F0ECF8",
        main: "#E6E0F2",
        accent: "#D2C7E8",
        text: "#887C9F",
        border: "#E7E1F0"
    },

    cream: {
        background: "#FBF9F4",
        secondary: "#F5F0E5",
        main: "#F1E9D8",
        accent: "#E6D7B9",
        text: "#9A896B",
        border: "#EEE7D9"
    }
};

// テーマを画面に反映
function applyTheme(themeName) {
    const theme = themes[themeName];

    if (!theme) return;

    const root = document.documentElement;

    root.style.setProperty("--color-background", theme.background);
    root.style.setProperty("--color-secondary", theme.secondary);
    root.style.setProperty("--color-main", theme.main);
    root.style.setProperty("--color-accent", theme.accent);
    root.style.setProperty("--color-text", theme.text);
    root.style.setProperty("--color-border", theme.border);

    localStorage.setItem("moodie-theme", themeName);

    document.querySelectorAll(".theme-option").forEach(button => {
        button.classList.toggle(
            "selected",
            button.dataset.theme === themeName
        );
    });
}

// 保存済みテーマを読み込む
const savedTheme = localStorage.getItem("moodie-theme") || "mint";
applyTheme(savedTheme);

// テーマカラーの選択
document.querySelectorAll(".theme-option").forEach(button => {
    button.addEventListener("click", () => {
        applyTheme(button.dataset.theme);
    });
});

// ==============================
// フォント設定
// ==============================

const fontSelect = document.getElementById("font-select");

const fonts = {
    zen: '"Zen Maru Gothic", sans-serif',
    sans: 'Arial, "Noto Sans JP", sans-serif',
    serif: '"Yu Mincho", "Hiragino Mincho ProN", serif'
};

// フォントを反映
function applyFont(fontName) {
    const font = fonts[fontName];

    if (!font) return;

    document.documentElement.style.setProperty(
        "--font-family",
        font
    );

    localStorage.setItem("moodie-font", fontName);
}

// 保存済みフォントを読み込む
const savedFont = localStorage.getItem("moodie-font") || "zen";

applyFont(savedFont);

if (fontSelect) {
    fontSelect.value = savedFont;

    fontSelect.addEventListener("change", () => {
        applyFont(fontSelect.value);
    });
}

// ==============================
// 文字サイズ設定
// ==============================

const sizeSelect = document.getElementById("size-select");

const sizes = {
    small: {
        small: "11px",
        normal: "13px",
        large: "15px"
    },
    normal: {
        small: "13px",
        normal: "15px",
        large: "17px"
    },
    large: {
        small: "15px",
        normal: "17px",
        large: "19px"
    }
};

// 文字サイズを反映
function applySize(sizeName) {
    const size = sizes[sizeName];

    if (!size) return;

    const root = document.documentElement;

    root.style.setProperty("--font-size-small", size.small);
    root.style.setProperty("--font-size-normal", size.normal);
    root.style.setProperty("--font-size-large", size.large);

    localStorage.setItem("moodie-size", sizeName);
}

// 保存済みサイズを読み込む
const savedSize = localStorage.getItem("moodie-size") || "normal";

applySize(savedSize);

if (sizeSelect) {
    sizeSelect.value = savedSize;

    sizeSelect.addEventListener("change", () => {
        applySize(sizeSelect.value);
    });
}

// ==============================
// Googleアカウント表示
// ==============================

const accountStatus = document.getElementById("account-status");

onAuthStateChanged(auth, user => {
    if (user) {
        accountStatus.textContent =
            user.email || "Googleアカウントでログイン中";
    } else {
        accountStatus.textContent = "ログインしていません";
    }
});

// テーマカラーの設定
const themes = {
    mint: {
        background: "#F5FAF9",
        secondary: "#EAF3F2",
        main: "#DDEDEB",
        accent: "#C6DDE0",
        text: "#718F99",
        border: "#E2ECEB"
    },

    pink: {
        background: "#FCF6F7",
        secondary: "#F8E9ED",
        main: "#F3DDE3",
        accent: "#EBC5D1",
        text: "#A77D8A",
        border: "#F0DFE3"
    },

    lavender: {
        background: "#F8F6FC",
        secondary: "#F0ECF8",
        main: "#E6E0F2",
        accent: "#D2C7E8",
        text: "#887C9F",
        border: "#E7E1F0"
    },

    cream: {
        background: "#FBF9F4",
        secondary: "#F5F0E5",
        main: "#F1E9D8",
        accent: "#E6D7B9",
        text: "#9A896B",
        border: "#EEE7D9"
    }
};

// テーマを画面に反映
function applyTheme(themeName) {
    const theme = themes[themeName];

    if (!theme) return;

    const root = document.documentElement;

    root.style.setProperty("--color-background", theme.background);
    root.style.setProperty("--color-secondary", theme.secondary);
    root.style.setProperty("--color-main", theme.main);
    root.style.setProperty("--color-accent", theme.accent);
    root.style.setProperty("--color-text", theme.text);
    root.style.setProperty("--color-border", theme.border);

    localStorage.setItem("moodie-theme", themeName);

    document.querySelectorAll(".theme-option").forEach(button => {
        button.classList.toggle(
            "selected",
            button.dataset.theme === themeName
        );
    });
}

// 保存済みテーマを読み込む
const savedTheme = localStorage.getItem("moodie-theme") || "mint";
applyTheme(savedTheme);

// テーマカラーの選択
document.querySelectorAll(".theme-option").forEach(button => {
    button.addEventListener("click", () => {
        applyTheme(button.dataset.theme);
    });
});

// ==============================
// フォント設定
// ==============================

const fontSelect = document.getElementById("font-select");

const fonts = {
    zen: '"Zen Maru Gothic", sans-serif',
    sans: 'Arial, "Noto Sans JP", sans-serif',
    serif: '"Yu Mincho", "Hiragino Mincho ProN", serif'
};

// フォントを反映
function applyFont(fontName) {
    const font = fonts[fontName];

    if (!font) return;

    document.documentElement.style.setProperty(
        "--font-family",
        font
    );

    localStorage.setItem("moodie-font", fontName);
}

// 保存済みフォントを読み込む
const savedFont = localStorage.getItem("moodie-font") || "zen";

applyFont(savedFont);

if (fontSelect) {
    fontSelect.value = savedFont;

    fontSelect.addEventListener("change", () => {
        applyFont(fontSelect.value);
    });
}

// ==============================
// 文字サイズ設定
// ==============================

const sizeSelect = document.getElementById("size-select");

const sizes = {
    small: {
        small: "11px",
        normal: "13px",
        large: "15px"
    },
    normal: {
        small: "13px",
        normal: "15px",
        large: "17px"
    },
    large: {
        small: "15px",
        normal: "17px",
        large: "19px"
    }
};

// 文字サイズを反映
function applySize(sizeName) {
    const size = sizes[sizeName];

    if (!size) return;

    const root = document.documentElement;

    root.style.setProperty("--font-size-small", size.small);
    root.style.setProperty("--font-size-normal", size.normal);
    root.style.setProperty("--font-size-large", size.large);

    localStorage.setItem("moodie-size", sizeName);
}

// 保存済みサイズを読み込む
const savedSize = localStorage.getItem("moodie-size") || "normal";

applySize(savedSize);

if (sizeSelect) {
    sizeSelect.value = savedSize;

    sizeSelect.addEventListener("change", () => {
        applySize(sizeSelect.value);
    });
}


/* ==============================
   moodie : common
   保存したテーマカラーを全
/* ==============================
   moodie : common
   保存したテーマカラーを全ページに反映
   ============================== */

const savedTheme = localStorage.getItem("moodie-theme");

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

const theme = themes[savedTheme] || themes.mint;

const root = document.documentElement;

root.style.setProperty("--color-background", theme.background);
root.style.setProperty("--color-secondary", theme.secondary);
root.style.setProperty("--color-main", theme.main);
root.style.setProperty("--color-accent", theme.accent);
root.style.setProperty("--color-text", theme.text);
root.style.setProperty("--color-border", theme.border);

// ==============================
// フォント設定の共通反映
// ==============================

const savedFont = localStorage.getItem("moodie-font") || "zen";

const fonts = {
    zen: '"Zen Maru Gothic", sans-serif',
    sans: 'Arial, "Noto Sans JP", sans-serif',
    serif: '"Yu Mincho", "Hiragino Mincho ProN", serif'
};

document.documentElement.style.setProperty(
    "--font-family",
    fonts[savedFont] || fonts.zen
);

// ==============================
// 文字サイズ設定の共通反映
// ==============================

const savedSize = localStorage.getItem("moodie-size") || "normal";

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

const size = sizes[savedSize] || sizes.normal;

document.documentElement.style.setProperty("--font-size-small", size.small);
document.documentElement.style.setProperty("--font-size-normal", size.normal);
document.documentElement.style.setProperty("--font-size-large", size.large);ページに反映
   ============================== */

const savedTheme = localStorage.getItem("moodie-theme");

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

const theme = themes[savedTheme] || themes.mint;

const root = document.documentElement;

root.style.setProperty("--color-background", theme.background);
root.style.setProperty("--color-secondary", theme.secondary);
root.style.setProperty("--color-main", theme.main);
root.style.setProperty("--color-accent", theme.accent);
root.style.setProperty("--color-text", theme.text);
root.style.setProperty("--color-border", theme.border);

// ==============================
// フォント設定の共通反映
// ==============================

const savedFont = localStorage.getItem("moodie-font") || "zen";

const fonts = {
    zen: '"Zen Maru Gothic", sans-serif',
    sans: 'Arial, "Noto Sans JP", sans-serif',
    serif: '"Yu Mincho", "Hiragino Mincho ProN", serif'
};

document.documentElement.style.setProperty(
    "--font-family",
    fonts[savedFont] || fonts.zen
);

// ==============================
// 文字サイズ設定の共通反映
// ==============================

const savedSize = localStorage.getItem("moodie-size") || "normal";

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

const size = sizes[savedSize] || sizes.normal;

document.documentElement.style.setProperty("--font-size-small", size.small);
document.documentElement.style.setProperty("--font-size-normal", size.normal);
document.documentElement.style.setProperty("--font-size-large", size.large);

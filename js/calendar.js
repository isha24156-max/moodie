
// ==============================
// moodie : calendar
// ==============================

// HTML要素
// ==============================
// moodie : calendar
// Firestore対応
// ==============================

import { auth } from "./firebase.js";

import {
    getDiaries,
    getMoods
} from "./firestore-data.js";

// HTML要素
const calendarDays = document.getElementById("calendar-days");
const calendarYear = document.getElementById("calendar-year");
const calendarMonth = document.getElementById("calendar-month");

const prevButton = document.getElementById("prev-month");
const nextButton = document.getElementById("next-month");

const yearSelect = document.getElementById("year-select");
const monthSelect = document.getElementById("month-select");

const calendarSection = document.querySelector(".calendar-section");

// 今日の日付
const today = new Date();

// 表示中の年月
let currentYear = today.getFullYear();
let currentMonth = today.getMonth();

// 選択中の日付
let selectedDate = null;

// ポップアップ
let calendarPopup = null;

// Firestoreから取得するデータ
let diaries = [];
let moods = {};

// 気分アイコン
const moodIcons = {
    happy: "../assets/images/mood-happy.svg",
    fun: "../assets/images/mood-fun.svg",
    normal: "../assets/images/mood-normal.svg",
    sad: "../assets/images/mood-sad.svg",
    tired: "../assets/images/mood-tired.svg"
};

// 気分の名前
const moodNames = {
    happy: "うれしい",
    fun: "たのしい",
    normal: "ふつう",
    sad: "かなしい",
    tired: "つかれた"
};

// 年月選択肢
function createSelectOptions() {
    const savedDates = [
        ...diaries.map(diary => diary.date),
        ...Object.keys(moods)
    ];

    const years = new Set([
        today.getFullYear(),
        ...savedDates.map(date => Number(date.split("-")[0]))
    ]);

    yearSelect.innerHTML = [...years]
        .sort((a, b) => b - a)
        .map(year => `<option value="${year}">${year}年</option>`)
        .join("");

    monthSelect.innerHTML = Array.from({ length: 12 }, (_, i) => {
        return `<option value="${i}">${i + 1}月</option>`;
    }).join("");
}

// ポップアップを閉じる
function closeCalendarPopup() {
    if (calendarPopup) {
        calendarPopup.remove();
        calendarPopup = null;
    }

    selectedDate = null;
}

// カレンダー表示
function displayCalendar() {
    calendarYear.textContent = `${currentYear}年`;
    calendarMonth.textContent = `${currentMonth + 1}月`;

    yearSelect.value = currentYear;
    monthSelect.value = currentMonth;

    calendarDays.innerHTML = "";

    const firstDay = new Date(currentYear, currentMonth, 1).getDay();
    const lastDate = new Date(currentYear, currentMonth + 1, 0).getDate();

    // 月初までの空白
    for (let i = 0; i < firstDay; i++) {
        const empty = document.createElement("div");
        empty.className = "calendar-day empty";
        calendarDays.appendChild(empty);
    }

    // 日付
    for (let day = 1; day <= lastDate; day++) {
        const date =
            `${currentYear}-${String(currentMonth + 1).padStart(2, "0")}-${String(day).padStart(2, "0")}`;

        const mood = moods[date];

        const dayDiaries = diaries.filter(
            diary => diary.date === date
        );

        const button = document.createElement("button");
        button.type = "button";
        button.className = "calendar-day";
        button.textContent = day;
        button.dataset.date = date;

        if (
            currentYear === today.getFullYear() &&
            currentMonth === today.getMonth() &&
            day === today.getDate()
        ) {
            button.classList.add("today");
        }

        if (selectedDate === date) {
            button.classList.add("selected");
        }

        // 気分アイコン
        if (mood && moodIcons[mood]) {
            const icon = document.createElement("img");
            icon.src = moodIcons[mood];
            icon.className = "mood-icon";
            icon.alt = moodNames[mood] || "";

            button.appendChild(icon);
        }

        // 日記マーク
        if (dayDiaries.length > 0) {
            const dot = document.createElement("span");
            dot.className = "diary-dot";
            button.appendChild(dot);
        }

        // 日付をクリック
        button.addEventListener("click", () => {
            if (selectedDate === date) {
                closeCalendarPopup();
                displayCalendar();
                return;
            }

            closeCalendarPopup();
            selectedDate = date;
            displayCalendar();

            const selectedButton = calendarDays.querySelector(
                `[data-date="${date}"]`
            );

            displayDateRecord(date, selectedButton);
        });

        calendarDays.appendChild(button);
    }
}

// 日付の近くにポップアップを表示
function displayDateRecord(date, button) {
    const dayDiaries = diaries
        .filter(diary => diary.date === date)
        .sort((a, b) => (a.time || "").localeCompare(b.time || ""));

    const mood = moods[date];

    // 記録がない場合は表示しない
    if (!mood && dayDiaries.length === 0) {
        return;
    }

    const popup = document.createElement("div");
    popup.className = "calendar-popup";

    // 気分
    if (mood && moodNames[mood]) {
        const moodItem = document.createElement("div");
        moodItem.className = "popup-mood";

        const icon = document.createElement("img");
        icon.src = moodIcons[mood];
        icon.alt = "";

        const name = document.createElement("span");
        name.textContent = moodNames[mood];

        moodItem.appendChild(icon);
        moodItem.appendChild(name);
        popup.appendChild(moodItem);
    }

    // 日記の題名
    dayDiaries.forEach(diary => {
        const title = document.createElement("button");
        title.type = "button";
        title.className = "popup-diary";
        title.textContent = diary.title || "タイトルなし";

        title.addEventListener("click", () => {
            sessionStorage.setItem("diaryDetailFrom", "calendar");
            location.href =
                `diary-detail.html?id=${encodeURIComponent(diary.id)}`;
        });

        popup.appendChild(title);
    });

    calendarSection.appendChild(popup);
    calendarPopup = popup;

    // 日付マスの位置を取得
    const buttonRect = button.getBoundingClientRect();
    const sectionRect = calendarSection.getBoundingClientRect();

    const popupWidth = popup.offsetWidth;
    const popupHeight = popup.offsetHeight;

    // 左右の位置
    let left =
        buttonRect.left - sectionRect.left +
        buttonRect.width / 2 - popupWidth / 2;

    left = Math.max(
        8,
        Math.min(left, sectionRect.width - popupWidth - 8)
    );

    // 上下の位置
    let top = buttonRect.bottom - sectionRect.top + 6;

    // 下にはみ出す場合は日付の上に表示
    if (top + popupHeight > calendarSection.clientHeight - 8) {
        top = buttonRect.top - sectionRect.top - popupHeight - 6;
    }

    popup.style.left = `${left}px`;
    popup.style.top = `${top}px`;
}

// 前の月
prevButton.addEventListener("click", () => {
    closeCalendarPopup();

    currentMonth--;

    if (currentMonth < 0) {
        currentMonth = 11;
        currentYear--;
    }

    displayCalendar();
});

// 次の月
nextButton.addEventListener("click", () => {
    closeCalendarPopup();

    currentMonth++;

    if (currentMonth > 11) {
        currentMonth = 0;
        currentYear++;
    }

    displayCalendar();
});

// 年を直接選択
yearSelect.addEventListener("change", () => {
    closeCalendarPopup();
    currentYear = Number(yearSelect.value);
    displayCalendar();
});

// 月を直接選択
monthSelect.addEventListener("change", () => {
    closeCalendarPopup();
    currentMonth = Number(monthSelect.value);
    displayCalendar();
});

// カレンダーの外側をクリックしたら閉じる
document.addEventListener("click", event => {
    if (
        calendarPopup &&
        !event.target.closest(".calendar-popup") &&
        !event.target.closest(".calendar-day")
    ) {
        closeCalendarPopup();
        displayCalendar();
    }
});

// 初期表示
async function initializeCalendar() {
    try {
        // ログイン状態の読み込みを待つ
        await auth.authStateReady();

        if (!auth.currentUser) {
            throw new Error("ログインしていません。");
        }

        // Firestoreから日記と気分を取得
        [diaries, moods] = await Promise.all([
            getDiaries(),
            getMoods()
        ]);

        createSelectOptions();
        displayCalendar();

    } catch (error) {
        console.error("カレンダーの読み込みエラー:", error);
        alert("カレンダーを読み込めませんでした。通信環境を確認してください。");
    }
}

initializeCalendar();

const calendarDays = document.getElementById("calendar-days");
const calendarYear = document.getElementById("calendar-year");
const calendarMonth = document.getElementById("calendar-month");

const prevButton = document.getElementById("prev-month");
const nextButton = document.getElementById("next-month");

const yearSelect = document.getElementById("year-select");
const monthSelect = document.getElementById("month-select");

const calendarSection = document.querySelector(".calendar-section");

// 今日の日付
const today = new Date();

// 表示中の年月
let currentYear = today.getFullYear();
let currentMonth = today.getMonth();

// 選択中の日付
let selectedDate = null;

// ポップアップ
let calendarPopup = null;

// 日記データ
const diaries = JSON.parse(localStorage.getItem("moodie-diaries")) || [];

// 気分アイコン
const moodIcons = {
    happy: "../assets/images/mood-happy.svg",
    fun: "../assets/images/mood-fun.svg",
    normal: "../assets/images/mood-normal.svg",
    sad: "../assets/images/mood-sad.svg",
    tired: "../assets/images/mood-tired.svg"
};

// 気分の名前
const moodNames = {
    happy: "うれしい",
    fun: "たのしい",
    normal: "ふつう",
    sad: "かなしい",
    tired: "つかれた"
};

// 年月選択肢
function createSelectOptions() {
    const savedDates = [
        ...diaries.map(diary => diary.date),
        ...Object.keys(localStorage)
            .filter(key => key.startsWith("moodie-mood-"))
            .map(key => key.replace("moodie-mood-", ""))
    ];

    const years = new Set([
        today.getFullYear(),
        ...savedDates.map(date => Number(date.split("-")[0]))
    ]);

    yearSelect.innerHTML = [...years]
        .sort((a, b) => b - a)
        .map(year => `<option value="${year}">${year}年</option>`)
        .join("");

    monthSelect.innerHTML = Array.from({ length: 12 }, (_, i) => {
        return `<option value="${i}">${i + 1}月</option>`;
    }).join("");
}

// ポップアップを閉じる
function closeCalendarPopup() {
    if (calendarPopup) {
        calendarPopup.remove();
        calendarPopup = null;
    }

    selectedDate = null;
}

// カレンダー表示
function displayCalendar() {
    calendarYear.textContent = `${currentYear}年`;
    calendarMonth.textContent = `${currentMonth + 1}月`;

    yearSelect.value = currentYear;
    monthSelect.value = currentMonth;

    calendarDays.innerHTML = "";

    const firstDay = new Date(currentYear, currentMonth, 1).getDay();
    const lastDate = new Date(currentYear, currentMonth + 1, 0).getDate();

    // 月初までの空白
    for (let i = 0; i < firstDay; i++) {
        const empty = document.createElement("div");
        empty.className = "calendar-day empty";
        calendarDays.appendChild(empty);
    }

    // 日付
    for (let day = 1; day <= lastDate; day++) {
        const date =
            `${currentYear}-${String(currentMonth + 1).padStart(2, "0")}-${String(day).padStart(2, "0")}`;

        const mood = localStorage.getItem(`moodie-mood-${date}`);

        const dayDiaries = diaries.filter(
            diary => diary.date === date
        );

        const button = document.createElement("button");
        button.type = "button";
        button.className = "calendar-day";
        button.textContent = day;
        button.dataset.date = date;

        if (
            currentYear === today.getFullYear() &&
            currentMonth === today.getMonth() &&
            day === today.getDate()
        ) {
            button.classList.add("today");
        }

        if (selectedDate === date) {
            button.classList.add("selected");
        }

        // 気分アイコン
        if (mood && moodIcons[mood]) {
            const icon = document.createElement("img");
            icon.src = moodIcons[mood];
            icon.className = "mood-icon";
            icon.alt = moodNames[mood] || "";

            button.appendChild(icon);
        }

        // 日記マーク
        if (dayDiaries.length > 0) {
            const dot = document.createElement("span");
            dot.className = "diary-dot";
            button.appendChild(dot);
        }

        // 日付をクリック
        button.addEventListener("click", () => {
            if (selectedDate === date) {
                closeCalendarPopup();
                displayCalendar();
                return;
            }

            closeCalendarPopup();
            selectedDate = date;
            displayCalendar();

            const selectedButton = calendarDays.querySelector(
                `[data-date="${date}"]`
            );

            displayDateRecord(date, selectedButton);
        });

        calendarDays.appendChild(button);
    }
}

// 日付の近くにポップアップを表示
function displayDateRecord(date, button) {
    const dayDiaries = diaries
        .filter(diary => diary.date === date)
        .sort((a, b) => (a.time || "").localeCompare(b.time || ""));

    const mood = localStorage.getItem(`moodie-mood-${date}`);

    // 記録がない場合は表示しない
    if (!mood && dayDiaries.length === 0) {
        return;
    }

    const popup = document.createElement("div");
    popup.className = "calendar-popup";

    // 気分
    if (mood && moodNames[mood]) {
        const moodItem = document.createElement("div");
        moodItem.className = "popup-mood";

        moodItem.innerHTML = `
            <img src="${moodIcons[mood]}" alt="">
            <span>${moodNames[mood]}</span>
        `;

        popup.appendChild(moodItem);
    }

    // 日記の題名
    dayDiaries.forEach(diary => {
        const title = document.createElement("button");
        title.type = "button";
        title.className = "popup-diary";
        title.textContent = diary.title || "タイトルなし";

        title.addEventListener("click", () => {
            sessionStorage.setItem("diaryDetailFrom", "calendar");
            location.href =
                `diary-detail.html?id=${encodeURIComponent(diary.id)}`;
        });

        popup.appendChild(title);
    });

    calendarSection.appendChild(popup);
    calendarPopup = popup;

    // 日付マスの位置を取得
    const buttonRect = button.getBoundingClientRect();
    const sectionRect = calendarSection.getBoundingClientRect();

    const popupWidth = popup.offsetWidth;
    const popupHeight = popup.offsetHeight;

    // 左右の位置
    let left =
        buttonRect.left - sectionRect.left +
        buttonRect.width / 2 - popupWidth / 2;

    left = Math.max(
        8,
        Math.min(left, sectionRect.width - popupWidth - 8)
    );

    // 上下の位置
    let top = buttonRect.bottom - sectionRect.top + 6;

    // 下にはみ出す場合は日付の上に表示
    if (top + popupHeight > calendarSection.clientHeight - 8) {
        top = buttonRect.top - sectionRect.top - popupHeight - 6;
    }

    popup.style.left = `${left}px`;
    popup.style.top = `${top}px`;
}

// 前の月
prevButton.addEventListener("click", () => {
    closeCalendarPopup();

    currentMonth--;

    if (currentMonth < 0) {
        currentMonth = 11;
        currentYear--;
    }

    displayCalendar();
});

// 次の月
nextButton.addEventListener("click", () => {
    closeCalendarPopup();

    currentMonth++;

    if (currentMonth > 11) {
        currentMonth = 0;
        currentYear++;
    }

    displayCalendar();
});

// 年を直接選択
yearSelect.addEventListener("change", () => {
    closeCalendarPopup();
    currentYear = Number(yearSelect.value);
    displayCalendar();
});

// 月を直接選択
monthSelect.addEventListener("change", () => {
    closeCalendarPopup();
    currentMonth = Number(monthSelect.value);
    displayCalendar();
});

// カレンダーの外側をクリックしたら閉じる
document.addEventListener("click", event => {
    if (
        calendarPopup &&
        !event.target.closest(".calendar-popup") &&
        !event.target.closest(".calendar-day")
    ) {
        closeCalendarPopup();
        displayCalendar();
    }
});

// HTML対策
function escapeHTML(value) {
    return String(value).replace(/[&<>"']/g, char => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;"
    })[char]);
}

// 初期表示
createSelectOptions();
displayCalendar();

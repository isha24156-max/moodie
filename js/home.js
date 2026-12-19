
// ==============================
// moodie : home
// 気分選択
// ==============================

// ==============================
// moodie : home
// ホーム画面・Firestore対応
// ==============================

import { auth } from "./firebase.js";

import {
    getDiaries,
    getMood,
    saveMood
} from "./firestore-data.js";

// ログイン状態の読み込みを待つ
async function waitForUser() {
    await auth.authStateReady();

    const user = auth.currentUser;

    if (!user) {
        throw new Error("ログインしていません。");
    }

    return user;
}

// HTML要素
const moodOptions = document.getElementById("mood-options");
const moodHint = document.getElementById("mood-hint");
const selectedMood = document.getElementById("selected-mood");
const selectedMoodIcon = document.getElementById("selected-mood-icon");
const selectedMoodName = document.getElementById("selected-mood-name");
const changeMoodButton = document.getElementById("change-mood");

// 気分の種類
const moods = {
    happy: {
        name: "うれしい",
        icon: "../assets/images/mood-happy.svg"
    },
    fun: {
        name: "たのしい",
        icon: "../assets/images/mood-fun.svg"
    },
    normal: {
        name: "ふつう",
        icon: "../assets/images/mood-normal.svg"
    },
    sad: {
        name: "かなしい",
        icon: "../assets/images/mood-sad.svg"
    },
    tired: {
        name: "つかれた",
        icon: "../assets/images/mood-tired.svg"
    }
};

// 今日の日付
function getToday() {
    const today = new Date();

    const year = today.getFullYear();
    const month = String(today.getMonth() + 1).padStart(2, "0");
    const day = String(today.getDate()).padStart(2, "0");

    return `${year}-${month}-${day}`;
}

// 気分を画面に表示
function showMood(moodKey) {
    const mood = moods[moodKey];

    if (!mood) return;

    selectedMoodIcon.src = mood.icon;
    selectedMoodName.textContent = mood.name;

    moodOptions.hidden = true;
    moodHint.hidden = true;
    selectedMood.hidden = false;
}

// 気分を選択・保存
let savingMood = false;

moodOptions.querySelectorAll(".mood-option").forEach(button => {
    button.addEventListener("click", async () => {
        const moodKey = button.dataset.mood;

        if (!moods[moodKey] || savingMood) return;

        savingMood = true;

        try {
            await saveMood(getToday(), moodKey);
            showMood(moodKey);

        } catch (error) {
            console.error("気分の保存エラー:", error);
            alert("気分を保存できませんでした。通信環境を確認してください。");

        } finally {
            savingMood = false;
        }
    });
});

// 気分を変更
changeMoodButton.addEventListener("click", () => {
    selectedMood.hidden = true;
    moodOptions.hidden = false;
    moodHint.hidden = false;
});

// 今日の日付と曜日
function displayToday() {
    const today = new Date();

    const year = today.getFullYear();
    const month = today.getMonth() + 1;
    const day = today.getDate();

    const weekdays = ["日", "月", "火", "水", "木", "金", "土"];

    document.getElementById("today-date").textContent =
        `${year}年${month}月${day}日（${weekdays[today.getDay()]}）`;
}

displayToday();

// 今日のひとこと
const messages = [
    "今日も自分のペースで。",
    "小さな幸せを見つけよう。",
    "何気ない一日も、大切な思い出。",
    "今日はどんな一日だった？",
    "明日は明日の風が吹く。",
    "頑張りすぎなくても大丈夫。",
    "ゆっくり過ごす日があってもいい。",
    "今日の自分を大切に。",
    "何でもない日も、きっと特別。",
    "明日も素敵な一日になりますように。"
];

function displayTodayMessage() {
    const dateNumber = Number(getToday().replaceAll("-", ""));
    const messageIndex = dateNumber % messages.length;

    document.getElementById("today-message").textContent =
        messages[messageIndex];
}

displayTodayMessage();

// 日記の保存完了メッセージ
if (sessionStorage.getItem("diarySaved")) {
    sessionStorage.removeItem("diarySaved");

    const message = document.createElement("div");
    message.className = "save-message";
    message.textContent = "保存しました";

    document.body.appendChild(message);

    setTimeout(() => {
        message.classList.add("show");
    }, 100);

    setTimeout(() => {
        message.remove();
    }, 2500);
}

// HTMLとして解釈されないようにする
function escapeHTML(value) {
    return String(value).replace(/[&<>"']/g, char => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;"
    })[char]);
}

// 今日の日記を表示
function displayTodayDiaries(diaries) {
    const todayDiaries = document.getElementById("today-diaries");
    const today = getToday();

    const filteredDiaries = diaries
        .filter(diary => diary.date === today)
        .sort((a, b) => (a.time || "").localeCompare(b.time || ""));

    todayDiaries.innerHTML = "";

    if (filteredDiaries.length === 0) {
        todayDiaries.innerHTML = `
            <div class="empty-diary card">
                <p>まだ日記がありません</p>
                <span>今日の出来事を残してみよう。</span>
            </div>
        `;
        return;
    }

    filteredDiaries.forEach(diary => {
        const diaryCard = document.createElement("a");
        diaryCard.className = "diary-item card";
        diaryCard.href =
            `diary-detail.html?id=${encodeURIComponent(diary.id)}`;

        const title = diary.title
            ? `<h3>${escapeHTML(diary.title)}</h3>`
            : "";

        diaryCard.innerHTML = `
            <p class="diary-item-time">${escapeHTML(diary.time || "")}</p>
            ${title}
            <p class="diary-item-content">${escapeHTML(diary.content || "")}</p>
        `;

        todayDiaries.appendChild(diaryCard);
    });
}

// 初期読み込み
async function initializeHome() {
    try {
        await waitForUser();

        // Firestoreから日記と今日の気分を取得
        const [diaries, mood] = await Promise.all([
            getDiaries(),
            getMood(getToday())
        ]);

        displayTodayDiaries(diaries);

        if (mood && moods[mood]) {
            showMood(mood);
        }

    } catch (error) {
        console.error("ホーム画面の読み込みエラー:", error);
        alert("データを読み込めませんでした。通信環境を確認してください。");
    }
}

initializeHome();

const moodOptions = document.getElementById("mood-options");
const moodHint = document.getElementById("mood-hint");
const selectedMood = document.getElementById("selected-mood");
const selectedMoodIcon = document.getElementById("selected-mood-icon");
const selectedMoodName = document.getElementById("selected-mood-name");
const changeMoodButton = document.getElementById("change-mood");

// 気分の種類
const moods = {
    happy: {
        name: "うれしい",
        icon: "../assets/images/mood-happy.svg"
    },
    fun: {
        name: "たのしい",
        icon: "../assets/images/mood-fun.svg"
    },
    normal: {
        name: "ふつう",
        icon: "../assets/images/mood-normal.svg"
    },
    sad: {
        name: "かなしい",
        icon: "../assets/images/mood-sad.svg"
    },
    tired: {
        name: "つかれた",
        icon: "../assets/images/mood-tired.svg"
    }
};

// 今日の日付を取得
function getToday() {
    const today = new Date();
    const year = today.getFullYear();
    const month = String(today.getMonth() + 1).padStart(2, "0");
    const day = String(today.getDate()).padStart(2, "0");

    return `${year}-${month}-${day}`;
}

// 今日の気分を保存するキー
const moodStorageKey = `moodie-mood-${getToday()}`;

// 気分を画面に表示
function showMood(moodKey) {
    const mood = moods[moodKey];

    if (!mood) return;

    // アイコンと名前を表示
    selectedMoodIcon.src = mood.icon;
    selectedMoodName.textContent = mood.name;

    // 選択状態を切り替え
    moodOptions.hidden = true;
    moodHint.hidden = true;
    selectedMood.hidden = false;

    // 選択した気分を保存
    localStorage.setItem(moodStorageKey, moodKey);
}

// 気分を選択
moodOptions.querySelectorAll(".mood-option").forEach(button => {
    button.addEventListener("click", () => {
        const moodKey = button.dataset.mood;
        showMood(moodKey);
    });
});

// 気分を変更
changeMoodButton.addEventListener("click", () => {
    selectedMood.hidden = true;
    moodOptions.hidden = false;
    moodHint.hidden = false;
});

// 保存済みの気分を読み込む
const savedMood = localStorage.getItem(moodStorageKey);

if (savedMood && moods[savedMood]) {
    showMood(savedMood);
}

// 今日の日付と曜日を表示
function displayToday() {
    const today = new Date();

    const year = today.getFullYear();
    const month = today.getMonth() + 1;
    const day = today.getDate();

    const weekdays = ["日", "月", "火", "水", "木", "金", "土"];
    const weekday = weekdays[today.getDay()];

    document.getElementById("today-date").textContent =
        `${year}年${month}月${day}日（${weekday}）`;
}

displayToday();

// 今日のひとこと
const messages = [
    "今日も自分のペースで。",
    "小さな幸せを見つけよう。",
    "何気ない一日も、大切な思い出。",
    "今日はどんな一日だった？",
    "明日は明日の風が吹く。",
    "頑張りすぎなくても大丈夫。",
    "ゆっくり過ごす日があってもいい。",
    "今日の自分を大切に。",
    "何でもない日も、きっと特別。",
    "明日も素敵な一日になりますように。"
];

// 日付をもとにメッセージを決める
function displayTodayMessage() {
    const today = getToday();

    const dateNumber = Number(today.replaceAll("-", ""));
    const messageIndex = dateNumber % messages.length;

    document.getElementById("today-message").textContent =
        messages[messageIndex];
}

displayTodayMessage();

// 日記の保存完了メッセージ
if (sessionStorage.getItem("diarySaved")) {
    sessionStorage.removeItem("diarySaved");

    const message = document.createElement("div");
    message.className = "save-message";
    message.textContent = "保存しました";

    document.body.appendChild(message);

    setTimeout(() => {
        message.classList.add("show");
    }, 100);

    setTimeout(() => {
        message.remove();
    }, 2500);
}

// ==============================
// 今日の日記を表示
// ==============================

function displayTodayDiaries() {
    const todayDiaries = document.getElementById("today-diaries");

    // 保存した日記を取得
    const diaries = JSON.parse(localStorage.getItem("moodie-diaries")) || [];

    // 今日の日記だけを取得して時間順に並べる
    const today = getToday();

    const filteredDiaries = diaries
        .filter(diary => diary.date === today)
        .sort((a, b) => a.time.localeCompare(b.time));

    // 表示をリセット
    todayDiaries.innerHTML = "";

    // 日記がない場合
    if (filteredDiaries.length === 0) {
        todayDiaries.innerHTML = `
            <div class="empty-diary card">
                <p>まだ日記がありません</p>
                <span>今日の出来事を残してみよう。</span>
            </div>
        `;
        return;
    }

    // 日記を表示
    filteredDiaries.forEach(diary => {
        const diaryCard = document.createElement("a");
        diaryCard.className = "diary-item card";
        diaryCard.href = `diary-detail.html?id=${encodeURIComponent(diary.id)}`;
    
        const title = diary.title
            ? `<h3>${escapeHTML(diary.title)}</h3>`
            : "";
    
        diaryCard.innerHTML = `
            <p class="diary-item-time">${escapeHTML(diary.time)}</p>
            ${title}
            <p class="diary-item-content">${escapeHTML(diary.content)}</p>
        `;
    
        todayDiaries.appendChild(diaryCard);
    });
}

// HTMLとして解釈されないようにする
function escapeHTML(value) {
    return String(value).replace(/[&<>"']/g, char => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;"
    })[char]);
}

displayTodayDiaries();

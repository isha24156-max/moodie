
// ==============================
// moodie : diary
// 日記の新規作成・編集
// Firestore対応
// ==============================

import { auth } from "./firebase.js";

import {
    getDiaries,
    saveDiary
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
const diaryDate = document.getElementById("diary-date");
const diaryTime = document.getElementById("diary-time");
const diaryTitle = document.getElementById("diary-title");
const diaryContent = document.getElementById("diary-content");
const characterCount = document.getElementById("character-count");
const diaryForm = document.getElementById("diary-form");

// URLから日記IDを取得
const params = new URLSearchParams(window.location.search);
const diaryId = params.get("id");

// 日付と時間を自動入力
function setCurrentDateTime() {
    const now = new Date();

    const year = now.getFullYear();
    const month = String(now.getMonth() + 1).padStart(2, "0");
    const day = String(now.getDate()).padStart(2, "0");

    const hours = String(now.getHours()).padStart(2, "0");
    const minutes = String(now.getMinutes()).padStart(2, "0");

    diaryDate.value = `${year}-${month}-${day}`;
    diaryTime.value = `${hours}:${minutes}`;
}

// 文字数を表示
function updateCharacterCount() {
    characterCount.textContent = diaryContent.value.length;
}

// 初期化
async function initializeDiary() {
    try {
        await waitForUser();

        // Firestoreから日記を取得
        const diaries = await getDiaries();

        // 編集する日記を取得
        const editDiary = diaryId
            ? diaries.find(diary => diary.id === diaryId)
            : null;

        // 編集モード
        if (diaryId && !editDiary) {
            alert("日記が見つかりませんでした。");
            window.location.href = "home.html";
            return;
        }

        if (editDiary) {
            diaryDate.value = editDiary.date;
            diaryTime.value = editDiary.time;
            diaryTitle.value = editDiary.title || "";
            diaryContent.value = editDiary.content || "";

            document.querySelector(".diary-header h1").textContent =
                "日記を編集";

            diaryForm.querySelector("button[type='submit']").textContent =
                "変更を保存";

        } else {
            // 新規作成
            setCurrentDateTime();
        }

        updateCharacterCount();

        // 入力するたびに文字数を更新
        diaryContent.addEventListener("input", updateCharacterCount);

        // 日記を保存
        diaryForm.addEventListener("submit", async event => {
            event.preventDefault();

            const submitButton =
                diaryForm.querySelector("button[type='submit']");

            submitButton.disabled = true;

            const diary = {
                ...(editDiary ? { id: editDiary.id } : {}),
                date: diaryDate.value,
                time: diaryTime.value,
                title: diaryTitle.value.trim(),
                content: diaryContent.value.trim()
            };

            try {
                await saveDiary(diary);

                sessionStorage.setItem("diarySaved", "true");
                window.location.href = "home.html";

            } catch (error) {
                console.error("日記の保存エラー:", error);
                alert("日記を保存できませんでした。通信環境を確認してください。");
                submitButton.disabled = false;
            }
        });

    } catch (error) {
        console.error("日記画面の読み込みエラー:", error);
        alert("日記を読み込めませんでした。もう一度ログインしてください。");
        window.location.href = "../pages/login.html";
    }
}

initializeDiary();


// ==============================
// moodie : diary detail
// 日記詳細表示・編集・削除
// Firestore対応
// ==============================

import { auth } from "./firebase.js";

import {
    getDiaries,
    deleteDiary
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

// URLから日記IDを取得
const params = new URLSearchParams(window.location.search);
const diaryId = params.get("id");

// HTML要素
const detailDate = document.getElementById("detail-date");
const detailTime = document.getElementById("detail-time");
const detailTitle = document.getElementById("detail-title");
const detailContent = document.getElementById("detail-content");

const editButton = document.getElementById("edit-diary");
const deleteButton = document.getElementById("delete-diary");

const deleteModal = document.getElementById("delete-modal");
const cancelDelete = document.getElementById("cancel-delete");
const confirmDelete = document.getElementById("confirm-delete");

const backButton = document.getElementById("detail-back");

// 日付を整形
function formatDate(dateString) {
    const [year, month, day] = dateString.split("-").map(Number);
    const date = new Date(year, month - 1, day);

    const weekdays = ["日", "月", "火", "水", "木", "金", "土"];

    return `${year}年${month}月${day}日（${weekdays[date.getDay()]}）`;
}

// 日記データ
let diary = null;

// 初期化
async function initializeDetail() {
    try {
        await waitForUser();

        const diaries = await getDiaries();

        diary = diaries.find(item => item.id === diaryId);

        if (!diary) {
            detailDate.textContent = "日記が見つかりません";
            editButton.disabled = true;
            deleteButton.disabled = true;
            return;
        }

        // 日記を表示
        detailDate.textContent = formatDate(diary.date);
        detailTime.textContent = diary.time || "";
        detailTitle.textContent = diary.title || "";
        detailContent.textContent = diary.content || "";

    } catch (error) {
        console.error("日記の読み込みエラー:", error);
        alert("日記を読み込めませんでした。");
        window.location.href = "../pages/login.html";
    }
}

// 編集
editButton.addEventListener("click", () => {
    if (!diary) return;

    window.location.href =
        `diary-edit.html?id=${encodeURIComponent(diaryId)}`;
});

// 削除確認を表示
deleteButton.addEventListener("click", () => {
    if (!diary) return;

    deleteModal.hidden = false;
});

// キャンセル
cancelDelete.addEventListener("click", () => {
    deleteModal.hidden = true;
});

// 削除を確定
confirmDelete.addEventListener("click", async () => {
    if (!diary) return;

    confirmDelete.disabled = true;

    try {
        await deleteDiary(diaryId);
        window.location.href = "home.html";

    } catch (error) {
        console.error("日記の削除エラー:", error);
        alert("日記を削除できませんでした。");
        confirmDelete.disabled = false;
    }
});

// 背景を押したときも閉じる
deleteModal.addEventListener("click", event => {
    if (event.target === deleteModal) {
        deleteModal.hidden = true;
    }
});

// 戻るボタン
backButton.addEventListener("click", () => {
    const from = sessionStorage.getItem("diaryDetailFrom");

    if (from === "list") {
        sessionStorage.removeItem("diaryDetailFrom");
        window.location.href = "diary-list.html";

    } else if (from === "calendar") {
        sessionStorage.removeItem("diaryDetailFrom");
        window.location.href = "calendar.html";

    } else {
        window.location.href = "home.html";
    }
});

initializeDetail();

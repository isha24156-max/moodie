
// ==============================
// moodie : diary detail
// 日記詳細表示・編集・削除
// ==============================

// 保存した日記を取得
let diaries = JSON.parse(localStorage.getItem("moodie-diaries")) || [];

// URLから日記IDを取得
const params = new URLSearchParams(window.location.search);
const diaryId = params.get("id");

// 該当する日記を探す
const diary = diaries.find(item => item.id === diaryId);

// HTML要素
const detailDate = document.getElementById("detail-date");
const detailTime = document.getElementById("detail-time");
const detailTitle = document.getElementById("detail-title");
const detailContent = document.getElementById("detail-content");

// 日付を表示
function formatDate(dateString) {
    const [year, month, day] = dateString.split("-").map(Number);
    const date = new Date(year, month - 1, day);

    const weekdays = ["日", "月", "火", "水", "木", "金", "土"];

    return `${year}年${month}月${day}日（${weekdays[date.getDay()]}）`;
}

// 日記を表示
if (diary) {
    detailDate.textContent = formatDate(diary.date);
    detailTime.textContent = diary.time;
    detailTitle.textContent = diary.title;
    detailContent.textContent = diary.content;
} else {
    detailDate.textContent = "日記が見つかりません";
}

// 日記を編集
const editButton = document.getElementById("edit-diary");

editButton.addEventListener("click", () => {
    if (!diary) return;

    window.location.href = `diary-edit.html?id=${encodeURIComponent(diaryId)}`;
});

// 日記を削除
const deleteButton = document.getElementById("delete-diary");
const deleteModal = document.getElementById("delete-modal");
const cancelDelete = document.getElementById("cancel-delete");
const confirmDelete = document.getElementById("confirm-delete");

// 削除ボタンを押したとき
deleteButton.addEventListener("click", () => {
    if (!diary) return;

    deleteModal.hidden = false;
});

// キャンセル
cancelDelete.addEventListener("click", () => {
    deleteModal.hidden = true;
});

// 削除を確定
confirmDelete.addEventListener("click", () => {
    diaries = diaries.filter(item => item.id !== diaryId);

    localStorage.setItem("moodie-diaries", JSON.stringify(diaries));

    window.location.href = "home.html";
});

// 背景を押したときも閉じる
deleteModal.addEventListener("click", (event) => {
    if (event.target === deleteModal) {
        deleteModal.hidden = true;
    }
});

// 戻るボタン
const backButton = document.getElementById("detail-back");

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

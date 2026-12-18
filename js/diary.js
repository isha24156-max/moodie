
// ==============================
// moodie : diary
// 日記の新規作成・編集
// ==============================

// 入力欄を取得
const diaryDate = document.getElementById("diary-date");
const diaryTime = document.getElementById("diary-time");
const diaryTitle = document.getElementById("diary-title");
const diaryContent = document.getElementById("diary-content");
const characterCount = document.getElementById("character-count");
const diaryForm = document.getElementById("diary-form");

// URLから日記IDを取得
const params = new URLSearchParams(window.location.search);
const diaryId = params.get("id");

// 保存済みの日記を取得
let diaries = JSON.parse(localStorage.getItem("moodie-diaries")) || [];

// 編集する日記を取得
const editDiary = diaryId
    ? diaries.find(diary => diary.id === diaryId)
    : null;

// 現在の日付と時間を取得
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

// 編集モードの場合
if (editDiary) {
    diaryDate.value = editDiary.date;
    diaryTime.value = editDiary.time;
    diaryTitle.value = editDiary.title;
    diaryContent.value = editDiary.content;

    document.querySelector(".diary-header h1").textContent = "日記を編集";
    diaryForm.querySelector("button[type='submit']").textContent = "変更を保存";
} else {
    // 新規作成の場合
    setCurrentDateTime();
}

// ページを開いたときに実行
updateCharacterCount();

// 入力するたびに文字数を更新
diaryContent.addEventListener("input", updateCharacterCount);

// 日記を保存
diaryForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const diary = {
        id: editDiary ? editDiary.id : Date.now().toString(),
        date: diaryDate.value,
        time: diaryTime.value,
        title: diaryTitle.value.trim(),
        content: diaryContent.value.trim()
    };

    if (editDiary) {
        // 既存の日記を更新
        const index = diaries.findIndex(item => item.id === diaryId);
        diaries[index] = diary;
    } else {
        // 新しい日記を追加
        diaries.push(diary);
    }

    // 保存
    localStorage.setItem("moodie-diaries", JSON.stringify(diaries));

    // ホーム画面に戻る
    sessionStorage.setItem("diarySaved", "true");
    window.location.href = "home.html";
});


// ==============================
// moodie : diary list
// 年・月・日ごとの一覧
// ==============================

// 保存した日記を取得
const diaries = JSON.parse(localStorage.getItem("moodie-diaries")) || [];

// HTML要素
const yearList = document.getElementById("year-list");
const monthList = document.getElementById("month-list");

const viewOptions = document.querySelectorAll(".view-option");
const viewSlider = document.querySelector(".view-slider");

// 現在選択している年月
let selectedYear = null;
let selectedMonth = null;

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

// 切り替えボタン
function changeView(view) {
    viewOptions.forEach(button => {
        button.classList.toggle("active", button.dataset.view === view);
    });

    const positions = {
        year: 0,
        month: 1,
        day: 2
    };

    viewSlider.style.transform =
        `translateX(${positions[view] * 40}px)`;

    // 記録がある日付を取得
    const dates = [
        ...diaries.map(diary => diary.date),
        ...Object.keys(localStorage)
            .filter(key => key.startsWith("moodie-mood-"))
            .map(key => key.replace("moodie-mood-", ""))
    ];

    const sortedDates = [...new Set(dates)]
        .sort((a, b) => b.localeCompare(a));

    // 最新の記録がある年月
    if (sortedDates.length > 0) {
        const [latestYear, latestMonth] = sortedDates[0].split("-");

        if (!selectedYear) {
            selectedYear = latestYear;
        }

        if (!selectedMonth) {
            selectedMonth = latestMonth;
        }
    }

    if (view === "year") {
        displayYears();

    } else if (view === "month") {
        if (selectedYear) {
            displayMonths(selectedYear);
        } else {
            displayYears();
        }

    } else if (view === "day") {
        if (selectedYear && selectedMonth) {
            displayDays(selectedYear, selectedMonth);
        } else if (selectedYear) {
            displayMonths(selectedYear);
        } else {
            displayYears();
        }
    }
}

// 切り替えボタンのイベント
viewOptions.forEach(button => {
    button.addEventListener("click", () => {
        changeView(button.dataset.view);
    });
});

// 年一覧
function displayYears() {
    yearList.hidden = false;
    monthList.hidden = true;

    yearList.innerHTML = "";

    // 日記と気分の両方から日付を取得
    const dates = [
        ...diaries.map(diary => diary.date),
        ...Object.keys(localStorage)
            .filter(key => key.startsWith("moodie-mood-"))
            .map(key => key.replace("moodie-mood-", ""))
    ];

    const years = [...new Set(
        dates.map(date => date.split("-")[0])
    )].sort((a, b) => Number(b) - Number(a));

    if (years.length === 0) {
        yearList.innerHTML = `
            <p class="empty-message">まだ記録がありません</p>
        `;
        return;
    }

    years.forEach(year => {
        const item = document.createElement("div");
        item.className = "year-item";

        item.innerHTML = `
            <span>${year}年</span>
            <span class="arrow">›</span>
        `;

        item.addEventListener("click", () => {
            selectedYear = year;
            selectedMonth = null;
            changeView("month");
        });

        yearList.appendChild(item);
    });
}

// 月一覧
function displayMonths(year) {
    yearList.hidden = true;
    monthList.hidden = false;

    selectedYear = year;

    monthList.innerHTML = `
        <h2 class="selected-year">${year}年</h2>
        <div class="month-items" id="month-items"></div>
    `;

    const monthItems = document.getElementById("month-items");

    // 日記と気分の両方から月を取得
    const dates = [
        ...diaries.map(diary => diary.date),
        ...Object.keys(localStorage)
            .filter(key => key.startsWith("moodie-mood-"))
            .map(key => key.replace("moodie-mood-", ""))
    ];

    const months = [...new Set(
        dates
            .filter(date => date.startsWith(`${year}-`))
            .map(date => date.split("-")[1])
    )].sort((a, b) => Number(b) - Number(a));

    if (months.length === 0) {
        monthItems.innerHTML = `
            <p class="empty-message">まだ記録がありません</p>
        `;
        return;
    }

    months.forEach(month => {
        const item = document.createElement("div");
        item.className = "year-item";

        item.innerHTML = `
            <span>${Number(month)}月</span>
            <span class="arrow">›</span>
        `;

        item.addEventListener("click", () => {
            selectedMonth = month;
            changeView("day");
        });

        monthItems.appendChild(item);
    });
}

// 日一覧
function displayDays(year, month) {
    yearList.hidden = true;
    monthList.hidden = false;

    selectedYear = year;
    selectedMonth = month;

    monthList.innerHTML = `
        <h2 class="selected-year">${year}年 ${Number(month)}月</h2>
        <div class="month-items" id="day-items"></div>
    `;

    const dayItems = document.getElementById("day-items");

    // その月の日付を取得
    const dates = new Set([
        ...diaries
            .filter(diary => diary.date.startsWith(`${year}-${month}-`))
            .map(diary => diary.date),

        ...Object.keys(localStorage)
            .filter(key => key.startsWith("moodie-mood-"))
            .map(key => key.replace("moodie-mood-", ""))
            .filter(date => date.startsWith(`${year}-${month}-`))
    ]);

    const sortedDates = [...dates].sort((a, b) => b.localeCompare(a));

    if (sortedDates.length === 0) {
        dayItems.innerHTML = `
            <p class="empty-message">まだ記録がありません</p>
        `;
        return;
    }

    sortedDates.forEach(date => {
        const day = Number(date.split("-")[2]);

        const dayDiaries = diaries.filter(
            diary => diary.date === date
        );

        const mood = localStorage.getItem(`moodie-mood-${date}`);

        const item = document.createElement("div");
        item.className = "day-item year-item";

        item.innerHTML = `
            <div class="day-info">
                <span class="day-number">${day}日</span>
                ${mood && moodIcons[mood]
                    ? `<img src="${moodIcons[mood]}" class="day-mood-icon" alt="">`
                    : ""}
            </div>
            <div class="day-titles">
                ${dayDiaries
                    .sort((a, b) => (a.time || "").localeCompare(b.time || ""))
                    .map(diary => `
                        <p>
                            <span class="day-diary-time">${escapeHTML(diary.time || "")}</span>
                            ${escapeHTML(diary.title || "タイトルなし")}
                        </p>
                    `).join("")}
            </div>
            <span class="arrow">›</span>
        `;

        // 日付をタップしたとき
        item.addEventListener("click", () => {
            displayDateEntries(date);
        });

        dayItems.appendChild(item);
    });
}

// 選択した日の記録を表示
function displayDateEntries(date) {
    const dayDiaries = diaries
        .filter(diary => diary.date === date)
        .sort((a, b) => (a.time || "").localeCompare(b.time || ""));

    const mood = localStorage.getItem(`moodie-mood-${date}`);

    const [year, month, day] = date.split("-");

    monthList.innerHTML = `
        <h2 class="selected-year">${year}年 ${Number(month)}月 ${Number(day)}日</h2>
        <button type="button" class="back-button" id="back-to-days">
            ← 日一覧に戻る
        </button>
        <div class="month-items" id="date-entries"></div>
    `;

    const entries = document.getElementById("date-entries");

    // 気分を表示
    if (mood && moodNames[mood]) {
        entries.innerHTML = `
            <div class="year-item">
                <div class="mood-display">
                    <img src="${moodIcons[mood]}" class="day-mood-icon" alt="">
                    <span>${moodNames[mood]}</span>
                </div>
            </div>
        `;
    }

    // 日記がない場合
    if (dayDiaries.length === 0 && !mood) {
        entries.innerHTML = `
            <p class="empty-message">この日の記録はありません</p>
        `;
    }

    // 日記一覧
    dayDiaries.forEach(diary => {
        const item = document.createElement("div");
        item.className = "year-item";

        item.innerHTML = `
            <div>
                <span>${escapeHTML(diary.time || "")}</span>
                <p>${escapeHTML(diary.title || "タイトルなし")}</p>
            </div>
            <span class="arrow">›</span>
        `;

        item.addEventListener("click", () => {
            sessionStorage.setItem("diaryDetailFrom", "list");
        
            location.href =
                `diary-detail.html?id=${encodeURIComponent(diary.id)}`;
        });

        entries.appendChild(item);
    });

    // 日一覧に戻る
    document.getElementById("back-to-days").addEventListener("click", () => {
        displayDays(selectedYear, selectedMonth);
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

// 最初に年一覧を表示
changeView("year");

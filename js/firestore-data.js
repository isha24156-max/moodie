
// ==============================
// moodie : Firestore data
// 日記・気分の保存と取得
// ==============================

import { auth, db } from "./firebase.js";

import {
    collection,
    doc,
    getDoc,
    getDocs,
    setDoc,
    deleteDoc
} from "https://www.gstatic.com/firebasejs/12.15.0/firebase-firestore.js";

// ログイン状態を確認してユーザーIDを取得
async function getUserId() {
    await auth.authStateReady();

    const user = auth.currentUser;

    if (!user) {
        throw new Error("ログイン情報を取得できませんでした。");
    }

    return user.uid;
}

// ==============================
// 日記
// ==============================

// 日記をすべて取得
export async function getDiaries() {
    const userId = await getUserId();

    const diaryCollection = collection(
        db,
        "users",
        userId,
        "diaries"
    );

    const snapshot = await getDocs(diaryCollection);

    return snapshot.docs.map(document => ({
        id: document.id,
        ...document.data()
    }));
}

// 日記を保存・更新
export async function saveDiary(diary) {
    const userId = await getUserId();

    // 編集なら既存ID、新規ならFirestoreの自動ID
    const diaryRef = diary.id
        ? doc(db, "users", userId, "diaries", diary.id)
        : doc(collection(db, "users", userId, "diaries"));

    const { id, ...diaryData } = diary;

    await setDoc(diaryRef, diaryData);

    return diaryRef.id;
}

// 日記を削除
export async function deleteDiary(diaryId) {
    const userId = await getUserId();

    const diaryRef = doc(
        db,
        "users",
        userId,
        "diaries",
        diaryId
    );

    await deleteDoc(diaryRef);
}

// ==============================
// 気分
// ==============================

// 気分をすべて取得
export async function getMoods() {
    const userId = await getUserId();

    const moodCollection = collection(
        db,
        "users",
        userId,
        "moods"
    );

    const snapshot = await getDocs(moodCollection);

    const moods = {};

    snapshot.docs.forEach(document => {
        moods[document.id] = document.data().mood;
    });

    return moods;
}

// 指定した日の気分を取得
export async function getMood(date) {
    const userId = await getUserId();

    const moodRef = doc(
        db,
        "users",
        userId,
        "moods",
        date
    );

    const snapshot = await getDoc(moodRef);

    return snapshot.exists()
        ? snapshot.data().mood
        : null;
}

// 気分を保存・更新
export async function saveMood(date, mood) {
    const userId = await getUserId();

    const moodRef = doc(
        db,
        "users",
        userId,
        "moods",
        date
    );

    await setDoc(moodRef, {
        mood: mood
    });
}

// 気分を削除
export async function deleteMood(date) {
    const userId = await getUserId();

    const moodRef = doc(
        db,
        "users",
        userId,
        "moods",
        date
    );

    await deleteDoc(moodRef);
}

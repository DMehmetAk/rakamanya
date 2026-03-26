import {
  doc,
  setDoc,
  getDoc,
  updateDoc,
  increment,
  serverTimestamp,
  collection,
} from 'firebase/firestore';
import { db } from './firebase';
import { GameMode } from '../engines/types';

export interface UserProfile {
  displayName: string;
  totalScore: number;
  createdAt: unknown;
}

export interface GameProgress {
  highScore: number;
  questionsAnswered: number;
  correctAnswers: number;
  currentLevel: number;
  stars: number;
}

export const createUserProfile = async (uid: string, displayName: string) => {
  const ref = doc(db, 'users', uid);
  await setDoc(ref, {
    displayName,
    totalScore: 0,
    createdAt: serverTimestamp(),
  });
};

export const getUserProfile = async (uid: string): Promise<UserProfile | null> => {
  const snap = await getDoc(doc(db, 'users', uid));
  return snap.exists() ? (snap.data() as UserProfile) : null;
};

export const saveGameScore = async (
  uid: string,
  mode: GameMode,
  score: number,
  correct: number,
  total: number
) => {
  const progressRef = doc(db, 'users', uid, 'progress', mode);
  const snap = await getDoc(progressRef);

  if (snap.exists()) {
    const data = snap.data() as GameProgress;
    await updateDoc(progressRef, {
      highScore: Math.max(data.highScore, score),
      questionsAnswered: increment(total),
      correctAnswers: increment(correct),
      currentLevel: Math.max(data.currentLevel, Math.floor(correct / 5) + 1),
      stars: Math.min(3, Math.max(data.stars, correct >= total ? 3 : correct >= total * 0.7 ? 2 : 1)),
    });
  } else {
    await setDoc(progressRef, {
      highScore: score,
      questionsAnswered: total,
      correctAnswers: correct,
      currentLevel: Math.floor(correct / 5) + 1,
      stars: correct >= total ? 3 : correct >= total * 0.7 ? 2 : 1,
    });
  }

  // Update total score
  await updateDoc(doc(db, 'users', uid), {
    totalScore: increment(score),
  });
};

export const getGameProgress = async (
  uid: string,
  mode: GameMode
): Promise<GameProgress | null> => {
  const snap = await getDoc(doc(db, 'users', uid, 'progress', mode));
  return snap.exists() ? (snap.data() as GameProgress) : null;
};

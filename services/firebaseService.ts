import { UserProgress, UserLevel } from '../types';
import { INITIAL_ACHIEVEMENTS } from '../constants';

/**
 * SAFE STUB IMPLEMENTATION
 * This file has been neutralized for the Google AI Studio environment.
 * All Firebase SDK imports and logic have been removed to prevent white screen crashes.
 */

const STORAGE_KEY = 'itqan_user_progress';

// Initial fallback data for new users
const initialUserProgress: Omit<UserProgress, 'id'> = {
    currentSurah: 1,
    totalAyahsMemorized: 842,
    lightPoints: 1240,
    streak: 12,
    level: UserLevel.BEGINNER,
    achievements: INITIAL_ACHIEVEMENTS,
};

/**
 * Safely fetches user progress from LocalStorage instead of Firestore.
 */
export async function getUserProgress(userId: string): Promise<UserProgress> {
    try {
        const savedData = localStorage.getItem(STORAGE_KEY);
        if (savedData) {
            return JSON.parse(savedData) as UserProgress;
        }

        // Return initial data if nothing is saved
        const newUserProgress = { id: userId, ...initialUserProgress };
        localStorage.setItem(STORAGE_KEY, JSON.stringify(newUserProgress));
        return newUserProgress;
    } catch (error) {
        console.warn("[Itqan] Local storage read failed, using defaults.");
        return { id: userId, ...initialUserProgress } as UserProgress;
    }
}

/**
 * Safely updates user progress in LocalStorage instead of Firestore.
 */
export async function updateUserProgress(userId: string, data: Partial<Omit<UserProgress, 'id'>>) {
    try {
        const savedData = localStorage.getItem(STORAGE_KEY);
        let progress: UserProgress;

        if (savedData) {
            progress = { ...JSON.parse(savedData), ...data };
        } else {
            progress = { id: userId, ...initialUserProgress, ...data } as UserProgress;
        }

        localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
    } catch (error) {
        console.error("[Itqan] Local update failed:", error);
    }
}

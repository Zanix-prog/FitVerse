import { UserProfile, WorkoutPlan, MealPlan, ProgressEntry, Badge } from '@/types/fitness';

const STORAGE_KEYS = {
  USER_PROFILE: 'fitverse_user_profile',
  WORKOUT_PLANS: 'fitverse_workout_plans',
  MEAL_PLANS: 'fitverse_meal_plans',
  PROGRESS: 'fitverse_progress',
  BADGES: 'fitverse_badges',
  AUTH_TOKEN: 'fitverse_auth_token',
  CURRENT_USER_ID: 'fitverse_current_user_id',
};

export const storage = {
  getUserProfile: (): UserProfile | null => {
    if (typeof window === 'undefined') return null;
    const data = localStorage.getItem(STORAGE_KEYS.USER_PROFILE);
    return data ? JSON.parse(data) : null;
  },

  setUserProfile: (profile: UserProfile): void => {
    if (typeof window === 'undefined') return;
    localStorage.setItem(STORAGE_KEYS.USER_PROFILE, JSON.stringify(profile));
  },

  getWorkoutPlans: (): WorkoutPlan[] => {
    if (typeof window === 'undefined') return [];
    const data = localStorage.getItem(STORAGE_KEYS.WORKOUT_PLANS);
    return data ? JSON.parse(data) : [];
  },

  setWorkoutPlans: (plans: WorkoutPlan[]): void => {
    if (typeof window === 'undefined') return;
    localStorage.setItem(STORAGE_KEYS.WORKOUT_PLANS, JSON.stringify(plans));
  },

  addWorkoutPlan: (plan: WorkoutPlan): void => {
    const plans = storage.getWorkoutPlans();
    plans.push(plan);
    storage.setWorkoutPlans(plans);
  },

  getMealPlans: (): MealPlan[] => {
    if (typeof window === 'undefined') return [];
    const data = localStorage.getItem(STORAGE_KEYS.MEAL_PLANS);
    return data ? JSON.parse(data) : [];
  },

  setMealPlans: (plans: MealPlan[]): void => {
    if (typeof window === 'undefined') return;
    localStorage.setItem(STORAGE_KEYS.MEAL_PLANS, JSON.stringify(plans));
  },

  addMealPlan: (plan: MealPlan): void => {
    const plans = storage.getMealPlans();
    plans.push(plan);
    storage.setMealPlans(plans);
  },

  getProgress: (): ProgressEntry[] => {
    if (typeof window === 'undefined') return [];
    const data = localStorage.getItem(STORAGE_KEYS.PROGRESS);
    return data ? JSON.parse(data) : [];
  },

  setProgress: (progress: ProgressEntry[]): void => {
    if (typeof window === 'undefined') return;
    localStorage.setItem(STORAGE_KEYS.PROGRESS, JSON.stringify(progress));
  },

  addProgress: (entry: ProgressEntry): void => {
    const progress = storage.getProgress();
    progress.push(entry);
    storage.setProgress(progress);
  },

  getBadges: (): Badge[] => {
    if (typeof window === 'undefined') return [];
    const data = localStorage.getItem(STORAGE_KEYS.BADGES);
    return data ? JSON.parse(data) : [];
  },

  setBadges: (badges: Badge[]): void => {
    if (typeof window === 'undefined') return;
    localStorage.setItem(STORAGE_KEYS.BADGES, JSON.stringify(badges));
  },

  getAuthToken: (): string | null => {
    if (typeof window === 'undefined') return null;
    return localStorage.getItem(STORAGE_KEYS.AUTH_TOKEN);
  },

  setAuthToken: (token: string): void => {
    if (typeof window === 'undefined') return;
    localStorage.setItem(STORAGE_KEYS.AUTH_TOKEN, token);
  },

  getCurrentUserId: (): string | null => {
    if (typeof window === 'undefined') return null;
    return localStorage.getItem(STORAGE_KEYS.CURRENT_USER_ID);
  },

  setCurrentUserId: (userId: string): void => {
    if (typeof window === 'undefined') return;
    localStorage.setItem(STORAGE_KEYS.CURRENT_USER_ID, userId);
  },

  clearAll: (): void => {
    if (typeof window === 'undefined') return;
    Object.values(STORAGE_KEYS).forEach(key => {
      localStorage.removeItem(key);
    });
  },
};

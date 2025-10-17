export interface UserProfile {
  id: string;
  name: string;
  email: string;
  age: number;
  height: number;
  weight: number;
  gender: 'male' | 'female' | 'other';
  fitnessGoal: 'lose_weight' | 'build_muscle' | 'stay_fit' | 'improve_endurance';
  equipment: string[];
  isPro: boolean;
  createdAt: Date;
}

export interface OnboardingData {
  name: string;
  age: number;
  height: number;
  weight: number;
  gender: 'male' | 'female' | 'other';
  fitnessGoal: 'lose_weight' | 'build_muscle' | 'stay_fit' | 'improve_endurance';
  equipment: string[];
}

export interface Exercise {
  id: string;
  name: string;
  sets: number;
  reps: number;
  restTime: number;
  duration?: number;
  targetMuscles: string[];
  difficulty: 'beginner' | 'intermediate' | 'advanced';
  instructions: string[];
  imageUrl?: string;
  videoUrl?: string;
}

export interface WorkoutPlan {
  id: string;
  userId: string;
  date: string;
  dayOfWeek: string;
  exercises: Exercise[];
  totalDuration: number;
  caloriesBurn: number;
  completed: boolean;
  completedAt?: Date;
}

export interface Meal {
  id: string;
  name: string;
  type: 'breakfast' | 'lunch' | 'dinner' | 'snack';
  calories: number;
  protein: number;
  carbs: number;
  fats: number;
  ingredients: string[];
  instructions: string[];
  imageUrl?: string;
  prepTime: number;
}

export interface MealPlan {
  id: string;
  userId: string;
  date: string;
  meals: Meal[];
  totalCalories: number;
  totalProtein: number;
  totalCarbs: number;
  totalFats: number;
}

export interface ProgressEntry {
  id: string;
  userId: string;
  date: string;
  weight: number;
  caloriesBurned: number;
  workoutsCompleted: number;
  streak: number;
}

export interface Badge {
  id: string;
  name: string;
  description: string;
  icon: string;
  unlockedAt?: Date;
  requirement: {
    type: 'streak' | 'workouts' | 'calories' | 'weight_loss';
    value: number;
  };
}

export interface AIFeedback {
  type: 'posture' | 'form' | 'motivation';
  severity: 'info' | 'warning' | 'success';
  message: string;
  timestamp: Date;
}

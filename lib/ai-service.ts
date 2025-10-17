import { OnboardingData, WorkoutPlan, MealPlan, Exercise, Meal } from '@/types/fitness';

export async function generateWorkoutPlan(userData: OnboardingData, date: string): Promise<WorkoutPlan> {
  const apiKey = process.env.OPENAI_API_KEY;
  
  if (!apiKey) {
    return generateMockWorkoutPlan(userData, date);
  }

  try {
    const response = await fetch('https://api.openai.com/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${apiKey}`,
      },
      body: JSON.stringify({
        model: 'gpt-3.5-turbo',
        messages: [
          {
            role: 'system',
            content: 'You are a professional fitness coach. Generate workout plans in JSON format.',
          },
          {
            role: 'user',
            content: `Generate a workout plan for: ${JSON.stringify(userData)}. Return only valid JSON with exercises array containing: name, sets, reps, restTime, targetMuscles, difficulty, instructions.`,
          },
        ],
        temperature: 0.7,
      }),
    });

    const data = await response.json();
    const content = data.choices[0].message.content;
    const parsedData = JSON.parse(content);
    
    return {
      id: `workout-${Date.now()}`,
      userId: 'current-user',
      date,
      dayOfWeek: new Date(date).toLocaleDateString('en-US', { weekday: 'long' }),
      exercises: parsedData.exercises,
      totalDuration: parsedData.exercises.reduce((acc: number, ex: Exercise) => acc + (ex.sets * 2), 0),
      caloriesBurn: parsedData.exercises.length * 50,
      completed: false,
    };
  } catch (error) {
    console.error('AI generation failed, using mock data:', error);
    return generateMockWorkoutPlan(userData, date);
  }
}

export async function generateMealPlan(userData: OnboardingData, date: string): Promise<MealPlan> {
  const apiKey = process.env.OPENAI_API_KEY;
  
  if (!apiKey) {
    return generateMockMealPlan(userData, date);
  }

  try {
    const response = await fetch('https://api.openai.com/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${apiKey}`,
      },
      body: JSON.stringify({
        model: 'gpt-3.5-turbo',
        messages: [
          {
            role: 'system',
            content: 'You are a professional nutritionist. Generate meal plans in JSON format.',
          },
          {
            role: 'user',
            content: `Generate a daily meal plan for: ${JSON.stringify(userData)}. Return only valid JSON with meals array containing: name, type, calories, protein, carbs, fats, ingredients, instructions, prepTime.`,
          },
        ],
        temperature: 0.7,
      }),
    });

    const data = await response.json();
    const content = data.choices[0].message.content;
    const parsedData = JSON.parse(content);
    
    return {
      id: `meal-${Date.now()}`,
      userId: 'current-user',
      date,
      meals: parsedData.meals,
      totalCalories: parsedData.meals.reduce((acc: number, m: Meal) => acc + m.calories, 0),
      totalProtein: parsedData.meals.reduce((acc: number, m: Meal) => acc + m.protein, 0),
      totalCarbs: parsedData.meals.reduce((acc: number, m: Meal) => acc + m.carbs, 0),
      totalFats: parsedData.meals.reduce((acc: number, m: Meal) => acc + m.fats, 0),
    };
  } catch (error) {
    console.error('AI generation failed, using mock data:', error);
    return generateMockMealPlan(userData, date);
  }
}

function generateMockWorkoutPlan(userData: OnboardingData, date: string): WorkoutPlan {
  const exercises: Exercise[] = userData.fitnessGoal === 'build_muscle' ? [
    {
      id: '1',
      name: 'Barbell Bench Press',
      sets: 4,
      reps: 10,
      restTime: 90,
      targetMuscles: ['Chest', 'Triceps', 'Shoulders'],
      difficulty: 'intermediate',
      instructions: ['Lie on bench', 'Grip barbell slightly wider than shoulders', 'Lower to chest', 'Press up explosively'],
    },
    {
      id: '2',
      name: 'Squats',
      sets: 4,
      reps: 12,
      restTime: 120,
      targetMuscles: ['Quadriceps', 'Glutes', 'Core'],
      difficulty: 'intermediate',
      instructions: ['Stand with feet shoulder-width', 'Lower hips back and down', 'Keep chest up', 'Drive through heels to stand'],
    },
    {
      id: '3',
      name: 'Deadlifts',
      sets: 3,
      reps: 8,
      restTime: 120,
      targetMuscles: ['Back', 'Glutes', 'Hamstrings'],
      difficulty: 'advanced',
      instructions: ['Stand with feet hip-width', 'Grip barbell', 'Keep back straight', 'Lift by extending hips'],
    },
  ] : userData.fitnessGoal === 'lose_weight' ? [
    {
      id: '1',
      name: 'Burpees',
      sets: 3,
      reps: 15,
      restTime: 60,
      targetMuscles: ['Full Body', 'Cardio'],
      difficulty: 'intermediate',
      instructions: ['Start standing', 'Drop to plank', 'Do push-up', 'Jump feet to hands', 'Jump up'],
    },
    {
      id: '2',
      name: 'Mountain Climbers',
      sets: 3,
      reps: 20,
      restTime: 45,
      targetMuscles: ['Core', 'Cardio', 'Shoulders'],
      difficulty: 'beginner',
      instructions: ['Start in plank', 'Drive knees to chest alternating', 'Keep core tight', 'Maintain steady pace'],
    },
    {
      id: '3',
      name: 'Jump Rope',
      sets: 4,
      reps: 60,
      duration: 60,
      restTime: 30,
      targetMuscles: ['Cardio', 'Calves', 'Coordination'],
      difficulty: 'beginner',
      instructions: ['Hold rope handles', 'Jump with both feet', 'Keep jumps small', 'Maintain rhythm'],
    },
  ] : [
    {
      id: '1',
      name: 'Push-ups',
      sets: 3,
      reps: 15,
      restTime: 60,
      targetMuscles: ['Chest', 'Triceps', 'Core'],
      difficulty: 'beginner',
      instructions: ['Start in plank position', 'Lower chest to ground', 'Keep elbows at 45 degrees', 'Push back up'],
    },
    {
      id: '2',
      name: 'Lunges',
      sets: 3,
      reps: 12,
      restTime: 60,
      targetMuscles: ['Quadriceps', 'Glutes', 'Balance'],
      difficulty: 'beginner',
      instructions: ['Step forward', 'Lower back knee', 'Keep front knee over ankle', 'Push back to start'],
    },
    {
      id: '3',
      name: 'Plank',
      sets: 3,
      reps: 1,
      duration: 45,
      restTime: 45,
      targetMuscles: ['Core', 'Shoulders', 'Back'],
      difficulty: 'beginner',
      instructions: ['Forearms on ground', 'Body in straight line', 'Engage core', 'Hold position'],
    },
  ];

  return {
    id: `workout-${Date.now()}`,
    userId: 'current-user',
    date,
    dayOfWeek: new Date(date).toLocaleDateString('en-US', { weekday: 'long' }),
    exercises,
    totalDuration: exercises.reduce((acc, ex) => acc + (ex.sets * 2), 0),
    caloriesBurn: exercises.length * 80,
    completed: false,
  };
}

function generateMockMealPlan(userData: OnboardingData, date: string): MealPlan {
  const meals: Meal[] = userData.fitnessGoal === 'build_muscle' ? [
    {
      id: '1',
      name: 'Protein Power Breakfast',
      type: 'breakfast',
      calories: 520,
      protein: 42,
      carbs: 45,
      fats: 18,
      ingredients: ['4 eggs', '2 slices whole wheat toast', '1 avocado', 'spinach'],
      instructions: ['Scramble eggs with spinach', 'Toast bread', 'Top with sliced avocado'],
      prepTime: 15,
    },
    {
      id: '2',
      name: 'Grilled Chicken & Quinoa Bowl',
      type: 'lunch',
      calories: 650,
      protein: 55,
      carbs: 62,
      fats: 18,
      ingredients: ['6oz chicken breast', '1 cup quinoa', 'mixed vegetables', 'olive oil'],
      instructions: ['Grill chicken', 'Cook quinoa', 'Sauté vegetables', 'Combine in bowl'],
      prepTime: 25,
    },
    {
      id: '3',
      name: 'Salmon with Sweet Potato',
      type: 'dinner',
      calories: 580,
      protein: 48,
      carbs: 52,
      fats: 22,
      ingredients: ['6oz salmon fillet', '1 large sweet potato', 'asparagus', 'lemon'],
      instructions: ['Bake salmon at 400°F', 'Roast sweet potato', 'Steam asparagus', 'Serve with lemon'],
      prepTime: 30,
    },
  ] : userData.fitnessGoal === 'lose_weight' ? [
    {
      id: '1',
      name: 'Greek Yogurt Parfait',
      type: 'breakfast',
      calories: 320,
      protein: 25,
      carbs: 38,
      fats: 8,
      ingredients: ['1 cup Greek yogurt', 'mixed berries', 'granola', 'honey'],
      instructions: ['Layer yogurt and berries', 'Top with granola', 'Drizzle honey'],
      prepTime: 5,
    },
    {
      id: '2',
      name: 'Turkey & Veggie Wrap',
      type: 'lunch',
      calories: 380,
      protein: 32,
      carbs: 42,
      fats: 10,
      ingredients: ['whole wheat wrap', '4oz turkey breast', 'lettuce', 'tomato', 'hummus'],
      instructions: ['Spread hummus on wrap', 'Layer turkey and vegetables', 'Roll tightly'],
      prepTime: 10,
    },
    {
      id: '3',
      name: 'Grilled Fish Tacos',
      type: 'dinner',
      calories: 420,
      protein: 38,
      carbs: 45,
      fats: 12,
      ingredients: ['white fish', 'corn tortillas', 'cabbage slaw', 'lime', 'salsa'],
      instructions: ['Grill fish', 'Warm tortillas', 'Assemble with slaw and salsa', 'Squeeze lime'],
      prepTime: 20,
    },
  ] : [
    {
      id: '1',
      name: 'Oatmeal Energy Bowl',
      type: 'breakfast',
      calories: 380,
      protein: 15,
      carbs: 58,
      fats: 12,
      ingredients: ['1 cup oats', 'almond milk', 'banana', 'almonds', 'cinnamon'],
      instructions: ['Cook oats with almond milk', 'Top with sliced banana', 'Add almonds and cinnamon'],
      prepTime: 10,
    },
    {
      id: '2',
      name: 'Mediterranean Salad',
      type: 'lunch',
      calories: 450,
      protein: 28,
      carbs: 42,
      fats: 20,
      ingredients: ['mixed greens', 'chickpeas', 'feta cheese', 'olives', 'olive oil', 'lemon'],
      instructions: ['Combine greens and chickpeas', 'Add feta and olives', 'Dress with olive oil and lemon'],
      prepTime: 12,
    },
    {
      id: '3',
      name: 'Stir-Fry Chicken & Vegetables',
      type: 'dinner',
      calories: 480,
      protein: 42,
      carbs: 48,
      fats: 15,
      ingredients: ['chicken breast', 'mixed vegetables', 'brown rice', 'soy sauce', 'ginger'],
      instructions: ['Stir-fry chicken', 'Add vegetables', 'Season with soy and ginger', 'Serve over rice'],
      prepTime: 25,
    },
  ];

  return {
    id: `meal-${Date.now()}`,
    userId: 'current-user',
    date,
    meals,
    totalCalories: meals.reduce((acc, m) => acc + m.calories, 0),
    totalProtein: meals.reduce((acc, m) => acc + m.protein, 0),
    totalCarbs: meals.reduce((acc, m) => acc + m.carbs, 0),
    totalFats: meals.reduce((acc, m) => acc + m.fats, 0),
  };
}

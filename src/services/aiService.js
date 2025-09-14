import OpenAI from 'openai';

const openai = new OpenAI({
  apiKey: import.meta.env.VITE_OPENROUTER_API_KEY || 'demo-key',
  baseURL: "https://openrouter.ai/api/v1",
  dangerouslyAllowBrowser: true,
});

export const generateHabitFeedback = async (habitData, userProgress) => {
  try {
    const prompt = `You are an AI habit coach. Generate encouraging and personalized feedback for a user's habit progress.

Habit: ${habitData.name}
Type: ${habitData.type}
Current Streak: ${habitData.currentStreak} days
Best Streak: ${habitData.bestStreak} days
Goal: ${habitData.goal}
Frequency: ${habitData.frequency}

Recent Progress: ${userProgress}

Provide a brief, motivational message (2-3 sentences) that:
1. Acknowledges their progress
2. Provides a specific tip or encouragement
3. Keeps them motivated for tomorrow

Keep it personal, positive, and actionable.`;

    const completion = await openai.chat.completions.create({
      model: 'google/gemini-2.0-flash-001',
      messages: [{ role: 'user', content: prompt }],
      max_tokens: 150,
      temperature: 0.7,
    });

    return completion.choices[0]?.message?.content || "Great job on maintaining your habit! Keep up the momentum.";
  } catch (error) {
    console.error('AI service error:', error);
    // Fallback responses for demo
    const fallbackResponses = [
      "Excellent progress! You're building a strong foundation. Remember, consistency beats perfection.",
      "Way to go! Each day you complete this habit, you're investing in a better version of yourself.",
      "Fantastic streak! The key is showing up every day, even when motivation is low.",
      "You're doing amazing! Small daily actions create extraordinary results over time.",
    ];
    return fallbackResponses[Math.floor(Math.random() * fallbackResponses.length)];
  }
};

export const generateOnboardingTips = async (habitType, userGoal) => {
  try {
    const prompt = `Generate 3 specific, actionable tips for someone starting a ${habitType} habit with the goal: ${userGoal}. 

Each tip should be:
- Practical and easy to implement
- Based on habit science
- Specific to ${habitType}
- 1-2 sentences long

Format as a simple array of tip strings.`;

    const completion = await openai.chat.completions.create({
      model: 'google/gemini-2.0-flash-001',
      messages: [{ role: 'user', content: prompt }],
      max_tokens: 200,
      temperature: 0.7,
    });

    const response = completion.choices[0]?.message?.content || "";
    // Parse the response or return fallback
    try {
      return JSON.parse(response);
    } catch {
      return response.split('\n').filter(tip => tip.trim().length > 0).slice(0, 3);
    }
  } catch (error) {
    console.error('AI tips generation error:', error);
    // Fallback tips based on habit type
    const fallbackTips = {
      fitness: [
        "Start with just 10 minutes a day to build consistency before increasing intensity.",
        "Lay out your workout clothes the night before to remove friction.",
        "Track your energy levels after workouts to stay motivated."
      ],
      journaling: [
        "Begin with just 3 sentences about your day to make it feel manageable.",
        "Keep a notebook by your bed for easy morning or evening writing.",
        "Use prompts like 'Today I'm grateful for...' when you feel stuck."
      ],
      meditation: [
        "Start with 5-minute sessions using a guided meditation app.",
        "Choose the same time each day to create a consistent routine.",
        "Focus on your breath - it's normal for your mind to wander, just gently return focus."
      ],
      learning: [
        "Dedicate 15 minutes daily at the same time to build the habit.",
        "Use spaced repetition to review what you learned the previous day.",
        "Set specific, measurable goals like 'learn 10 new words' rather than 'study more'."
      ],
      finance: [
        "Start by tracking every expense for awareness before making changes.",
        "Automate savings so the money moves before you can spend it.",
        "Use the 24-hour rule for non-essential purchases over $50."
      ]
    };
    
    return fallbackTips[habitType] || fallbackTips.fitness;
  }
};
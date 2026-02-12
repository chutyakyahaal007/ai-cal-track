import { model } from "../config/AiModel";

export const generateNutritionPlan = async (userData: any) => {
    try {
        const prompt = `
            Generate a personalized nutrition and fitness plan for a user with the following profile:
            - Gender: ${userData.gender}
            - Goal: ${userData.goal} (lose, maintain, or gain weight)
            - Workout Frequency: ${userData.workoutFrequency} days/week
            - Birthdate: ${userData.birthDate}
            - Height: ${userData.height}
            - Weight: ${userData.weight}

            Please provide the response in a strict JSON format with the following structure:
            {
                "calories": number,
                "macros": {
                    "protein": "string (e.g., '150g')",
                    "carbs": "string (e.g., '200g')",
                    "fats": "string (e.g., '70g')"
                },
                "water": "string (e.g., '2.5L')",
                "advice": "string (a short, motivating paragraph, max 50 words)",
                "workoutRecommendation": "string (short recommendation based on frequency)"
            }
            Do not include any markdown formatting or explanations outside the JSON.
        `;

        if (!process.env.EXPO_PUBLIC_GEMINI_API_KEY) {
             // Mock response if no API key is present for dev testing
             console.warn("No Gemini API Key found. Returning mock data.");
             return {
                 calories: 2200,
                 macros: { protein: "160g", carbs: "220g", fats: "75g" },
                 water: "3.0L",
                 advice: "Stay consistent with your workouts and focus on whole foods. You got this!",
                 workoutRecommendation: "Mix of strength training and cardio."
             };
        }

        const result = await model.generateContent(prompt);
        const response = await result.response;
        const textOutput = response.text();

        if (!textOutput) throw new Error("No content returned from AI");

        // Clean up markdown code blocks if present
        const jsonString = textOutput.replace(/```json/g, '').replace(/```/g, '').trim();
        return JSON.parse(jsonString);

    } catch (error) {
        console.error("AI Service Error:", error);
        // Fallback or re-throw
        throw error;
    }
};

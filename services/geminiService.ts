
import { GoogleGenAI, Type } from "@google/genai";
import { Category, Question, AIExplanationResponse, User, AIHiringRecommendation } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const getAIAnalysis = async (
  category: Category,
  score: number,
  total: number,
  mistakes: { question: string; userAnswer: string; correctAnswer: string; explanation: string }[]
): Promise<AIExplanationResponse> => {
  const model = "gemini-3-flash-preview";
  
  const prompt = `
    A user just finished a ${category} quiz. 
    Score: ${score}/${total}.
    Mistakes: ${JSON.stringify(mistakes)}
    
    As a senior engineering mentor, provide a summary of their performance, specific improvement tips, and a few topics for further reading.
    Keep the tone encouraging and professional.
  `;

  try {
    const response = await ai.models.generateContent({
      model,
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            summary: { type: Type.STRING },
            tips: { 
              type: Type.ARRAY,
              items: { type: Type.STRING }
            },
            furtherReading: {
              type: Type.ARRAY,
              items: { type: Type.STRING }
            }
          },
          required: ["summary", "tips", "furtherReading"]
        }
      }
    });

    return JSON.parse(response.text.trim()) as AIExplanationResponse;
  } catch (error) {
    console.error("AI Analysis Error:", error);
    return {
      summary: "Great job completing the quiz! You're making progress in mastering web development.",
      tips: ["Review the basics of closures and state management.", "Practice more hands-on coding."],
      furtherReading: ["MDN Web Docs", "Official Documentation"]
    };
  }
};

export const getHiringRecommendation = async (user: User): Promise<AIHiringRecommendation> => {
  const model = "gemini-3-pro-preview";
  
  const prompt = `
    Analyze this candidate's technical assessment data to determine if they should be invited for a final interview.
    
    Candidate: ${user.fullName}
    Designation: ${user.designation}
    History: ${JSON.stringify(user.history)}
    
    Context:
    - Each quiz had a strict 10-second timer per question.
    - "Incidents" refers to how many times they switched browser tabs during the test (integrity risk).
    
    Provide a professional hiring recommendation.
  `;

  try {
    const response = await ai.models.generateContent({
      model,
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            verdict: { 
              type: Type.STRING, 
              enum: ['Strongly Recommend', 'Recommend', 'Consider', 'Do Not Recommend'] 
            },
            technicalScore: { type: Type.NUMBER, description: 'Score out of 100' },
            analysis: { type: Type.STRING, description: 'Summary of technical strengths and red flags' },
            interviewFocusArea: { type: Type.STRING, description: 'What to ask them if we interview them' }
          },
          required: ["verdict", "technicalScore", "analysis", "interviewFocusArea"]
        }
      }
    });

    return JSON.parse(response.text.trim()) as AIHiringRecommendation;
  } catch (error) {
    throw error;
  }
};

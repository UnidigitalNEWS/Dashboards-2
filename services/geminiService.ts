
import { GoogleGenAI } from "@google/genai";

const API_KEY = process.env.API_KEY;

if (!API_KEY) {
  console.error("API_KEY is not set. Please set the API_KEY environment variable.");
}

const ai = new GoogleGenAI({ apiKey: API_KEY });

export const getAiAssistantResponse = async (userPrompt: string, contextData: string): Promise<string> => {
  if (!API_KEY) {
    return "Fehler: Der API-Schlüssel für den KI-Dienst ist nicht konfiguriert.";
  }
  
  const fullPrompt = `
    System-Anweisung:
    Du bist ein Experte für Datenanalyse und Unternehmensstrategie. Deine Aufgabe ist es, die folgenden Dashboard-Daten zu analysieren und die Fragen des Benutzers klar und prägnant zu beantworten. Gib umsetzbare Einblicke. Antworte auf Deutsch.

    Dashboard-Daten:
    ${contextData}

    Benutzerfrage:
    "${userPrompt}"

    Deine Analyse:
  `;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: fullPrompt,
    });
    
    return response.text;
  } catch (error) {
    console.error("Error calling Gemini API:", error);
    return "Es gab ein Problem bei der Kommunikation mit dem KI-Assistenten. Bitte versuchen Sie es später erneut.";
  }
};

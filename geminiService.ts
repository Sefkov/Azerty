
import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const getLegalAdvice = async (query: string) => {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `En tant qu'expert en droit de la copropriété en Tunisie et spécialiste de la norme comptable NCT45, répondez à cette question : ${query}. 
      Veuillez citer les articles de loi tunisiens pertinents si possible.`,
      config: {
        systemInstruction: "Tu es un conseiller juridique et comptable expert pour les syndics de copropriété en Tunisie. Tu maîtrises la Loi n° 94-67 du 21 juin 1994 relative à la copropriété et la norme NCT 45.",
        temperature: 0.7,
      },
    });
    return response.text;
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "Une erreur est survenue lors de la récupération des conseils juridiques.";
  }
};

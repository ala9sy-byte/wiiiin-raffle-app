
import { GoogleGenAI } from "@google/genai";

const FALLBACK_RATES: Record<string, number> = {
  "AED": 1,
  "USD": 0.27,
  "EUR": 0.25,
  "GBP": 0.21,
  "SAR": 1.02,
  "EGP": 13.50,
  "KWD": 0.08,
  "QAR": 1.00,
  "TRY": 9.20
};

export const fetchRates = async (): Promise<Record<string, number>> => {
  try {
    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY as string });
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: "Return a valid JSON object of current exchange rates for 1 AED to: USD, EUR, GBP, SAR, EGP, KWD, QAR, TRY. Format: {'CURRENCY_CODE': RATE}. Do not include markdown formatting, just the raw JSON string.",
      config: {
        tools: [{ googleSearch: {} }]
      }
    });

    const text = response.text || "";
    const cleanJson = text.replace(/```json|```/g, "").trim();
    const parsed = JSON.parse(cleanJson);
    return { ...parsed, "AED": 1 };
  } catch (error) {
    // Keep it silent unless debugging is needed
    return FALLBACK_RATES;
  }
};

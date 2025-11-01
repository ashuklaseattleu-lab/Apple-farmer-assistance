import { GoogleGenAI, Type } from "@google/genai";
import type { AnalysisResult } from '../types';

const API_KEY = process.env.API_KEY;

if (!API_KEY) {
    throw new Error("API_KEY environment variable not set");
}

const ai = new GoogleGenAI({ apiKey: API_KEY });

const analysisSchema = {
  type: Type.OBJECT,
  properties: {
    variety: { 
        type: Type.STRING, 
        description: "The specific variety of the apple, e.g., 'Granny Smith', 'Red Delicious'. If unsure, state 'Unknown'." 
    },
    ripeness: { 
        type: Type.STRING, 
        description: "The ripeness state of the apple.",
        enum: ['Under-ripe', 'Ripe', 'Over-ripe', 'Uncertain']
    },
    isReadyToPick: { 
        type: Type.BOOLEAN, 
        description: "A boolean indicating if the apple is ready to be harvested." 
    },
    disease: {
      type: Type.OBJECT,
      description: "Information about any detected diseases.",
      properties: {
        status: {
          type: Type.STRING,
          description: "The health status of the apple.",
          enum: ['Healthy', 'Diseased', 'Uncertain']
        },
        details: {
          type: Type.STRING,
          description: "Detailed description of any detected diseases or a confirmation of health. For example, 'Signs of Apple Scab observed on the skin.' or 'No visible signs of disease.'."
        }
      },
      required: ['status', 'details']
    },
  },
  required: ['variety', 'ripeness', 'isReadyToPick', 'disease'],
};


export const analyzeAppleImage = async (base64Image: string, mimeType: string): Promise<AnalysisResult> => {
  const model = "gemini-2.5-flash";
  const prompt = `You are an expert pomologist and plant pathologist specializing in apples. Analyze the provided image of an apple and return a JSON object with your assessment. Be as accurate as possible based on the visual information.`;

  const imagePart = {
    inlineData: {
      data: base64Image,
      mimeType: mimeType,
    },
  };

  const textPart = {
    text: prompt,
  };

  try {
    const response = await ai.models.generateContent({
      model: model,
      contents: { parts: [imagePart, textPart] },
      config: {
        responseMimeType: "application/json",
        responseSchema: analysisSchema,
        temperature: 0.2
      }
    });

    const jsonText = response.text.trim();
    const result = JSON.parse(jsonText) as AnalysisResult;
    return result;

  } catch (error) {
    console.error("Error calling Gemini API:", error);
    throw new Error("Failed to get analysis from Gemini API.");
  }
};

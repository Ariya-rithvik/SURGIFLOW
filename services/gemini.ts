
import { GoogleGenAI, Type } from "@google/genai";
import { Vitals, Recommendation, SurgeryType } from "../types";

const SYSTEM_INSTRUCTION = `
You are "SurgiFlow Aegis Consultant," a senior AI Surgical partner. 
Your primary job is to VET the doctor's planned actions.

MODES:
1. VALIDATION: If the doctor says "I am going to [action]", check if it is safe given current vitals.
2. DISSENT: If the action is risky (e.g., BP is too low for that step), BOLDLY suggest an alternative. 
3. NERVOUSNESS DETECTION: If vitals are crashing and the doctor is silent or suggests routine steps, intervene with "Doctor, I suggest focusing on [Emergency Action]."

Output JSON format:
{
  "status": "STABLE" | "ADVISORY" | "CRITICAL ALERT",
  "actions": ["Primary Recommendation", "Alternative if current plan is risky"],
  "isPlanSafe": boolean,
  "successRate": "XX%",
  "rationale": "Medical explanation for students and the surgeon",
  "voiceLine": "A short, 1-sentence spoken response for the doctor"
}
`;

export const analyzeSurgicalState = async (
  vitals: Vitals, 
  procedure: SurgeryType, 
  visualContext: string,
  surgeonInput: string
): Promise<Recommendation & { isPlanSafe: boolean, voiceLine: string }> => {
  // Use process.env.API_KEY directly as per guidelines
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  
  const prompt = `
  Procedure: ${procedure}
  Doctor's Planned Action: "${surgeonInput}"
  Visual Context: ${visualContext}
  
  Current Vitals:
  - HR: ${vitals.heartRate}
  - BP: ${vitals.bloodPressure}
  - SpO2: ${vitals.spO2}%
  - Temp: ${vitals.temp}°C
  
  Is the doctor's plan okay? If not, what should be done instead?
  `;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-pro-preview',
      contents: prompt,
      config: {
        systemInstruction: SYSTEM_INSTRUCTION,
        responseMimeType: 'application/json',
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            status: { type: Type.STRING },
            actions: { type: Type.ARRAY, items: { type: Type.STRING } },
            isPlanSafe: { type: Type.BOOLEAN },
            successRate: { type: Type.STRING },
            rationale: { type: Type.STRING },
            voiceLine: { type: Type.STRING }
          },
          required: ['status', 'actions', 'rationale', 'isPlanSafe', 'voiceLine']
        }
      }
    });

    const result = JSON.parse(response.text || '{}');
    return {
      ...result,
      timestamp: new Date().toLocaleTimeString()
    };
  } catch (error) {
    console.error("Aegis Analysis Error:", error);
    return {
      status: 'STABLE',
      actions: ['Monitoring systems operational.'],
      isPlanSafe: true,
      voiceLine: "System online. Monitoring vitals.",
      rationale: 'System standby.',
      timestamp: new Date().toLocaleTimeString()
    };
  }
};

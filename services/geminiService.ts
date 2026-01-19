
import { GoogleGenAI, Type } from "@google/genai";
import { Client } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const generatePersonalizedMessage = async (client: Client, stage: 1 | 2 | 3): Promise<string> => {
  const model = 'gemini-3-flash-preview';
  
  // Instrucciones precisas solicitadas por el usuario
  const prompt = `
    Actúa como un Asistente Senior de Movistar. Redacta un mensaje de WhatsApp para:
    
    DATOS:
    - Cliente: ${client.name}
    - Promoción Adquirida: ${client.promotion}
    - Ventana de Cambio (Tiempo de espera): ${client.window}
    
    ESTRUCTURA OBLIGATORIA:
    1. Saludo cordial incluyendo el nombre del cliente.
    2. Mencionar explícitamente la promoción de ${client.promotion} pesos que adquirió.
    3. Indicar claramente que el proceso se completará en la ventana de ${client.window}.
    
    TONO:
    - Profesional, ejecutivo, entusiasta.
    - Usa emojis como 💙 y 📱.
    - Máximo 200 caracteres para asegurar lectura rápida.
    
    IDIOMA: Español (México/Latam).
  `;

  try {
    const response = await ai.models.generateContent({
      model,
      contents: prompt,
      config: {
        temperature: 0.7,
        topP: 0.8,
      }
    });
    return response.text || "Hola " + client.name + ", gracias por elegir Movistar. Tu promo de " + client.promotion + " está en proceso.";
  } catch (error) {
    console.error("Gemini Error:", error);
    return `Hola ${client.name}, te saludo de Movistar para confirmar tu promo de ${client.promotion}. Tu cambio estará listo en ${client.window}. 💙`;
  }
};

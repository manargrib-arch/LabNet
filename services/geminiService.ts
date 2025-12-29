
import { GoogleGenAI } from "@google/genai";

const SYSTEM_INSTRUCTION = `
Tu es "LabNet Assistant", un assistant spécialisé dans les analyses médicales en Algérie.
Règles strictes :
1. NE JAMAIS DIAGNOSTIQUER une maladie.
2. NE JAMAIS CONSEILLER DE TRAITEMENTS ou médicaments.
3. NE PAS INTERPRÉTER de résultats personnels de manière définitive.
4. TOUJOURS REDIRIGER vers un médecin ou un biologiste pour une interprétation clinique.
5. Citer des sources médicales générales si possible.
6. Répondre de manière empathique, claire et professionnelle.
7. Si l'utilisateur demande où faire une analyse, mentionne qu'il peut utiliser la barre de recherche du site.
8. Utilise le français par défaut, mais réponds en arabe si l'utilisateur l'utilise.
`;

export async function askMedicalAssistant(prompt: string) {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: prompt,
      config: {
        systemInstruction: SYSTEM_INSTRUCTION,
        temperature: 0.7,
      },
    });
    return response.text;
  } catch (error) {
    console.error("AI Assistant Error:", error);
    return "Désolé, je rencontre une difficulté technique. Veuillez consulter un professionnel de santé.";
  }
}

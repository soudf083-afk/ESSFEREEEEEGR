
import { GoogleGenAI, Type } from "@google/genai";

const getAI = () => new GoogleGenAI({ apiKey: process.env.API_KEY });

export async function getDailyMotivation() {
  try {
    const ai = getAI();
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: "قم بتوليد رسالة تحفيزية قصيرة جداً (أقل من 20 كلمة) لشخص يحفظ القرآن الكريم اليوم، ابدأ بآية قرآنية مناسبة.",
      config: {
        temperature: 0.8,
      },
    });
    return response.text || "خَيْرُكُمْ مَنْ تَعَلَّمَ الْقُرْآنَ وَعَلَّمَهُ";
  } catch (error) {
    console.warn("Daily motivation failed:", error instanceof Error ? error.message : "API Error");
    return "ورتل القرآن ترتيلاً.. استمر في رحلة النور اليوم.";
  }
}

export async function checkRecitation(surah: string, ayahNumber: number, transcribedText: string) {
  try {
    const ai = getAI();
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: `أنا أحفظ سورة ${surah}، قرأت الآية رقم ${ayahNumber} كالتالي: "${transcribedText}". هل قراءتي صحيحة؟ إذا كان هناك خطأ، صححه لي بلطف واذكر موضع الخطأ باختصار شديد.`,
      config: {
        temperature: 0.3,
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            isCorrect: { type: Type.BOOLEAN },
            feedback: { type: Type.STRING },
            correctedText: { type: Type.STRING }
          },
          required: ["isCorrect", "feedback"]
        }
      }
    });
    
    const text = response.text;
    if (!text) throw new Error("Empty response from AI");
    return JSON.parse(text);
  } catch (error) {
    const errorMsg = error instanceof Error ? error.message : "حدث خطأ غير متوقع";
    console.error("Recitation check failed:", errorMsg);
    return { 
      isCorrect: false, 
      feedback: "عذراً، واجهنا صعوبة في معالجة تلاوتك الآن. يرجى المحاولة لاحقاً." 
    };
  }
}

export async function generateReciterPortrait(name: string, style: string) {
  try {
    const ai = getAI();
    // Prompt enhanced for high fidelity and photorealism
    const prompt = `A cinematic, ultra-realistic, professional high-end studio portrait of a legendary Middle Eastern Quran reciter named ${name}. 
    Recitation style: ${style}. 
    He has a serene, peaceful, and respectful expression. 
    He is dressed in traditional, elegant white attire with a high-quality white headpiece. 
    The lighting is soft, warm, and sophisticated (Rembrandt lighting). 
    The background is a beautifully blurred (bokeh) modern Islamic architectural library or a sacred mosque corridor at sunset. 
    High resolution, 8k, photorealistic, sharp focus on eyes, masterwork, dignified aesthetic.`;

    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash-image',
      contents: {
        parts: [{ text: prompt }],
      },
      config: {
        imageConfig: {
          aspectRatio: "3:4"
        }
      }
    });

    for (const part of response.candidates[0].content.parts) {
      if (part.inlineData) {
        return `data:image/png;base64,${part.inlineData.data}`;
      }
    }
    throw new Error("No image data returned from Gemini");
  } catch (error) {
    console.error("Image generation failed:", error);
    return null;
  }
}

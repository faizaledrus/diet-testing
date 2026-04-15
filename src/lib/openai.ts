import OpenAI from "openai";
import type { AiFoodAnalysis } from "@/types";

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

export async function analyzeFoodImage(imageUrl: string): Promise<AiFoodAnalysis> {
  const response = await openai.chat.completions.create({
    model: "gpt-4o",
    messages: [
      {
        role: "user",
        content: [
          {
            type: "text",
            text: `Analisis makanan di foto ini. Estimasi:
- description: nama makanan (dalam Bahasa Indonesia)
- calories: total kalori (kcal, integer)
- protein: gram protein (number)
- carbs: gram karbohidrat (number)
- fat: gram lemak (number)

Jawab HANYA dalam format JSON, tanpa markdown code block. Contoh:
{"description":"Nasi Goreng","calories":450,"protein":12,"carbs":65,"fat":15}`,
          },
          {
            type: "image_url",
            image_url: { url: imageUrl },
          },
        ],
      },
    ],
    max_tokens: 300,
  });

  const content = response.choices[0]?.message?.content ?? "{}";
  const parsed: AiFoodAnalysis = JSON.parse(content);
  return parsed;
}

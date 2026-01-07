
import { GoogleGenAI, Type } from "@google/genai";
import { AISumResponse } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const getSmartSum = async (text: string): Promise<AISumResponse> => {
  const response = await ai.models.generateContent({
    model: 'gemini-3-flash-preview',
    contents: `Hãy trích xuất các con số hoặc số tiền từ văn bản sau và tính tổng của chúng. Nếu có mô tả về món đồ, hãy ghi lại. Văn bản: "${text}"`,
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          total: {
            type: Type.NUMBER,
            description: 'Tổng của tất cả các con số tìm thấy.'
          },
          items: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                name: { type: Type.STRING, description: 'Tên món đồ hoặc mô tả số tiền.' },
                value: { type: Type.NUMBER, description: 'Giá trị số.' }
              },
              required: ['name', 'value']
            }
          },
          explanation: {
            type: Type.STRING,
            description: 'Giải thích ngắn gọn cách tính.'
          }
        },
        required: ['total', 'items', 'explanation']
      }
    }
  });

  try {
    return JSON.parse(response.text || '{}') as AISumResponse;
  } catch (error) {
    console.error("Failed to parse Gemini response:", error);
    throw new Error("Không thể xử lý yêu cầu bằng AI.");
  }
};

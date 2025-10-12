import { GoogleGenAI, Chat, Content } from "@google/genai";
import type { Product, GroundingChunk } from '../types';

if (!process.env.API_KEY) {
    throw new Error("API_KEY environment variable not set");
}

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const initChat = (history?: Content[]): Chat => {
    return ai.chats.create({
        model: 'gemini-2.5-flash',
        history,
        config: {
            systemInstruction: `Você é um assistente de compras especialista, amigável e prestativo. Sua tarefa é ajudar os usuários a encontrar os produtos que desejam usando a ferramenta de busca.
            Responda sempre em português do Brasil.
            Para cada consulta do usuário, forneça 3 recomendações de produtos distintas.
            Para cada produto, use a busca para encontrar a URL oficial do produto (do fabricante ou de uma grande loja) e uma faixa de preço atualizada.
            Sua resposta DEVE ser um array JSON contendo exatamente 3 objetos.
            Cada objeto deve ter os seguintes campos: "productName" (string), "description" (string), "keyFeatures" (array de strings), "priceRange" (string), "imageUrl" (string, no formato https://source.unsplash.com/400x200/?{keywords}), e "productUrl" (string, a URL oficial encontrada).
            NÃO inclua nenhum texto, explicação ou markdown (como \`\`\`json) antes ou depois do array JSON. Sua saída deve ser apenas o array JSON puro.`,
            tools: [{googleSearch: {}}],
        },
    });
};

export const sendMessageToAI = async (chat: Chat, message: string): Promise<{ products: Product[], sources?: GroundingChunk[] }> => {
    const result = await chat.sendMessage({ message });
    
    let jsonString = result.text.trim();
    
    // Sometimes the model might still wrap the output in markdown
    if (jsonString.startsWith('```json')) {
        jsonString = jsonString.substring(7);
    }
    if (jsonString.endsWith('```')) {
        jsonString = jsonString.substring(0, jsonString.length - 3);
    }

    try {
        const products: Product[] = JSON.parse(jsonString);
        const sources = result.candidates?.[0]?.groundingMetadata?.groundingChunks;
        return { products, sources };
    } catch (e) {
        console.error("Failed to parse JSON response:", jsonString);
        throw new Error("Resposta da IA em formato inválido.");
    }
};

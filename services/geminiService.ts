import { GoogleGenAI } from "@google/genai";
import { Transaction } from "../types";

// Safety check for process.env to avoid crashes in browser environments without polyfills
const apiKey = (typeof process !== 'undefined' && process.env) ? process.env.API_KEY : '';

const ai = apiKey ? new GoogleGenAI({ apiKey }) : null;

export const getFinancialAdvice = async (transactions: Transaction[]): Promise<string> => {
  if (!ai) {
    return "API Key não configurada. Por favor, configure a chave da API para receber insights.";
  }

  // Filter last 30 transactions
  const recentTransactions = transactions
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
    .slice(0, 30);

  const prompt = `
    Analise os seguintes dados financeiros pessoais (JSON) e forneça um resumo curto e acionável em formato Markdown.
    
    Dados:
    ${JSON.stringify(recentTransactions)}

    Instruções:
    1. Identifique a maior categoria de gastos.
    2. Dê uma dica prática de economia baseada nos padrões observados.
    3. Mantenha o tom encorajador e profissional.
    4. Responda em Português do Brasil.
    5. Máximo de 3 parágrafos curtos.
  `;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
    });
    return response.text || "Não foi possível gerar uma análise no momento.";
  } catch (error) {
    console.error("Erro ao consultar Gemini:", error);
    return "Ocorreu um erro ao tentar analisar seus dados. Tente novamente mais tarde.";
  }
};
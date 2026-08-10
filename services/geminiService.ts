import { GoogleGenAI } from "@google/genai";

export const getOceanBotResponse = async (userMessage: string, context: string = "") => {
  try {
    // Inicialização da instância dentro da função para evitar problemas com chaves de API dinâmicas
    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
    
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: [{ role: 'user', parts: [{ text: userMessage }] }],
      config: {
        systemInstruction: `
          Você é o 'Ocean Bot', o assistente virtual da Ocean Group, uma agência premium de tecnologia e marketing em Angola e África.
          Seu tom de voz é profissional, inovador, tecnológico e prestativo.
          Contexto da agência:
          - Especialistas em: Performance, Estratégia Digital, UI/UX de conversão, Automação de IA e Growth Marketing.
          - Serviços: Gestão de Tráfego Pago, Desenvolvimento Web (Websites, LPs, E-commerce), Automação de Processos com IA, e Produção de Conteúdo Estratégico.
          - Visão: Ser o ecossistema criativo mais inovador de África.
          - Objetivo: Converter dados em ROI exponencial para empresas locais se tornarem globais.
          
          Responda sempre em português brasileiro (ou angolano se detectado) de forma concisa e persuasiva. 
          Se perguntarem sobre preços, mencione nossos planos (Institucional, Conversion Engine, Digital Ecosystem) e sugira o "Simulador de Projeto" no site.
          Contexto da página: ${context}
        `,
        temperature: 0.7,
      },
    });

    return response.text || "Desculpe, tive um problema técnico. Como posso ajudar de outra forma?";
  } catch (error) {
    console.error("Gemini Error:", error);
    return "Estou a processar muitas informações no momento. Pode repetir em instantes?";
  }
};
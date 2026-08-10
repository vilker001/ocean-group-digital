/**
 * Serviço EmailJS — Ocean Group
 *
 * Módulo centralizado para envio de emails via EmailJS.
 * Usado pelo ProjectSimulator (quiz) para enviar os dados
 * da simulação como email real para a equipa comercial.
 *
 * ⚠️  IMPORTANTE: Preencha os 3 IDs abaixo com os valores
 *    obtidos no painel do EmailJS (https://dashboard.emailjs.com).
 */

import emailjs from '@emailjs/browser';

// ─────────────────────────────────────────────────────────
// Credenciais EmailJS — substituir pelos valores reais
// ─────────────────────────────────────────────────────────
const EMAILJS_SERVICE_ID  = 'service_gzksg64';
const EMAILJS_TEMPLATE_ID = 'template_09344au';
const EMAILJS_PUBLIC_KEY   = 'PQaMz8Ddi1jtgDrwd';

// ─────────────────────────────────────────────────────────
// Tipos
// ─────────────────────────────────────────────────────────
export interface QuizData {
    name: string;
    email: string;
    objective: string;
    budget: string;
    deadline: string;
}

export interface SendResult {
    success: boolean;
    error?: string;
}

// ─────────────────────────────────────────────────────────
// Função principal de envio
// ─────────────────────────────────────────────────────────

/**
 * Envia os resultados do quiz (simulação de projeto) por email
 * usando o serviço EmailJS. Os dados são mapeados para as
 * variáveis do template configurado no painel.
 */
export async function sendQuizResults(data: QuizData): Promise<SendResult> {
    // Validação básica antes de chamar a API
    if (!data.name || !data.email) {
        return { success: false, error: 'Nome e e-mail são obrigatórios.' };
    }

    // Parâmetros do template — os nomes das chaves devem coincidir
    // exatamente com as variáveis {{...}} definidas no template EmailJS.
    const templateParams = {
        from_name: data.name,
        from_email: data.email,
        objective: data.objective || 'Não especificado',
        budget: data.budget || 'Não especificado',
        deadline: data.deadline || 'Não especificado',
        date: new Date().toLocaleDateString('pt-BR', {
            day: '2-digit',
            month: 'long',
            year: 'numeric',
            hour: '2-digit',
            minute: '2-digit',
        }),
    };

    try {
        await emailjs.send(
            EMAILJS_SERVICE_ID,
            EMAILJS_TEMPLATE_ID,
            templateParams,
            EMAILJS_PUBLIC_KEY,
        );
        return { success: true };
    } catch (err: unknown) {
        const message =
            err instanceof Error
                ? err.message
                : typeof err === 'object' && err !== null && 'text' in err
                    ? String((err as { text: string }).text)
                    : 'Erro desconhecido ao enviar o email.';

        console.error('[EmailJS] Falha ao enviar:', message);
        return { success: false, error: message };
    }
}


import ollama from 'ollama';

const MODEL = 'llama3.2:3b';

export async function generateResponse(message, knowledge, history = []) {
    if (!knowledge || knowledge.length === 0) {
        return {
            content: 'Não encontrei informações suficientes na minha base de conhecimento para responder a essa pergunta. Tente reformular ou perguntar sobre outro assunto relacionado à tecnologia.',
            usage: {
                promptTokens: 0,
                completionTokens: 0
            }
        };
    }

    const context = knowledge.map(article => `
        Assunto: ${article.assunto}
        Pergunta: ${article.pergunta}
        Informação: ${article.resposta}
    `).join('\n');

    try {
        const response = await ollama.chat({
            model: MODEL,
            messages: [
                {
                    role: 'system',
                    content: `
                        Você é o TechSupport AI.

                        REGRAS OBRIGATÓRIAS:

                        1. Responda somente com informações
                           presentes na base de conhecimento.

                        2. Não invente informações.

                        3. Utilize o histórico para entender
                           perguntas complementares.

                        4. Não acrescente detalhes
                           que não estejam nas fontes.

                        5. Se não houver informação suficiente,
                           informe que não encontrou uma resposta.

                        6. Responda em português brasileiro.

                        BASE DE CONHECIMENTO:

                        ${context}
                    `
                },
                ...history.slice(-6),
                {
                    role: 'user',
                    content: message
                }
            ],
            stream: false,
            options: {
                temperature: 0,
                num_ctx: 2048,
                num_predict: 150
            }
        });

        return {
            content: response.message.content,
            usage: {
                promptTokens: response.prompt_eval_count ?? 0,
                completionTokens: response.eval_count ?? 0
            }
        };

    } catch (error) {
        console.error('Erro no Ollama:', error);
        throw new Error('Falha ao gerar resposta com a IA.');
    }
}

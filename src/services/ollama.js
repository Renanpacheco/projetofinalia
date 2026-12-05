
import ollama from 'ollama';

const MODEL = 'llama3.2:3b';

export async function generateResponse(message, knowledge) {
    if (!knowledge || knowledge.length === 0) {
        return 'Não encontrei informações suficientes na minha base de conhecimento para responder a essa pergunta. Tente reformular ou perguntar sobre outro assunto relacionado à tecnologia.';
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
                        Você é o TechSupport AI, um assistente
                        especializado em suporte tecnológico.

                        REGRAS OBRIGATÓRIAS:

                        1. Responda somente com informações
                           presentes no contexto fornecido.

                        2. Não invente informações.

                        3. Não utilize seu conhecimento externo
                           para complementar as respostas.

                        4. Se o contexto não for suficiente,
                           informe que não possui informações.

                        5. Responda em português brasileiro.

                        6. Seja claro e objetivo.

                        BASE DE CONHECIMENTO:

                        ${context}
                    `
                },
                {
                    role: 'user',
                    content: message
                }
            ],
            stream: false,
            options: {
                temperature: 0.1,
                num_predict: 200
            }
        });

        return response.message.content;

    } catch (error) {
        console.error('Erro no Ollama:', error);
        throw new Error('Falha ao gerar resposta com a IA.');
    }
}

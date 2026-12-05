
import ollama from 'ollama';
import { z } from 'zod';

const MODEL = 'llama3.2:3b';

// Validação com Zod
const ClassificationSchema = z.object({
    categoria: z.enum([
        'programacao',
        'redes',
        'hardware',
        'software',
        'desenvolvimento_jogos',
        'outros'
    ]),
    assunto: z.string().min(1),
    intencao: z.enum([
        'duvida',
        'problema',
        'solicitacao',
        'saudacao'
    ]),
    prioridade: z.enum([
        'baixa',
        'media',
        'alta'
    ]),
    nivel: z.enum([
        'iniciante',
        'intermediario',
        'avancado'
    ])
});

// JSON Schema para orientar a saída do Ollama
const classificationFormat = {
    type: 'object',
    properties: {
        categoria: {
            type: 'string',
            enum: [
                'programacao',
                'redes',
                'hardware',
                'software',
                'desenvolvimento_jogos',
                'outros'
            ]
        },
        assunto: {
            type: 'string'
        },
        intencao: {
            type: 'string',
            enum: [
                'duvida',
                'problema',
                'solicitacao',
                'saudacao'
            ]
        },
        prioridade: {
            type: 'string',
            enum: ['baixa', 'media', 'alta']
        },
        nivel: {
            type: 'string',
            enum: [
                'iniciante',
                'intermediario',
                'avancado'
            ]
        }
    },
    required: [
        'categoria',
        'assunto',
        'intencao',
        'prioridade',
        'nivel'
    ],
    additionalProperties: false
};

export async function classifyMessage(message) {
    const response = await ollama.chat({
        model: MODEL,
        messages: [
            {
                role: 'system',
                content: `
                    Você é um classificador de suporte técnico.

                    Analise a mensagem e classifique corretamente.

                    REGRAS DE CATEGORIA:

                    - programacao: linguagens, código, APIs e programação.
                    - redes: DNS, IP, internet, roteadores e protocolos.
                    - hardware: computadores, memória e componentes.
                    - software: sistemas operacionais e aplicativos.
                    - desenvolvimento_jogos: criação de jogos e engines.
                    - outros: assuntos fora dessas categorias.

                    REGRAS:

                    - Identifique o assunto principal.
                    - Não confunda uma pergunta sobre redes
                      com uma pergunta sobre programação.
                    - Classifique a intenção de acordo com a mensagem.
                    - Se o usuário demonstrar dificuldade,
                      classifique como problema.
                    - Use somente os valores permitidos.
                    - Todos os campos são obrigatórios.
                    - Não inclua explicações fora do JSON.
                `
            },
            {
                role: 'user',
                content: message
            }
        ],
        format: classificationFormat,
        stream: false,
        options: {
            temperature: 0,
            num_predict: 150
        }
    });

    const json = JSON.parse(response.message.content);

    // Validação final obrigatória
    return ClassificationSchema.parse(json);
}

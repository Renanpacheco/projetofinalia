
import express from 'express';

import { generateResponse } from '../services/ollama.js';
import { classifyMessage } from '../services/classifier.js';
import { findRelevantKnowledge } from '../services/knowledge.js';

import {
    createSession,
    getHistory,
    addMessage,
    trackUsage,
    getUsage
} from '../services/memory.js';

const router = express.Router();

router.post('/', async (req, res) => {
    try {
        const { message, sessionId } = req.body;

        if (
            typeof message !== 'string' ||
            !message.trim() ||
            message.length > 2000
        ) {
            return res.status(400).json({
                success: false,
                error: 'Envie uma mensagem válida de até 2000 caracteres.'
            });
        }

        // Recupera ou cria uma sessão
        const currentSession = (
            typeof sessionId === 'string' &&
            sessionId.length <= 100 &&
            sessionId.trim()
        ) ? sessionId : createSession();

        // Recupera o histórico antes de registrar a nova mensagem
        const history = getHistory(currentSession);

        const classificationResult = await classifyMessage(
    message.trim(),
    history
);

const classification = classificationResult.classification;

trackUsage(currentSession, classificationResult.usage);

        // Combina mensagens anteriores do usuário
        // para localizar artigos em perguntas complementares
        const previousQuestions = history
            .filter(item => item.role === 'user')
            .map(item => item.content);

        const searchText = [
            ...previousQuestions,
            message.trim()
        ].join(' ');

        const knowledge = findRelevantKnowledge(
            searchText,
            classification.categoria
        );

        const responseResult = await generateResponse(
    message.trim(),
    knowledge,
    history
);

const response = responseResult.content;

trackUsage(currentSession, responseResult.usage);

        // Salva a conversa
        addMessage(currentSession, 'user', message.trim());
        addMessage(currentSession, 'assistant', response);

        res.json({
            success: true,
            sessionId: currentSession,
            question: message.trim(),
            classification,
            knowledge: knowledge.map(article => ({
                id: article.id,
                assunto: article.assunto,
                relevancia: article.score
            })),
            tokenUsage: {
    lastRequest: {
        classification: classificationResult.usage,
        response: responseResult.usage
    },
    sessionTotal: getUsage(currentSession)
},
            response,
            historyMessages: getHistory(currentSession).length
        });

    } catch (error) {
        console.error('Erro na rota de chat:', error);

        res.status(500).json({
            success: false,
            error: error.message || 'Erro interno no servidor.'
        });
    }
});

export default router;

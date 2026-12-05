
import express from 'express';
import { generateResponse } from '../services/ollama.js';
import { classifyMessage } from '../services/classifier.js';
import { findRelevantKnowledge } from '../services/knowledge.js';

const router = express.Router();

router.post('/', async (req, res) => {
    try {
        const { message } = req.body;

        if (!message || typeof message !== 'string' || !message.trim()) {
            return res.status(400).json({
                error: 'Envie uma mensagem válida.'
            });
        }

        const classification = await classifyMessage(message);

        const knowledge = findRelevantKnowledge(
            message,
            classification.categoria
        );
        
        

        const response = await generateResponse(
            message,
            knowledge
        );

        res.json({
            success: true,
            question: message,
            classification,
            knowledge: knowledge.map(article => ({
                id: article.id,
                assunto: article.assunto,
                relevancia: article.score
            })),
            response
        });

    } catch (error) {
        console.error(error);

        res.status(500).json({
            error: error.message
        });
    }
});

export default router;

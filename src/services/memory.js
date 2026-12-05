
import { randomUUID } from 'node:crypto';

// Armazenamento das conversas em memória
const conversations = new Map();

// Limite inicial de 10 mensagens por sessão
const MAX_MESSAGES = 10;

export function createSession() {
    return randomUUID();
}

export function getHistory(sessionId) {
    return conversations.get(sessionId) || [];
}

export function addMessage(sessionId, role, content) {
    const history = getHistory(sessionId);

    history.push({
        role,
        content
    });

    // Mantém somente as mensagens mais recentes
    if (history.length > MAX_MESSAGES) {
        history.splice(0, history.length - MAX_MESSAGES);
    }

    conversations.set(sessionId, history);
}

export function clearHistory(sessionId) {
    conversations.delete(sessionId);
}

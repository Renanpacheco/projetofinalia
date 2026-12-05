
import { randomUUID } from 'node:crypto';

const conversations = new Map();
const usageBySession = new Map();

const MAX_MESSAGES = 10;

export function createSession() {
    return randomUUID();
}

export function getHistory(sessionId) {
    return conversations.get(sessionId) || [];
}

export function addMessage(sessionId, role, content) {
    const history = getHistory(sessionId);

    history.push({ role, content });

    if (history.length > MAX_MESSAGES) {
        history.splice(0, history.length - MAX_MESSAGES);
    }

    conversations.set(sessionId, history);
}

export function trackUsage(sessionId, usage) {
    const current = usageBySession.get(sessionId) || {
        promptTokens: 0,
        completionTokens: 0
    };

    current.promptTokens += usage.promptTokens;
    current.completionTokens += usage.completionTokens;

    usageBySession.set(sessionId, current);
}

export function getUsage(sessionId) {
    return usageBySession.get(sessionId) || {
        promptTokens: 0,
        completionTokens: 0
    };
}

export function clearHistory(sessionId) {
    conversations.delete(sessionId);
    usageBySession.delete(sessionId);
}

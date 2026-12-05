
import knowledgeBase from '../data/knowledge.json'
    with { type: 'json' };

function normalize(text) {
    return text
        .toLowerCase()
        .normalize('NFD')
        .replace(/[\u0300-\u036f]/g, '')
        .replace(/[^\w\s.-]/g, ' ')
        .trim();
}

export function findRelevantKnowledge(message, category) {
    const normalizedMessage = normalize(message);

    const results = knowledgeBase
        .map(article => {
            let score = 0;

            // Verifica palavras-chave
            for (const keyword of article.palavras_chave) {
                const normalizedKeyword = normalize(keyword);

                if (normalizedMessage.includes(normalizedKeyword)) {
                    score += 2;
                }
            }

            // Dá um peso adicional para a categoria
            if (article.categoria === category) {
                score += 1;
            }

            return {
                ...article,
                score
            };
        })
        .filter(article => article.score >= 2)
        .sort((a, b) => b.score - a.score);

    return results.slice(0, 3);
}

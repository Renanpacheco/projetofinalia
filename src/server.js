import chatRouter from './routes/chat.js';

import express from 'express';
import dotenv from 'dotenv';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;

// Middlewares
app.use(express.json());
app.use(express.static('public'));

app.use('/api/chat', chatRouter);

// Rota inicial
app.get('/api/health', (req, res) => {
    res.json({
        status: 'online',
        application: 'TechSupport AI',
        message: 'Servidor funcionando!'
    });
});

// Inicialização
app.listen(PORT, () => {
    console.log(`TechSupport AI rodando em http://localhost:${PORT}`);
});

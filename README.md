# TechSupport AI

Assistente inteligente de suporte técnico desenvolvido em Node.js utilizando inteligência artificial local com Ollama.

O projeto foi desenvolvido como trabalho prático da disciplina de Inteligência Artificial, com o objetivo de auxiliar na identificação e resolução de dúvidas e problemas relacionados à tecnologia.

## Funcionalidades

- **Classificação automática:** identifica categoria, assunto, intenção, prioridade e nível de conhecimento do usuário.
- **Validação estruturada:** utiliza Zod para validar os dados retornados pela inteligência artificial.
- **Base de conhecimento própria:** consulta artigos cadastrados em um arquivo JSON.
- **Respostas contextualizadas:** utiliza os artigos encontrados para elaborar respostas.
- **Prevenção de informações inventadas:** quando não encontra informações suficientes na base, informa essa limitação ao usuário.
- **Memória de conversa:** mantém o contexto das mensagens durante uma sessão.
- **Controle de tokens:** contabiliza tokens de entrada e saída utilizados pelo modelo.
- **Interface web:** permite conversar com o assistente diretamente pelo navegador.

## Tecnologias utilizadas

- Node.js
- Express
- Ollama
- Llama 3.2 (3B)
- Zod
- JavaScript
- HTML
- CSS

## Pré-requisitos

Antes de executar o projeto, é necessário ter instalado:

- Node.js e npm
- Ollama
- Modelo `llama3.2:3b`

Baixe o modelo com:

```bash
ollama pull llama3.2:3b
```

## Como executar

**1. Clone o repositório**

```bash
git clone https://github.com/Renanpacheco/projetofinalia.git
```

**2. Entre na pasta do projeto**

```bash
cd projetofinalia
```

**3. Instale as dependências**

```bash
npm install
```

**4. Inicie o Ollama**

Certifique-se de que o Ollama esteja em execução e que o modelo `llama3.2:3b` esteja disponível.

**5. Execute a aplicação**

Modo desenvolvimento:

```bash
npm run dev
```

Ou modo normal:

```bash
npm start
```

**6. Acesse a interface**

Abra o navegador em:

http://localhost:3000

## API

A aplicação disponibiliza os seguintes endpoints:

| Método | Endpoint | Descrição |
|---|---|---|
| GET | `/api/health` | Verifica o funcionamento do servidor |
| POST | `/api/chat` | Envia uma mensagem ao assistente |

### Exemplo de requisição

```json
{
  "message": "O que é Node.js?"
}
```

Para continuar uma conversa existente, envie também o identificador da sessão:

```json
{
  "message": "Para que serve?",
  "sessionId": "ID_DA_SESSAO"
}
```

A resposta contém a classificação da solicitação, os artigos encontrados, a resposta do assistente e os dados de consumo de tokens.

## Estrutura do projeto

```text
techsupport-ai/
├── public/
│   └── index.html
├── src/
│   ├── data/
│   │   └── knowledge.json
│   ├── routes/
│   │   └── chat.js
│   ├── services/
│   │   ├── classifier.js
│   │   ├── knowledge.js
│   │   ├── memory.js
│   │   └── ollama.js
│   └── server.js
├── .gitignore
├── package.json
└── package-lock.json
```

## Base de conhecimento

O projeto utiliza uma base de conhecimento própria armazenada em `src/data/knowledge.json`.

Atualmente, contempla conteúdos relacionados a:

- Node.js
- APIs REST
- JavaScript
- DNS
- Git
- Game Engines

As respostas são elaboradas com base nos conteúdos recuperados dessa base.

## Inteligência artificial local

O modelo Llama 3.2 é executado localmente por meio do Ollama. Dessa forma, o projeto não depende de uma API externa de inteligência artificial para gerar suas respostas.

## Autor

Desenvolvido por **Renan Pacheco** como projeto acadêmico da disciplina de Inteligência Artificial.
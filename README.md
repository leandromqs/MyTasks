![visão desktop](frontend/src/assets/screenshots/desktop.png)
![visão mobile](frontend/src/assets/screenshots/mobile.png)

# MyTask

Aplicação **Full Stack** de gerenciamento de tarefas diárias, desenvolvida para organizar pendências e acompanhar entregas concluídas em uma interface moderna, responsiva e intuitiva.

Projeto estruturado com **separação entre frontend e backend**, consumindo uma API REST própria com persistência em banco de dados relacional SQLite.

---

## Sobre o Projeto

O **MyTask** foi criado para oferecer um fluxo simples e direto de produtividade no dia a dia:

- Adicionar novas tarefas rapidamente
- Visualizar tarefas pendentes e concluídas em listas separadas
- Marcar ou desmarcar tarefas como concluídas com atualização em tempo real no banco
- Excluir tarefas que não são mais necessárias
- Interface com tema escuro (_dark mode_) e layout responsivo para desktop e dispositivos móveis

---

## Tecnologias Utilizadas

### Frontend

- **React 19** + **TypeScript**
- **Vite** (com suporte a React Compiler via Babel)
- **Styled Components** (estilização baseada em componentes e tema global)
- **ESLint** & **Prettier** (padronização e qualidade de código)

### Backend

- **Python** + **Flask**
- **Flask-CORS** (comunicação entre frontend e API)
- **SQLite** (banco de dados leve em arquivo local, criado automaticamente na inicialização)

---

## Estrutura do Projeto

```text
MyTask/
├── backend/
│   ├── app.py               # Servidor Flask e rotas da API REST
│   ├── database.py          # Conexão e inicialização da tabela no SQLite
│   └── requirements.txt     # Dependências Python do backend
├── frontend/
│   ├── public/              # Arquivos estáticos e ícones
│   ├── src/
│   │   ├── assets/          # Logotipo SVG
│   │   ├── components/      # HeaderForm, TarefaLista e TarefaItem
│   │   ├── context/         # Context API (TituloContext)
│   │   ├── services/        # Integração HTTP com a API (TarefasService)
│   │   ├── styles/          # Estilos globais e variáveis de cores
│   │   ├── types/           # Tipagem TypeScript (Tarefa)
│   │   ├── App.tsx          # Componente principal e gerenciamento de estado
│   │   └── main.tsx         # Ponto de entrada da aplicação
│   ├── index.html
│   ├── package.json
│   └── vite.config.ts
└── README.md
```

---

## Endpoints da API

Base URL padrão local: `http://localhost:5000/api`

| Método   | Rota            | Descrição                                | Corpo (JSON)                    |
| :------- | :-------------- | :--------------------------------------- | :------------------------------ |
| `GET`    | `/tarefas`      | Lista todas as tarefas cadastradas       | —                               |
| `POST`   | `/tarefas`      | Cria uma nova tarefa                     | `{ "titulo": "Estudar Flask" }` |
| `PATCH`  | `/tarefas/<id>` | Atualiza o status de conclusão da tarefa | `{ "completa": true }`          |
| `DELETE` | `/tarefas/<id>` | Remove uma tarefa pelo ID                | —                               |

---

## Como Rodar Localmente (Sem Docker)

### Pré-requisitos

Certifique-se de ter instalado em sua máquina:

- [Git](https://git-scm.com/)
- [Python 3.10+](https://www.python.org/downloads/) (com `pip`)
- [Node.js 18+](https://nodejs.org/) (com `npm`)

---

### 1. Clonar o repositório

```bash
git clone https://github.com/leandromqs/MyTasks.git
cd MyTasks
```

---

### 2. Configurar e iniciar o Backend (API Flask + SQLite)

Abra um terminal na raiz do projeto e entre na pasta `backend`:

```bash
cd backend
```

Crie e ative um ambiente virtual Python:

**Windows (PowerShell):**

```powershell
python -m venv .venv
.\.venv\Scripts\Activate.ps1
```

**Windows (CMD):**

```cmd
python -m venv .venv
.venv\Scripts\activate.bat
```

**Linux / macOS:**

```bash
python3 -m venv .venv
source .venv/bin/activate
```

Instale as dependências e execute o servidor:

```bash
pip install -r requirements.txt
python app.py
```

> Na primeira execução, o arquivo `backend/database.db` e a tabela `tarefas` serão criados automaticamente.
> O backend ficará disponível em: `http://localhost:5000`

---

### 3. Configurar e iniciar o Frontend (React + Vite)

Abra um **novo terminal** (mantendo o backend rodando) e acesse a pasta `frontend`:

```bash
cd frontend
```

> **Opcional:** Por padrão, o frontend consome a API em `http://localhost:5000/api`. Caso queira apontar para outro endereço, defina a variável `VITE_API_URL` em um arquivo `frontend/.env` (ex.: `VITE_API_URL=http://localhost:5000/api`).

Instale as dependências e inicie o servidor de desenvolvimento:

```bash
npm install
npm run dev
```

Acesse a aplicação no navegador pelo endereço exibido no terminal (por padrão):
`http://localhost:5173`

---

## Scripts Disponíveis no Frontend

Dentro da pasta `frontend/`, você também pode utilizar:

- `npm run dev` — Inicia o servidor de desenvolvimento com Vite
- `npm run build` — Compila o TypeScript e gera o build de produção em `dist/`
- `npm run lint` — Executa a verificação de lint com ESLint
- `npm run preview` — Visualiza localmente o build de produção

---

## Autor

Desenvolvido por **leandromqs** — [GitHub](https://github.com/leandromqs)

# HelpDesk — Hackathon Individual

Sistema para registrar e acompanhar chamados de suporte técnico. O Angular cadastra, lista e exclui chamados; o app Expo consulta os chamados e altera o status. As duas interfaces usam a mesma API REST em Java.

**Aluno:** Vitor Henrique Oliveira
**Board (GitHub Projects):** https://github.com/users/VitorHenriqueOliveira/projects/6

## Estrutura

```
hackathon-helpdesk/
├── backend/          API Java Spring Boot + H2
├── frontend-web/     Angular
├── frontend-mobile/  Expo / React Native (expo-router)
├── README.md
└── .gitignore
```

## Modelo de dados — Chamado

| Campo | Tipo | Regra |
|-------|------|-------|
| id | Long | Gerado automaticamente |
| titulo | String | Obrigatório |
| descricao | String | Obrigatório |
| solicitante | String | Obrigatório |
| status | String | `ABERTO`, `EM_ATENDIMENTO` ou `RESOLVIDO` (novo chamado começa `ABERTO`) |

## 1. API — Java Spring Boot

Requisitos: Java 17 ou superior.

```bash
cd backend
mvnw spring-boot:run        # Windows
./mvnw spring-boot:run      # Linux/Mac
```

- **URL da API:** http://localhost:8080/api/chamados
- **Console H2:** http://localhost:8080/h2 (JDBC URL `jdbc:h2:mem:helpdeskdb`, usuário `sa`, senha vazia)

| Método | Endpoint | Operação | Respostas |
|--------|----------|----------|-----------|
| GET | `/api/chamados` | Listar | 200 |
| GET | `/api/chamados/{id}` | Consultar | 200, 404 |
| POST | `/api/chamados` | Cadastrar | 201, 400 |
| PUT | `/api/chamados/{id}` | Atualizar (inclui status) | 200, 400, 404 |
| DELETE | `/api/chamados/{id}` | Excluir | 204, 404 |

Camadas em `br.com.helpdesk`: `model` (Entity), `repository`, `service`, `controller`, `config` (CORS) e `handler` (erros).

## 2. Web — Angular

Requisitos: Node.js 18 ou superior.

```bash
cd frontend-web
npm install
npm start
```

Abrir http://localhost:4200. Telas: **Chamados** (lista, atualizar e excluir) e **Novo chamado** (formulário com validação).

## 3. Mobile — Expo

```bash
cd frontend-mobile
npm install
npx expo start --web     # abre no navegador do PC
npx expo start           # para abrir no celular com o Expo Go
```

Telas: lista de chamados → detalhes → alterar status.
No celular, troque `localhost` pelo IP do PC (comando `ipconfig`) em `frontend-mobile/src/api.js`.

## Demonstração

1. Cadastrar um chamado no Angular.
2. Consultar o chamado no Expo.
3. Alterar o status pelo Expo.
4. Clicar em **Atualizar** no Angular e conferir o novo status.

## Fluxo de trabalho no GitHub

- `main` com a versão oficial; após o commit inicial, alterações apenas por Pull Request.
- Uma branch por tarefa (`feature/...` e `docs/...`), cada PR com `Closes #N`.
- Commits no padrão `:emoji: tipo: Mensagem` (ex.: `:sparkles: feat: ...`).

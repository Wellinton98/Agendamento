# AgendaFácil

Sistema web de agendamento online desenvolvido para barbearias. O projeto reúne uma página pública para clientes realizarem agendamentos e um painel administrativo para gerenciar a rotina do estabelecimento.

## Funcionalidades

- **Página pública de agendamento:** apresentação do estabelecimento, serviços e profissionais, com seleção de data e horário.
- **Verificação de disponibilidade:** consulta dos horários de trabalho e dos agendamentos existentes para evitar reservas conflitantes para o mesmo profissional.
- **Painel administrativo:** visão geral dos agendamentos e indicadores do dia.
- **Gerenciamento de serviços:** cadastro, edição e desativação de serviços, com duração e preço.
- **Gerenciamento de profissionais:** cadastro de profissionais e configuração dos horários de trabalho.
- **Configurações do estabelecimento:** edição dos dados e do endereço público (slug) da página de agendamento.
- **Persistência local:** armazenamento dos dados em banco SQLite.

> **Estado do projeto:** esta versão do repositório contém o fluxo de agendamento e o painel administrativo de um estabelecimento. A evolução para uma plataforma SaaS multiempresa, com contas e isolamento de dados por estabelecimento, deve ser considerada trabalho em desenvolvimento até que esteja implementada e validada nesta branch.

## Tecnologias utilizadas

- React 19
- TypeScript
- Vite 8
- Tailwind CSS 4
- Express
- SQLite com better-sqlite3
- Motion
- Lucide React

## Ferramentas de desenvolvimento

O projeto foi desenvolvido com apoio do **Google AI Studio**, ferramenta de inteligência artificial do Google utilizada como apoio durante a criação e evolução da aplicação.

## Requisitos

- Node.js compatível com o Vite 8 (Node.js 20.19+ ou 22.12+; versões mais recentes também podem ser utilizadas).
- npm.

## Como executar localmente

1. Clone o repositório:

   ```bash
   git clone https://github.com/Wellinton98/Agendamento.git
   ```

2. Entre na pasta do projeto:

   ```bash
   cd Agendamento
   ```

3. Instale as dependências:

   ```bash
   npm install
   ```

4. Inicie o servidor de desenvolvimento:

   ```bash
   npm run dev
   ```

5. Acesse no navegador o endereço local exibido no terminal.

Na primeira inicialização, o sistema prepara o banco SQLite e insere dados demonstrativos quando o banco ainda não possui um estabelecimento cadastrado.

## Scripts disponíveis

| Comando | Descrição |
| --- | --- |
| `npm run dev` | Inicia o servidor de desenvolvimento |
| `npm run build` | Gera a versão de produção do frontend |
| `npm run preview` | Executa a prévia do build do Vite |
| `npm run lint` | Executa a verificação de tipos do TypeScript |
| `npm start` | Inicia o servidor da aplicação |

## Estrutura geral

- `src/components/` — componentes e telas da aplicação.
- `src/server/` — banco de dados e regras de disponibilidade.
- `src/shared/` — tipos compartilhados entre frontend e backend.
- `src/lib/` — utilitários e comunicação com a API.
- `server.ts` — servidor Express e rotas da API.

## Banco de dados

O banco SQLite é inicializado automaticamente pelo servidor. Os dados são armazenados localmente na pasta `data/`. Faça cópias de segurança periódicas do banco para evitar perda de informações.

## Autor

Desenvolvido por **Wellinton Braz Lima**.

## Licença

Nenhuma licença de uso ou distribuição foi definida neste repositório até o momento. Consulte o autor antes de reutilizar, modificar ou comercializar o projeto.

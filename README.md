# AgendaFácil

Sistema web de agendamento online desenvolvido para barbearias. O projeto reúne uma página pública para clientes realizarem agendamentos e um painel administrativo para gerenciar a rotina do estabelecimento.

## Funcionalidades

- **Página pública de agendamento:** apresentação do estabelecimento, serviços e profissionais, com seleção de data e horário.
- **Verificação de disponibilidade:** consulta dos horários de trabalho e dos agendamentos existentes para evitar reservas conflitantes para o mesmo profissional.
- **Painel administrativo:** visão geral dos agendamentos e indicadores do dia.
- **Gerenciamento de serviços:** cadastro, edição e desativação de serviços, com duração e preço.
- **Gerenciamento de profissionais:** cadastro de profissionais e configuração dos horários de trabalho.
- **Configurações do estabelecimento:** edição dos dados e do endereço público (slug) da página de agendamento.
- **Contas por estabelecimento:** cadastro e login próprios para cada barbearia.
- **Isolamento administrativo:** as rotas do painel exigem sessão autenticada e consultam os dados vinculados à conta.
- **Sessões:** cookies HttpOnly com expiração e logout.
- **Capacidade inicial:** limite de cadastro configurado para 10 barbearias clientes.
- **Persistência:** armazenamento em banco SQLite.

 > **Estado do projeto:** esta branch contém a primeira implementação SaaS: cadastro, login, sessão e isolamento das rotas administrativas por estabelecimento. O limite de 10 contas é uma configuração inicial. A implantação em produção ainda depende de revisão operacional, configuração de persistência/backup e validação final.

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

Na primeira inicialização, o sistema prepara o banco SQLite e insere dados demonstrativos quando o banco ainda não possui um estabelecimento cadastrado. Abra `/login` para entrar ou criar a conta de uma barbearia. O cadastro exige senha com pelo menos 10 caracteres. Cada nova conta recebe um estabelecimento próprio e um endereço público exclusivo.

## Testes automatizados

O workflow do GitHub Actions executa a verificação TypeScript, o build de produção e testes de integração para cadastro, login, logout, autorização, isolamento entre duas barbearias e limite de 10 contas.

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

O banco SQLite é inicializado automaticamente pelo servidor. Por padrão, os dados são armazenados em `data/agendafacil.db`. Defina `DATABASE_PATH` com o caminho absoluto do arquivo para usar um disco persistente (por exemplo, `/var/data/agendafacil.db` no Render, após montar um Persistent Disk). O diretório é criado automaticamente. Os arquivos do banco e seus journals SQLite são ignorados pelo Git. Em produção, configure armazenamento persistente e mantenha backups testados; não use o filesystem efêmero do servidor como armazenamento definitivo.

O servidor utiliza `PORT` quando fornecida pela plataforma (fallback local: `3000`). As rotas de cadastro e login possuem limitação básica de tentativas por endereço IP, em memória por instância: 15 cadastros e 10 logins a cada 15 minutos. Essa proteção é adequada como camada inicial para uma instância, mas deve ser substituída por um limitador compartilhado/persistente antes de escalar horizontalmente.

## Autor

Desenvolvido por **Wellinton Braz Lima**.

## Licença

Nenhuma licença de uso ou distribuição foi definida neste repositório até o momento. Consulte o autor antes de reutilizar, modificar ou comercializar o projeto.

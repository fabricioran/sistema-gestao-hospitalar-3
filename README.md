<h1 align="center">
  <span style="color: #0a2540;">MedConnect</span>
</h1>

<p align="center">
  <strong>Gestão operacional, administrativa e clínica integrada</strong><br>
  Para clínicas médicas e estabelecimentos de saúde de pequeno e médio porte.
</p>

<p align="center">
  <a href="https://www.php.net/"><img src="https://img.shields.io/badge/PHP-8.2%2B-777BB4?logo=php&logoColor=white" alt="PHP 8.2 ou superior"></a>
  <a href="https://laravel.com/"><img src="https://img.shields.io/badge/Laravel-12-FF2D20?logo=laravel&logoColor=white" alt="Laravel 12"></a>
  <a href="https://mariadb.org/"><img src="https://img.shields.io/badge/MySQL-MariaDB-4479A1?logo=mysql&logoColor=white" alt="MySQL e MariaDB"></a>
  <img src="https://img.shields.io/badge/Licen%C3%A7a-MIT-18794E" alt="Licença MIT declarada no Composer">
</p>

---

## Sobre o projeto

O **MedConnect** é uma aplicação web construída com Laravel para integrar a gestão operacional, administrativa e clínica de clínicas médicas e estabelecimentos de saúde de pequeno e médio porte. O projeto reúne um portal público de apresentação e uma área autenticada para apoiar as rotinas de atendimento.

O sistema organiza informações e fluxos para diferentes perfis de colaboradores. Seu desenvolvimento também considera acessibilidade, validação de dados e uma interface que se adapta a diferentes tamanhos de tela.

> **Agendamento pelo portal:** o botão será direcionado ao WhatsApp da empresa que utilizar o sistema. O número ou link de atendimento deverá ser configurado para cada implantação; até essa configuração, a versão atual exibe uma página informativa.

## Índice

- [Funcionalidades](#funcionalidades)
- [Perfis de acesso](#perfis-de-acesso)
- [Tecnologias](#tecnologias)
- [Como executar localmente](#como-executar-localmente)
- [Banco de dados e segurança](#banco-de-dados-e-segurança)
- [Testes](#testes)
- [Estrutura do projeto](#estrutura-do-projeto)
- [Documentação](#documentação)
- [Próximas melhorias](#próximas-melhorias)
- [Licença](#licença)

## Funcionalidades

### Portal público

- Apresentação da clínica, especialidades e exames.
- Informações de contato e navegação entre seções.
- Aviso claro quando o agendamento online não está disponível.

### Área interna

- **Painel:** indicadores de consultas do dia, pacientes, prontuários e atendimentos aguardando.
- **Agendamentos:** calendário mensal, cadastro, edição e exclusão de consultas.
- **Pacientes:** dados do paciente associados ao fluxo de agendamento.
- **Prontuários:** busca por CPF ou ID, diagnóstico, prescrição e tipo sanguíneo.
- **Anexos clínicos:** envio de arquivos PDF, PNG ou JPG, com limite de 5 MB por arquivo.
- **Colaboradores:** cadastro, ativação, desativação e exclusão de contas.
- **Acesso por perfil:** navegação e rotas protegidas conforme o papel do colaborador.

### Acessibilidade e experiência

- Link para pular ao conteúdo principal e regiões semânticas.
- Rótulos nos campos, foco visível e mensagens de estado.
- Tabelas com cabeçalhos e adaptação para telas menores.
- Suporte à preferência por menos animações em telas compatíveis.

Os recursos existentes e as verificações ainda pendentes estão descritos no [resumo de acessibilidade](docs/acessibilidade-resumo.pdf).

## Perfis de acesso

| Perfil | Áreas disponíveis |
|---|---|
| **Administrador** | Painel, agendamentos, prontuários e gestão de colaboradores. |
| **Médico** | Painel, agendamentos e prontuários. |
| **Recepção** | Agendamentos. |

O acesso às rotas internas exige autenticação. As permissões também são aplicadas no servidor, não apenas pela exibição dos itens de navegação.

## Tecnologias

| Camada | Tecnologias |
|---|---|
| Servidor | PHP 8.2+, Laravel 12, Blade |
| Banco de dados | MySQL ou MariaDB |
| Interface | HTML, CSS e JavaScript |
| Ferramentas de frontend | Node.js, npm e Vite |
| Testes | PHPUnit 11 e testes do Laravel |

## Como executar localmente

### Requisitos

- PHP 8.2 ou superior e Composer.
- MySQL/MariaDB em execução.
- Node.js e npm para compilar os recursos de frontend.
- XAMPP é uma opção para desenvolvimento local no Windows.

### Instalação

1. Abra um terminal na pasta do projeto.
2. Instale as dependências do PHP:

   ```bash
   composer install
   ```

3. Crie o arquivo de ambiente local:

   **PowerShell**
   ```powershell
   Copy-Item .env.example .env
   ```

   **macOS / Linux**
   ```bash
   cp .env.example .env
   ```

4. Configure a conexão com o banco no `.env` local, usando os valores do seu ambiente. Mantenha usuários, senhas, chaves e outros segredos somente nesse arquivo; não os inclua no README nem os envie ao Git.

5. Para uma instalação local nova, gere a chave da aplicação e crie o link de armazenamento:

   ```bash
   php artisan key:generate
   php artisan storage:link
   ```

6. Instale e compile os recursos de frontend:

   ```bash
   npm install
   npm run build
   ```

7. Inicie o servidor local:

   ```bash
   php artisan serve
   ```

8. Acesse <http://127.0.0.1:8000>.

Durante o desenvolvimento, use `npm run dev` em outro terminal para recompilar os recursos conforme os arquivos são alterados.

## Banco de dados e segurança

> **Atenção:** não execute migrations ou seeders contra um banco que contenha dados existentes sem confirmar o impacto e criar um backup. O script `composer setup` executa migrations automaticamente; não o use contra um banco existente sem revisar o procedimento.

- Use um banco isolado para desenvolvimento e testes que possam alterar o schema.
- Não compartilhe nem envie o arquivo `.env`; ele pode conter chaves e credenciais.
- Troque credenciais padrão e configure `APP_DEBUG=false` antes de qualquer publicação.
- Prontuários contêm informações sensíveis. Não use dados clínicos reais em demonstrações ou testes sem autorização e controles adequados.
- Antes de uso em produção, revise permissões, armazenamento de anexos, backups, logs e requisitos de privacidade aplicáveis.

## Testes

Execute a suíte automatizada com:

```bash
php artisan test
```

O ambiente de testes está configurado no `phpunit.xml` para usar SQLite em memória, separando os testes do banco MySQL/MariaDB configurado para a aplicação.

Os testes automatizados são apenas uma parte da validação. Navegação completa por teclado, leitor de tela, zoom e diferentes larguras de tela ainda precisam de verificação manual; consulte o [resumo de acessibilidade](docs/acessibilidade-resumo.pdf).

## Estrutura do projeto

```text
app/
  Http/Controllers/   Fluxos de autenticação, agenda, prontuários e colaboradores
  Models/             Modelos de domínio e relações Eloquent
routes/
  web.php             Rotas públicas e autenticadas
resources/views/      Templates Blade
public/
  css/                Estilos da interface
  js/                 Scripts da interface
database/migrations/  Estrutura e evolução do banco
tests/                Testes automatizados
docs/                 Guias e documentos do projeto
```

## Documentação

| Documento | Formato |
|---|---|
| [Backlog e quadro de tarefas](docs/backlog-quadro-tarefas.md) | [PDF](docs/backlog-quadro-tarefas.pdf) |
| [Avaliação heurística](docs/relatorio-avaliacao-heuristica.md) | [PDF](docs/relatorio-avaliacao-heuristica.pdf) |
| [Acessibilidade — resumo ampliado](docs/acessibilidade-resumo.md) | [PDF](docs/acessibilidade-resumo.pdf) |
| [Guia de acessibilidade](docs/acessibilidade.md) | Markdown |
| [Protótipo e telas planejadas](docs/figma-prototipo.md) | Markdown |

## Próximas melhorias

- Reativar ou substituir o fluxo de agendamento público.
- Impedir conflitos de horário na agenda.
- Concluir a persistência de dados profissionais como CRM.
- Separar a manutenção de pacientes do cadastro de consultas.
- Ampliar testes de usabilidade, acessibilidade e permissões.

Consulte o [backlog priorizado](docs/backlog-quadro-tarefas.md) para histórias e critérios de aceite.

## Licença

O `composer.json` declara a licença MIT. Inclua e revise o arquivo `LICENSE` com o titular correto antes de distribuir o projeto.

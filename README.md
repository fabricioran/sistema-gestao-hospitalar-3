<div align="center">

# MedConnect

### Protótipo de interface para gestão de uma clínica médica

Páginas demonstrativas para o portal público e a área interna de uma clínica, construídas com HTML, CSS e JavaScript.

![HTML5](https://img.shields.io/badge/HTML5-E34F26?logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?logo=javascript&logoColor=black)

</div>

---

## Sobre o projeto

O **MedConnect** é um protótipo front-end de um sistema para clínicas médicas. Ele reúne um portal público e telas demonstrativas para rotinas administrativas e clínicas, com navegação entre páginas e validações de formulário no navegador.

> **Importante:** este repositório contém somente a interface estática. Não há servidor, banco de dados ou autenticação real. Os formulários são demonstrativos e não enviam nem salvam dados. Use apenas informações fictícias.

## Páginas

| Arquivo | Conteúdo |
|---|---|
| [`index.html`](index.html) | Portal público, especialidades, exames e contato |
| [`login.html`](login.html) | Tela de login demonstrativa |
| [`dashboard.html`](dashboard.html) | Painel com indicadores e consultas fictícias |
| [`agendamentos.html`](agendamentos.html) | Interface de agendamentos |
| [`prontuarios.html`](prontuarios.html) | Interface demonstrativa de prontuários |
| [`funcionarios.html`](funcionarios.html) | Gestão demonstrativa de colaboradores |
| [`agendamento-indisponivel.html`](agendamento-indisponivel.html) | Aviso sobre agendamento online indisponível |
| [`acesso-negado.html`](acesso-negado.html) | Tela de acesso negado |

## Tecnologias

- HTML5
- CSS3
- JavaScript

O projeto não requer instalação de dependências nem etapa de build.

## Como visualizar

1. Clone o repositório ou baixe os arquivos.
2. Abra `index.html` no navegador.

Para executar em um servidor local, use a extensão **Live Server** do VS Code ou coloque a pasta na raiz pública do Apache/XAMPP e acesse pelo endereço local correspondente.

### GitHub Pages

Como o arquivo `index.html` está na raiz do repositório, o projeto pode ser publicado pelo GitHub Pages usando a branch `main` e a pasta `/(root)` em **Settings → Pages**.

## Documentação

Os documentos de planejamento e avaliação abaixo acompanham o projeto MedConnect. Alguns descrevem a versão Laravel mais ampla; este repositório, por sua vez, publica somente o protótipo estático em HTML, CSS e JavaScript.

| Documento | Formato |
|---|---|
| [Backlog e quadro de tarefas](docs/backlog-quadro-tarefas.md) | [PDF](docs/backlog-quadro-tarefas.pdf) |
| [Avaliação heurística](docs/relatorio-avaliacao-heuristica.md) | [PDF](docs/relatorio-avaliacao-heuristica.pdf) |
| [Acessibilidade — resumo ampliado](docs/acessibilidade-resumo.md) | [PDF](docs/acessibilidade-resumo.pdf) |
| [Guia de acessibilidade](docs/acessibilidade.md) | Markdown |
| [Protótipo e telas planejadas](docs/figma-prototipo.md) | Markdown |

## Estrutura

```text
.
├── index.html
├── login.html
├── dashboard.html
├── agendamentos.html
├── prontuarios.html
├── funcionarios.html
├── acesso-negado.html
├── agendamento-indisponivel.html
├── public/
│   ├── css/       # Folhas de estilo
│   ├── images/    # Imagens utilizadas pela interface
│   └── js/        # Scripts e comportamentos demonstrativos
└── docs/          # Documentos do projeto
```

As páginas ficam na raiz para que `index.html` funcione como entrada padrão do GitHub Pages; estilos, scripts e imagens ficam agrupados em `public/`.

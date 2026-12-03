# Acessibilidade no MedConnect

**Resumo ampliado · 01/12/2026**

Este relatório resume os recursos de acessibilidade registrados no projeto, as evidências disponíveis e os testes que faltam. É uma revisão do código e da documentação; não é uma certificação nem substitui testes com usuários.

## Recursos identificados

| Área | O que existe no projeto | Observação |
|---|---|---|
| Idioma e estrutura | Páginas em português (`pt-BR`), regiões semânticas e link para pular ao conteúdo principal. | Ajuda a encontrar e entender as áreas da página. |
| Teclado e foco | Estilos de foco visível e link de navegação por teclado. | A navegação completa por teclado ainda precisa ser testada. |
| Formulários | Campos com rótulos, ajuda e associações de erro; validação no navegador e no servidor. | Testar também a correção de dados após erros. |
| Mensagens | Estados de sucesso e erro usam regiões anunciáveis, como `role="status"` e `role="alert"`. | Confirmar os anúncios com leitor de tela. |
| Tabelas e anexos | Tabelas com cabeçalhos/legendas; seletor de anexos utilizável por teclado e com anúncio da seleção. | Verificar os fluxos completos com tecnologia assistiva. |
| Layout e movimento | Estilos responsivos e suporte à preferência por menos animações. | Testar zoom e diferentes larguras de tela. |
| Contraste | Algumas combinações de texto e fundo foram medidas. | A verificação não cobre todos os textos, estados e componentes. |

## Verificações já registradas

O guia do projeto registra **4 testes automatizados aprovados (12 verificações/assertions)**, inspeção da árvore de acessibilidade em telas do painel e agendamentos e teste do link para o conteúdo principal. Também registra estas combinações de contraste:

- Texto secundário em fundo claro: **5,64:1**.
- Azul em branco: **5,93:1**.
- Texto de erro em fundo de erro: **5,30:1**.

Esses resultados são parciais: não comprovam que todas as telas estejam acessíveis. Este resumo não repetiu nem executou esses testes.

## Testes que faltam

| Teste | Como verificar | Critério de aprovação |
|---|---|---|
| Teclado | Percorrer login, agenda, prontuário e gestão de colaboradores com Tab, Shift+Tab, Enter e Espaço. | Foco visível, ordem compreensível e todas as ações importantes disponíveis sem mouse. |
| Leitor de tela | Testar títulos, navegação, campos, tabelas e mensagens de sucesso/erro. | Rótulos, cabeçalhos e mudanças de estado são anunciados de forma compreensível. |
| Zoom e telas | Verificar zoom de 200% e larguras de 320, 768 e 1440 px. | Conteúdo e controles essenciais permanecem visíveis e utilizáveis. |
| Contraste | Medir texto, links, foco, botões e alertas em seus estados. | Texto normal com contraste mínimo de 4,5:1; revisar todos os estados visuais. |
| Ferramenta automática | Executar axe ou Lighthouse nas páginas principais. | Corrigir problemas graves/críticos e revisar avisos manualmente. |
| Formulários | Enviar dados inválidos e corrigir os campos indicados. | Erros claros, associados ao campo; dados já digitados são preservados quando possível. |

## Antes de considerar concluído

- [ ] Executar os testes pendentes nas páginas pública e autenticadas.
- [ ] Registrar navegador, página, resultado e problemas encontrados.
- [ ] Corrigir os problemas e repetir os testes.
- [ ] Revalidar acessibilidade sempre que layout ou formulários forem alterados.

**Acessibilidade é uma revisão contínua.** A presença de recursos no código não garante, por si só, uma experiência acessível em todas as telas.

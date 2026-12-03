# Guia de acessibilidade — MedConnect

Este guia reúne verificações práticas para desenvolver e revisar as páginas do MedConnect. Ele complementa o [resumo de acessibilidade](acessibilidade-resumo.md); não é uma certificação nem substitui testes com pessoas usuárias.

## Estrutura e navegação

- Defina o idioma da página (`lang="pt-BR"`) e use regiões semânticas, como `header`, `nav`, `main` e `footer`.
- Mantenha uma hierarquia de títulos lógica e inclua um link para pular diretamente ao conteúdo principal.
- Garanta que toda ação possa ser alcançada e operada pelo teclado, sem prender o foco.
- Mantenha o indicador de foco visível e em uma ordem de navegação previsível.
- Não use somente cor, posição ou ícones sem nome acessível para comunicar informação.

## Formulários e mensagens

- Associe cada campo a um rótulo visível e explique formatos ou requisitos quando necessário.
- Identifique erros em texto, associe-os ao campo correspondente e mova o foco para o primeiro erro quando apropriado.
- Preserve o que a pessoa já digitou quando a validação falhar.
- Anuncie mensagens importantes de sucesso e erro para tecnologias assistivas, sem depender apenas de mudanças visuais.
- Use controles nativos sempre que possível e forneça nomes acessíveis para botões e ícones interativos.

## Conteúdo visual e tabelas

- Use contraste de pelo menos 4,5:1 para texto normal e 3:1 para texto grande.
- Confira também o contraste de controles, foco e estados de erro.
- Dê texto alternativo às imagens informativas; deixe imagens decorativas fora da árvore de acessibilidade.
- Marque cabeçalhos de tabela e forneça contexto quando os dados precisarem de uma legenda.
- Verifique que o conteúdo continue disponível em zoom e em telas estreitas, sem rolagem horizontal desnecessária.
- Respeite a preferência por movimento reduzido e evite animações essenciais para compreender uma ação.

## Como revisar

1. Percorra os fluxos principais somente com teclado e confirme foco, ordem e operação.
2. Confira títulos, campos, tabelas e mensagens com um leitor de tela.
3. Teste zoom de 200% e larguras pequenas, incluindo 320 px.
4. Verifique contraste em estados normais, foco, erro e desabilitado.
5. Use ferramentas automáticas como apoio e revise manualmente cada resultado.
6. Repita as verificações após alterações em páginas, estilos ou formulários.

Não use dados clínicos reais em demonstrações ou testes sem autorização e controles adequados.

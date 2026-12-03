# Avaliação heurística do MedConnect

**Data:** 01/12/2026

Projeto MEDCONNECT: Revisei o portal, login, painel, agendamentos, prontuários e colaboradores. Esta é uma avaliação da interface e do código, não um teste com usuários.

**Notas:** 1 = pequeno · 2 = médio · 3 = importante.

| Heurística | Nota | O que encontrei | Sugestão |
|---|---:|---|---|
| 1. Mostrar o que está acontecendo | 1 | O painel mostra indicadores e as telas dão mensagens de sucesso e erro. | Padronizar as mensagens após cada ação. |
| 2. Usar a linguagem do usuário | 3 | O botão público de agendamento leva a um aviso; o pedido não é registrado. | Ativar o agendamento ou oferecer um canal de contato funcional. |
| 3. Dar controle ao usuário | 2 | É possível editar e há confirmação antes de excluir, mas não desfazer a exclusão. | Avaliar opção para restaurar registros excluídos. |
| 4. Manter padrões consistentes | 2 | A área interna compartilha layout, mas estilos variam entre as telas. | Padronizar botões, mensagens e estilos de foco. |
| 5. Evitar erros | 3 | Há validação, mas a agenda não impede conflito de horário. O campo CRM do médico pode não ser salvo. | Validar conflitos e garantir que o CRM seja salvo. |
| 6. Facilitar o reconhecimento | 1 | Campos têm rótulos e prontuários podem ser buscados por CPF ou ID. | Manter rótulos e explicar formatos esperados. |
| 7. Oferecer atalhos úteis | 2 | O painel tem atalhos, mas “Cadastrar paciente” abre a tela de agendamentos. | Corrigir o destino ou o nome do atalho. |
| 8. Mostrar só o necessário | 2 | A tabela de agendamentos é larga e mostra vários dados pessoais. | Exibir só os dados necessários para cada tarefa. |
| 9. Ajudar a corrigir erros | 2 | Se o agendamento falha na validação, os dados digitados não voltam ao formulário. | Preservar os dados e indicar qual campo corrigir. |
| 10. Oferecer ajuda | 2 | O login orienta procurar o administrador, mas faltam instruções para as tarefas. | Adicionar dicas curtas para agenda e prontuário. |

## O que priorizar

1. Fazer o agendamento público funcionar ou direcionar para um contato ativo.
2. Impedir horários conflitantes e confirmar que o CRM do médico é salvo.
3. Preservar os dados dos formulários quando houver erro.
4. Corrigir o atalho de cadastro e simplificar a tabela de agendamentos.
5. Testar navegação por teclado, leitor de tela e telas de celular.

**Limite:** não foram feitos testes com usuários nem testes com dados clínicos reais. As sugestões são próximas melhorias, não alterações já realizadas.

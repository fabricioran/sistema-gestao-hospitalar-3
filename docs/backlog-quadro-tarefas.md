# Backlog do produto e quadro de tarefas — MedConnect

**Versão:** 1.0 · **Data:** 01/12/2026

**Base:** telas, rotas e fluxos atualmente encontrados no projeto MedConnect.

**Objetivo:** organizar o escopo existente e as próximas entregas do sistema de gestão clínica.

> Os itens marcados como implementados foram identificados no código. Isso não significa que tenham sido homologados em produção. Prioridades e estimativas são propostas iniciais; 1, 2, 3, 5 e 8 pontos representam esforço relativo, não prazo.

## Produto e perfis

O MedConnect combina um portal público de apresentação da clínica com um sistema interno para colaboradores. O portal divulga especialidades e exames; a área autenticada oferece painel, agendamentos, prontuários e administração de colaboradores.

| Perfil | Necessidades principais |
|---|---|
| Recepção | Cadastrar, consultar, alterar e excluir agendamentos e dados de pacientes. |
| Médico | Localizar pacientes e registrar evolução, prescrição e exames anexos. |
| Administrador | Acompanhar indicadores e administrar acessos dos colaboradores. |
| Paciente/visitante | Conhecer a clínica e solicitar um agendamento sem depender de um fluxo indisponível. |

## Quadro de tarefas

| Implementado no código — validar | A validar | A fazer — priorizado |
|---|---|---|
| **MC-01 · Acesso por perfil** — login/logout e áreas de administração, médico e recepção. | **MC-08 · Homologar fluxos por perfil** — testar permissões, erros e ações permitidas em cada área. | **MC-10 · Agendamento público** — substituir a tela de indisponibilidade por solicitação online. |
| **MC-02 · Agendamentos** — calendário mensal e operações de cadastro, edição e exclusão. | **MC-09 · Conferir cadastro profissional** — o formulário solicita CRM; verificar persistência e edição. | **MC-11 · Confirmar/cancelar consulta** — expor transições de status na interface. |
| **MC-03 · Prontuário** — busca por CPF/ID, diagnóstico, prescrição e anexos PDF/imagem até 5 MB. | **MC-12 · Testar acessibilidade/usabilidade** — teclado, leitor de tela e larguras de tela. | **MC-13 · Evitar conflitos de horário** — validar regras antes de gravar uma consulta. |
| **MC-04 · Colaboradores** — cadastro, ativação, desativação e exclusão com proteção da própria conta. | **MC-14 · Testes de aceitação** — cobrir fluxos críticos e regressão. | **MC-15 · Cadastro de paciente** — permitir manter cadastro sem criar consulta como efeito colateral. |
| **MC-05 · Painel** — indicadores e consultas do dia. |  | **MC-16 · Busca e filtros** — localizar consultas por período, paciente e status. |
| **MC-06 · Portal público** — apresentação, especialidades, exames e contato. |  | **MC-17 · Privacidade e auditoria** — revisar acesso a dados clínicos e registrar ações relevantes. |
| **MC-07 · Interface acessível/responsiva** — rótulos, foco, skip link e tabelas adaptáveis identificados nas telas. |  | **MC-18 · Protótipo e documentação** — concluir protótipo visual e remover link provisório do Figma. |

### Decisões e dependências

- **MC-10:** definir se o pedido de consulta será confirmado automaticamente ou pela recepção, quais dados do paciente serão obrigatórios e como serão tratados horários disponíveis. A chamada pública atual leva à tela “Agendamento indisponível”.
- **MC-11 e MC-13:** acordar os estados e as regras de conflito antes de fechar os critérios de aceite (por exemplo, duração da consulta, tolerância e cancelamento).
- **MC-17:** validar requisitos de privacidade com responsáveis pelo produto e pela operação antes de estabelecer retenção, auditoria e permissões.
- Projeto — Pontos são estimativas iniciais de esforço, não duração; prioridades e prazos podem ser ajustados conforme o andamento.

## Backlog priorizado

**MoSCoW:** Must = essencial; Should = importante; Could = desejável. **Estimativa:** pontos relativos.

| ID | Prioridade / pontos | História e critérios de aceite | Situação |
|---|---|---|---|
| MC-10 | Must · 8 | **Como paciente, quero solicitar uma consulta pelo portal.** O fluxo substitui a tela de indisponibilidade; valida os campos acordados; informa claramente se o pedido foi recebido; evita duplicidade na submissão. | Backlog; depende de regras do agendamento. |
| MC-11 | Must · 5 | **Como recepção, quero confirmar ou cancelar uma consulta.** A interface permite selecionar apenas estados válidos; a alteração persiste; a lista e o painel refletem o novo estado; há confirmação antes de cancelar. | Backlog; regras de status a confirmar. |
| MC-13 | Must · 5 | **Como recepção, quero evitar conflitos de horário.** O sistema verifica a regra de disponibilidade acordada antes de salvar; rejeita conflitos com mensagem clara; mantém dados existentes inalterados. | Backlog; depende de regra de agenda. |
| MC-09 | Must · 3 | **Como administrador, quero manter o CRM de médicos.** O CRM é validado quando o perfil é médico, salvo e exibido ao reabrir o cadastro; perfis não médicos não exigem CRM. | A validar: o formulário solicita CRM, mas a validação do controller consultado não inclui esse campo. |
| MC-08 | Must · 3 | **Como equipe, quero verificar acesso conforme o perfil.** Administrador, médico e recepção acessam apenas as rotas autorizadas; tentativas não autorizadas são bloqueadas e não alteram dados. | A validar. |
| MC-14 | Must · 5 | **Como equipe, quero testes dos fluxos críticos.** Há testes automatizados para login/perfis, agendamento, prontuário e colaboradores; falhas de validação e regressões são detectadas. | Backlog de validação. |
| MC-17 | Must · 8 | **Como responsável clínico, quero proteger e rastrear dados de saúde.** A equipe aprova matriz de acesso e política de auditoria; acessos e alterações sensíveis ficam rastreáveis sem expor conteúdo clínico em logs. | Backlog; requisitos a validar. |
| MC-15 | Should · 5 | **Como recepção, quero cadastrar/atualizar um paciente independentemente de uma consulta.** O cadastro pode ser salvo sem criar agendamento; CPF duplicado é tratado com mensagem clara; a edição mantém integridade dos dados. | Backlog. |
| MC-16 | Should · 3 | **Como recepção, quero filtrar agendamentos.** Consigo pesquisar por paciente e restringir por período/status; resultados vazios e erros são comunicados; filtros podem ser limpos. | Backlog. |
| MC-12 | Should · 3 | **Como usuário, quero concluir os fluxos com diferentes dispositivos e tecnologias assistivas.** Fluxos críticos são testados por teclado; foco e nomes acessíveis são compreensíveis; layout é verificado em 320, 768 e 1440 px. | A validar. |
| MC-18 | Could · 2 | **Como stakeholder, quero consultar o protótipo e a documentação atualizados.** O link publicado abre o protótipo correto; os fluxos documentados correspondem ao sistema entregue. | Backlog; link atual do Figma é provisório. |

### Definição de pronto

Uma tarefa só deve ir para **Concluído** após critérios de aceite verificados, validações no servidor, autorização adequada ao perfil e testes relevantes aprovados. Para interface, incluir verificação responsiva e acessível; para dados clínicos, confirmar que nenhum dado real é exposto em ambientes de teste ou logs.

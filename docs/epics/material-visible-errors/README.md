# Erros visíveis nos materiais

A antiga faixa de A2.02 não deixava evidência do motivo da falha. O leitor agora comunica o diagnóstico técnico das falhas que ele exibe ao portal Teacher de mesma origem. O áudio usa o ponto comum de falha terminal. Os demais eventos correspondem às mensagens de vídeo, notas e dever no material. A tentativa cancelada ao trocar de página e a recuperação bem-sucedida mantêm seus estados anteriores.

O contrato v1 informa a revisão, chave do material, página e sinais técnicos permitidos. O portal autentica a professora, verifica a origem e o iframe e envia o diagnóstico ao Cloud Logging. O log não inclui texto da aula, rascunho, resposta ou identidade do aluno. Diagnóstico é independente da interface e do estado do player.

Impacto renderizado none. A entrega altera o registro técnico e preserva as mensagens, ações e estados do material. Os testes focados do controlador de áudio passaram. A adoção do artefato e o teste de registro pertencem à integração no Teacher.

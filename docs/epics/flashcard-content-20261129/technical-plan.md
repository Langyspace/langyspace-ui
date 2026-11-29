# Plano técnico

Fonte canônica: UI main 056ef06f, confirmada no manifest HTTP Teacher. Student base e6420e23; Teacher base 4c021c08. Não editar o pacote instalado ou o checkout de outra frente.

1. Inventariar fontes compiladas, cartões e mídias efetivas. Preservar snapshot escolar de produção só leitura.
2. FrontPrompt opcional em PracticeCard e FlashcardSessionCard; MessageBubble nativo. HideFrontText opt-in no componente compartilhado para pistas visuais. Gallery adota essa opção. Verso EN/PT.
3. Student mantém seu adaptador de domínio FlashcardsV2, usando MessageBubble público do pacote 4.1 existente; passa frontPrompt no DTO/gerador e mostra visualLabel dos 36 símbolos A1.02. Frente não entrega termo, IPA ou exemplo e não reproduz automaticamente a resposta visual. Não editar handlers de avaliação/agendamento.
4. Teacher preserva campo opcional em contratos, valida no máximo 170 caracteres e projeta ao portal. Sem alteração de atribuição/progressão/revisão.
5. Snapshot de publicação identifica que Student perde imageRegion: carga de conteúdo proposta substitui 42 atlas por imagens individuais nativas já existentes, com SHA-256. Nenhum upload/carga executado.
6. Rascunho A1.01 de 20 separado da missão atual. Paris 54-fonte/40-publicado exige reconciliação separada, sem regenerar o catálogo inteiro.
7. Integração em homologação na ordem UI, backend e Student, depois conteúdo/mídia e revisão humana. Fontes e patches locais não comprovam publicação.

Testes históricos restauram somente os deltas documentados após exigir o valor novo; contagens/identidades e hashs históricos continuam protegidos. Nenhuma flexibilização genérica de baseline.

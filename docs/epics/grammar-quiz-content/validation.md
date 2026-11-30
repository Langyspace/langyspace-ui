# Quizzes de gramática do curso

Os 31 quizzes têm 186 questões. O texto e a ordem das opções dos 31 JSON de autoria foram comparados com o catálogo final entregue ao Student. Nenhuma das 109 substituições de áudio altera o ID da questão.

Para verificar a autoria e as gravações a partir da raiz do repositório, execute `node scripts/validate-grammar-quiz-source.mjs`. Um argumento opcional com o caminho do JSON de publicação compara também o texto, as alternativas, o gabarito, o feedback e os destinos das novas gravações em cada atividade. O catálogo usado nesta revisão tem SHA-256 `d32a7e905862ab8f9dafe7a9bef159ca20a8b76e65fd2f68386757043d37e45e`.

A verificação resolveu os 372 vínculos de áudio nos módulos TypeScript e conferiu o conteúdo dos MP3s pelo SHA-256. Nas 109 gravações atualizadas, conferiu ainda as referências da proveniência, o número de bytes e a contagem de quadros da montagem. As narrações de lacunas guardam um intervalo de silêncio na posição do espaço. A revisão de pronúncia é uma avaliação perceptiva distinta.

Para comparar os 372 vínculos com o catálogo histórico de mídia do Student e suas substituições versionadas, use `node scripts/validate-homework-bindings92.mjs --quizzes-only --student-root=/caminho/para/student` com o checkout que contém os manifestos de homework 85/87. As duas verificações dirigidas passaram.

A auditoria geral dos materiais já para na página s15 da A1.01, que não pertence a esta alteração. A versão original da auditoria na base `056ef06f` apresenta o mesmo resultado. A execução histórica de todos os tipos de homework também encontra um formato de flashcard posterior à versão 92. O modo dirigido cobre os 31 quizzes.

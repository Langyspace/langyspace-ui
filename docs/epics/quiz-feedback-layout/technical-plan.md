# Fontes e solução

UI oficial origin/main f9d19da0; Student origin/staging f439d03a, confirmados em30/11. Worktrees próprios fix/quiz-feedback-layout-20261130 e fix/quiz-feedback-copy-20261130. Os checkouts canônicos e as outras frentes permanecem preservados.

QuizSession volta a renderizar todas as opções; removidas as regras que ocultavam PromptLine e, abaixo de22rem, Prompt/Options. A prévia conserva sua compactação inicial e permite rolagem vertical quando necessária. O componente normal do Student mantém o comportamento.

As186 mensagens autorais de curso foram condensadas (máximo96 caracteres), com70 refinamentos explícitos da regra; não há corte automático em runtime. O catálogo Student recebe somente esses feedbacks e seus hashes editoriais. A guarda de autoria exige título curto e mensagem de até120 caracteres. Os1172 vínculos de áudio são reaproveitados.

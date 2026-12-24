# Resultado dos testes locais

O projeto foi testado em Chromium, com o servidor Vite local.

| Verificação | Resultado |
| --- | --- |
| Requisição Axios para /data/filmes.json | HTTP 200 |
| Renderização dos seis filmes | Aprovada |
| Navegação nas seis páginas | Aprovada |
| Busca, filtro por gênero e ordenação | Aprovados |
| Estado de lista vazia | Aprovado |
| Inclusão, persistência e remoção de favoritos | Aprovadas |
| Filme inexistente e rota inválida | Tratados |
| Responsividade em 320, 390, 768 e 1440 px | Sem overflow horizontal nas seis rotas |
| Erro simulado ao carregar JSON e nova tentativa | Tratados |
| Erros JavaScript não capturados durante os testes | Nenhum |

Os filmes e os dados são fictícios. Execute novamente no seu computador e confira a aba Network antes da entrega.

A compilação para GitHub Pages também foi testada localmente em /cinex/: as seis rotas, recargas diretas, JSON e imagem HTTP 200, sem erros JavaScript.

Após simplificar o layout, foram repetidos os testes da compilação em /cinex/: seis rotas, recargas, busca, favoritos e ausência de overflow horizontal em quatro larguras.

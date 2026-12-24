# CineX

Projeto acadêmico de Construção de Sites II: catálogo de filmes desenvolvido com React, Vite, React Router e Axios.

## Como executar

1. Instale o Node.js (versão 20.19 ou superior recomendada).
2. Extraia o ZIP e abra a pasta do projeto no VS Code.
3. Execute os comandos no terminal:

```bash
npm install
npm run dev
```

Abra o endereço que aparece no terminal, normalmente http://localhost:5173/cinex/.

## Site publicado

Acesse: https://colombovictor.github.io/cinex/

A versão estática é hospedada pelo GitHub Pages a partir da branch gh-pages. O HashRouter permite abrir e recarregar as páginas diretamente, sem um servidor de rotas.

## Páginas

- `/`: início e lista de filmes cadastrados.
- `/filmes`: catálogo com pesquisa, gênero e ordenação.
- `/generos`: gêneros e acesso ao catálogo filtrado.
- `/filme/:id`: detalhes de um filme.
- `/favoritos`: lista salva no navegador.
- `/sobre`: explicação do projeto.

## Fonte de dados

Os dados são fictícios e estão em `public/data/filmes.json`. As imagens são ilustrativas, geradas com IA. O serviço `src/services/filmes.js` utiliza `axios.get(import.meta.env.BASE_URL + 'data/filmes.json')`. O componente App utiliza useEffect para carregar os dados e useState para controlar carregamento, erros e favoritos. Não é necessário banco de dados ou API externa.

## Estrutura

- `src/components/`: cabeçalho, rodapé, capa e cards reutilizáveis.
- `src/pages/`: páginas do site.
- `src/services/`: comunicação via Axios.
- `public/data/`: dados JSON simulados.
- `public/images/`: imagens locais.

## Como testar

1. Navegue pelas seis rotas.
2. Na página Filmes, busque um título e filtre por gênero.
3. Abra os detalhes de um filme, adicione aos favoritos e visite Favoritos.
4. Recarregue a página e confira se o filme continua salvo.
5. No DevTools do navegador (F12), abra Network, recarregue e confira o status 200 do arquivo filmes.json.
6. Teste a responsividade usando a visualização móvel do navegador.
7. Para simular falha no carregamento, bloqueie a requisição de filmes.json no DevTools e recarregue. Desbloqueie e clique em Tentar novamente.

## Criar a versão final

```bash
npm run build
npm run preview
```

O projeto foi elaborado com apoio de IA. Revise o código, compreenda os componentes e as requisições antes da entrega, conforme as orientações da disciplina.

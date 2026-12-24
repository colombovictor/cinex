# CineX

Projeto acadêmico de Construção de Sites II: catálogo de filmes desenvolvido com React, Vite, React Router e Axios.

## Como executar

1. Instale o Node.js (versão 20.19 ou superior recomendada).
2. Clone ou baixe o repositório e abra a pasta no VS Code.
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

## Pesquisa e estudos

Assuntos utilizados no projeto e materiais para consulta:

- [React — guia inicial](https://react.dev/learn): componentes, props e listas.
- [JSX](https://react.dev/learn/writing-markup-with-jsx): sintaxe parecida com HTML usada dentro do JavaScript. As chamadas "tags do React" são elementos JSX ou componentes.
- [useState](https://react.dev/reference/react/useState): guarda valores que podem mudar, como a busca e os favoritos.
- [useEffect](https://react.dev/reference/react/useEffect): carrega os filmes ao abrir o site e salva os favoritos quando a lista muda.
- [React Router](https://reactrouter.com/): Routes, Route, Link e useParams para navegar entre as páginas.
- [Axios](https://axios-http.com/docs/intro): requisição GET para ler os dados do arquivo JSON.
- [MDN — localStorage](https://developer.mozilla.org/pt-BR/docs/Web/API/Window/localStorage): armazenamento de favoritos no navegador.

## Uso do ChatGPT

O ChatGPT foi utilizado para criar as sinopses e os cartazes ilustrativos dos filmes fictícios, tirar dúvidas sobre JSX (elementos e componentes do React), Hooks e rotas, e auxiliar na implementação e simplificação do código. Os dados dos filmes são fictícios.

## Como explicar o código

1. `main.jsx`: inicia o React e o HashRouter.
2. `App.jsx`: guarda os filmes e favoritos com useState. O useEffect chama carregarFilmes ao abrir o site. A função carregarFilmes usa Axios e try/catch para tratar erros.
3. `FilmeGrid.jsx`: usa map para mostrar um FilmeCard para cada filme.
4. `Filmes.jsx`: usa filter para pesquisar e sort para ordenar os filmes.
5. `Detalhes.jsx`: usa useParams para pegar o ID da rota e find para localizar o filme.
6. `Favoritos.jsx`: usa filter para mostrar os filmes salvos. A função alternarFavorito, em App.jsx, inclui ou remove o ID; localStorage mantém a lista após recarregar a página.
7. `Poster.jsx`: exibe o cartaz usando a posição da imagem indicada no JSON.
8. `styles.css`: define cores, tamanhos, espaçamentos e a responsividade.

O arquivo JSON fornece os dados para demonstrar uma requisição HTTP, sem necessidade de um servidor de banco de dados. Revise cada arquivo e execute os testes antes da apresentação.

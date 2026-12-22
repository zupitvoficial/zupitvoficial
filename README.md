# ZUPI TV

Interface de catálogo de streaming em React + Vite, pronta para publicar no GitHub Pages, Vercel ou Netlify.

## Rodar localmente
1. Instale Node.js LTS.
2. Abra a pasta no terminal.
3. Execute `npm install`.
4. Execute `npm run dev`.
5. Abra o endereço mostrado pelo Vite.

## Catálogo com capas reais (TMDB)
A interface já vem com modo demonstração e capas ilustrativas. Para carregar títulos e pôsteres reais:
1. Crie uma conta em https://www.themoviedb.org/ e gere uma chave de API.
2. No arquivo `src/main.jsx`, procure `const TMDB_API_KEY = ""` e cole sua chave entre as aspas.
3. Reinicie o servidor.

A API do TMDB fornece metadados e imagens; consulte os termos e atribuição exigidos pelo TMDB. Este projeto não inclui filmes, episódios ou streams e não desbloqueia conteúdo de serviços pagos.

## Publicar no GitHub
Envie todos os arquivos desta pasta para um repositório. Para GitHub Pages, configure a publicação da pasta `dist` usando GitHub Actions ou use Vercel/Netlify para deploy automático.

## Observações
Netflix, Prime Video, HBO Max, Disney+ e demais nomes aparecem apenas como categorias editoriais de descoberta. ZUPI TV não é afiliado a essas marcas. A reprodução só deve ser conectada a fontes que você tenha autorização para distribuir.

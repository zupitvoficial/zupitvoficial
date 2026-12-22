# ZUPI TV

Catálogo estático de descoberta de filmes, séries e animações, com visual de streaming e pronto para GitHub Pages. A ZUPI TV não hospeda nem reproduz vídeos: o botão de cada título abre a página oficial `https://pluto.tv/br/`.

## Estrutura

- `index.html` — página principal.
- `styles.css` — identidade visual responsiva.
- `app.js` — pesquisa, rolagem, detalhes, favoritos e histórico local.
- `data/catalog.json` — catálogo editável.
- `assets/logo-zupi-tv.webp` — logo fornecida pelo proprietário do projeto.

## Publicar no GitHub Pages

1. Crie ou abra o repositório GitHub onde deseja publicar o site.
2. Envie todos os arquivos e pastas desta pasta, mantendo a estrutura.
3. No GitHub, abra **Settings → Pages**.
4. Em **Build and deployment**, escolha **Deploy from a branch**.
5. Selecione a branch `main` e a pasta `/ (root)` e salve.
6. Aguarde o GitHub gerar o endereço. Para repositório de projeto, o endereço normalmente será `https://SEU-USUARIO.github.io/NOME-DO-REPOSITORIO/`.

O projeto usa caminhos relativos (`./styles.css`, `./app.js`, `./data/catalog.json` e `./assets/...`) para funcionar também em repositórios de projeto.

## Atualizar o catálogo

Edite `data/catalog.json`. Cada item usa esta estrutura:

```json
{
  "id": "identificador-unico",
  "title": "Nome do título",
  "type": "Filme · Ação",
  "category": "movie",
  "groups": ["em-alta", "filmes"],
  "description": "Descrição curta e factual.",
  "poster": "https://endereco-publico-da-capa-verificada.jpg",
  "year": "2026",
  "url": "https://pluto.tv/br/"
}
```

Grupos suportados na interface: `em-alta`, `filmes`, `series`, `animacao` e `documentarios`. Use URLs HTTPS diretas de imagens que você tenha direito de utilizar. O site remove automaticamente cards cuja imagem não carrega, em vez de exibir uma capa quebrada.

## Limites e transparência

- Não há API pública oficial confirmada incluída neste projeto. A lista inicial é um conjunto editorial de demonstração, não um espelho completo ou sincronizado do catálogo da Pluto TV Brasil.
- O catálogo e a disponibilidade mudam. Confirme cada título no serviço oficial antes de anunciá-lo como disponível.
- No pedido da segunda parte, foi definido que todas as capas abrem a página inicial oficial. Por isso, os links individuais ainda não foram presumidos ou inventados.
- As imagens iniciais usam endereços externos do TMDB. A disponibilidade desses arquivos depende do serviço externo e da rede do visitante; imagens indisponíveis são ocultadas automaticamente. Substitua por imagens verificadas antes de publicar comercialmente.
- Favoritos e histórico ficam no armazenamento local do navegador/dispositivo e não sincronizam entre aparelhos.
- Google Fonts é opcional; se não carregar, o site usa fontes locais genéricas.

## Testes locais

Como é um site estático, pode ser aberto com um servidor local simples (por exemplo, a extensão Live Server do VS Code). Evite abrir diretamente por `file://`, pois navegadores podem bloquear o carregamento do JSON por `fetch`.

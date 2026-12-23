# ZUPI TV

Portal responsivo para descobrir e acessar serviços de streaming em plataformas oficiais. O ZUPI TV não hospeda nem retransmite conteúdo: os botões abrem os serviços de cada plataforma.

## Arquivos
- `index.html`: estrutura da página.
- `style.css`: identidade visual e layout responsivo.
- `app.js`: busca, categorias e lista de favoritos salva localmente no navegador.
- `manifest.json` e `service-worker.js`: suporte básico para instalação como PWA e cache dos arquivos principais.
- `assets/zupi-logo.webp`: logo enviada pelo proprietário.

## Publicar no GitHub Pages
1. Crie um repositório no GitHub.
2. Envie todos os arquivos e a pasta `assets` para a raiz do repositório.
3. Abra **Settings → Pages**.
4. Em **Build and deployment**, escolha **Deploy from a branch**.
5. Selecione a branch `main` e a pasta `/ (root)`, depois salve.
6. Aguarde a publicação e abra o endereço indicado pelo GitHub.

## Instalar como aplicativo
Depois de publicar em HTTPS, abra o endereço no navegador do celular. No Android, use o menu do navegador e escolha **Instalar app** ou **Adicionar à tela inicial**. No iPhone, use **Compartilhar → Adicionar à Tela de Início** no Safari.

## Personalizar
- Troque `assets/zupi-logo.webp` para substituir a logo, mantendo o mesmo nome.
- Edite os cartões e endereços de plataformas em `index.html` e a lista `services` em `app.js`.
- As capas de fundo das categorias e da ilustração usam imagens remotas do TMDB; é necessária internet para carregá-las. Elas são imagens ilustrativas e não garantem que cada título esteja disponível em uma plataforma específica. Os catálogos variam por região e mudam com o tempo.

## Observações importantes
- Pluto TV, Plex, Runtime e Samsung TV Plus são serviços de terceiros. Disponibilidade, compatibilidade e catálogo podem mudar.
- A Samsung TV Plus depende de dispositivo Samsung compatível.
- Favoritos ficam salvos localmente no navegador do usuário.
- O site pode ser usado sem build, servidor, banco de dados ou chave de API.


## Tela de acesso
Ao abrir o site, o visitante informa nome e e-mail para avançar. Os campos são validados somente no navegador: os valores não são enviados a servidores nem gravados em armazenamento local. A tela volta a aparecer quando a página é recarregada.

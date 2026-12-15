# raicksilva.com.br

Meu portfólio de desenvolvedor Full Stack: em poucos segundos, quem chega entende o que eu faço, vê projetos reais e encontra um jeito de falar comigo.

![Página inicial do portfólio, com o retrato em partículas](docs/readme/preview.jpg)

## Como rodar

```bash
cd public
python3 -m http.server 4321   # abre em http://localhost:4321
```

Não há etapa de build: o que está em `public/` é exatamente o que vai para o ar.

## Stack e decisões

| Escolha | Por que esta e não outra |
| --- | --- |
| **HTML, CSS e JS puros**, sem framework | Uma página de apresentação não precisa de roteamento, estado global nem SSR. Sem build, o deploy é publicar uma pasta, e não há dependência para atualizar. A primeira versão era em Next.js; esta a substituiu. |
| **Three.js** para o retrato em partículas e a galeria curva | O retrato é o primeiro contato visual com o site. Em WebGL, milhares de pontos se movem sem travar a rolagem, o que em DOM ou SVG não seria viável. |
| **GSAP ScrollTrigger + Lenis** para as animações de rolagem | Dão controle fino sobre a linha do tempo da rolagem. As bibliotecas ficam em `public/vendor/`, sem CDN externo, então o site não depende de terceiros para carregar. |
| **Cloudflare Pages + uma Pages Function** (`functions/api/geo.js`) | A função devolve só o país do visitante, lido do próprio Cloudflare, e o site sugere PT ou EN a partir disso. Não há serviço de geolocalização de terceiros nem coleta de IP. |
| **i18n em um arquivo** (`public/i18n.js`) | Duas línguas e uma página só: um dicionário simples resolve sem biblioteca. |

## O que eu faria diferente hoje

- **Deploy pelo Git, não pelo terminal.** Hoje a publicação é manual com `wrangler`. Ligar o projeto ao repositório faria cada push na `main` virar deploy, com prévia por branch.
- **Um teste de fumaça.** Um script de Playwright que abre a página e confere que não há erro de console nem rolagem lateral em 375 px já pegaria a maioria das regressões.
- **Bibliotecas em `vendor/` com versão anotada.** Os arquivos minificados estão lá sem registro de versão, o que dificulta saber quando atualizar.

<details>
<summary>Publicar</summary>

Da raiz do repositório, para incluir a pasta `functions/`:

```bash
npx wrangler pages deploy public --project-name raicksilva --branch main
```

</details>

# Site TVDesk

Site institucional da TVDesk (Aduela Contemporânea, Lda), em tvdesk.pt.

Duas páginas:

- `/` — página inicial: motoristas, frotas, planos, parceiros, formulário de parceria, FAQ e contactos
- `/legal` — informação legal, com os cinco documentos nas âncoras `#termos`,
  `#condicoes-pagamento`, `#condicoes-planos`, `#privacidade` e `#cookies`.
  A app TVDesk aponta para estas âncoras; **não as mude sem mudar também a app**.

## Ficheiros

| Ficheiro | O que é |
| --- | --- |
| `src/TVDeskSite.tsx` | A página inicial inteira: navegação, animação de abertura e todas as secções |
| `src/TVDeskLegal.tsx` | Os documentos legais. O texto está em blocos `md`, em markdown simples |
| `src/main.tsx` | Decide qual das duas páginas mostrar, pelo endereço |
| `index.html` | Título, descrição e ícone do separador |
| `public/` | Ícones e o ficheiro `_redirects` do Netlify |

## Mexer no site

Para trocar um texto ou um preço, abra `src/TVDeskSite.tsx` e procure a frase.
Quase todo o texto está dentro de `t("português", "english")` — o primeiro é o
português, o segundo o inglês. Mude os dois.

As ligações entre secções usam âncoras: `#produtos` (motoristas), `#contratos`,
`#servicos` (frotas), `#planos`, `#parceiros`, `#seja-parceiro`, `#noticias`,
`#faq`, `#contactos` e `#app`.

## Correr e publicar

```bash
npm install
npm run dev      # ver no computador, em http://localhost:5173
npm run build    # gerar a pasta dist/ para publicar
```

No Netlify, o `netlify.toml` já diz o que fazer: `npm run build` e publicar `dist`.
Cada alteração enviada para o GitHub é publicada sozinha.

## Formulário "Seja parceiro"

Envia um POST em JSON para o webhook n8n
`https://aduela.app.n8n.cloud/webhook/tvdesk-seja-parceiro`, com os campos
`empresa`, `nipc`, `area`, `zona`, `contacto`, `telefone`, `email`, `mensagem`,
`website` e `consent`. É o mesmo destino que o site anterior usava.

## Origem

O desenho veio do projeto Framer "TVDesk — Aduela" e foi passado para código
normal, sem dependências do Framer.

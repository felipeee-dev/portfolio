# Portfólio · Felipe Silva

Site pessoal de Felipe Silva, desenvolvedor Full Stack No-Code e Low-Code.

Feito com Next.js, TypeScript e Tailwind CSS, exportado como site estático
(pasta `out/`), então roda em qualquer hospedagem gratuita.

## Editar o conteúdo

Todo o texto (serviços, projetos, ferramentas, contatos) fica em
`src/content/site.ts`, nos quatro idiomas: português (`/`), inglês (`/en`),
espanhol (`/es`) e francês (`/fr`). Não é preciso mexer nos componentes.

**Foto:** coloque o arquivo em `public/` (por exemplo `public/felipe.jpg`) e,
em `src/content/site.ts`, troque `photo: null` por `photo: "/felipe.jpg"`.

## Rodar localmente

O projeto usa **pnpm** (versão fixada em `package.json`, campo `packageManager`).
Com o Node 22 instalado, ative o pnpm uma vez com `corepack enable`.

```bash
pnpm install
pnpm dev         # http://localhost:3000
pnpm build       # gera a pasta out/
```

## Publicar

Configuração igual nas três opções: comando de build `pnpm run build`,
pasta de saída `out`. A versão do Node (22) está em `.node-version`.

- **Cloudflare (Workers)**: gratuito, permite uso comercial. O arquivo
  `wrangler.jsonc` já publica a pasta `out/`. No painel, use build command
  `pnpm run build` e deploy command `npx wrangler deploy`. O `name` do
  `wrangler.jsonc` precisa ser igual ao nome do projeto na Cloudflare.
- **Netlify**: plano gratuito permite uso comercial.
- **Vercel**: o plano Hobby (gratuito) é só para uso pessoal e não comercial;
  para uso comercial é preciso o plano Pro.

## Formulário de contato

O formulário não salva nada: ao enviar, abre o WhatsApp (link `wa.me`) com
a mensagem já preenchida.

# Pisca — Estúdio Automotivo

Site em React com Vite e Tailwind CSS, baseado no protótipo aprovado.

## Executar

```sh
npm install
npm run dev
```

## Produção

```sh
npm run build
npm run preview
```

O build estático é gerado em `dist/`. Publique o conteúdo dessa pasta no serviço de hospedagem. O domínio original foi mantido em `public/CNAME`.

- `src/components/Sections.jsx`: seções e conteúdo do site.
- `src/components/BeforeAfter.jsx`: comparadores de imagens.
- `src/components/ContactForm.jsx`: formulário que prepara a mensagem para WhatsApp.
- `src/components/WhatsAppWidget.jsx`: botão flutuante e mensagem após 7 segundos.
- `src/styles.css`: tema e componentes Tailwind, estilos responsivos, Rubik e Arial. O botão azul do Instagram usa utilitários Tailwind no JSX.
- `public/images` e `public/icons`: imagens e logotipos originais.

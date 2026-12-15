# historia-com-ia
Projeto com frontend estático para GitHub Pages e API Node.js para Render.

## 1. Publicar o servidor no Render
1. Envie esta pasta para um repositório GitHub.
2. No Render, escolha **New > Web Service** e conecte esse repositório.
3. Configure:
   - Build Command: `npm install`
   - Start Command: `npm start`
4. Em **Environment**, adicione `OPENAI_API_KEY` com sua chave secreta da API OpenAI.
5. Opcional: `OPENAI_TEXT_MODEL` (padrão `gpt-6-luna`).
6. Publique e copie a URL HTTPS do serviço Render.

## 2. Configurar o site
1. Abra `public/index.html`.
2. Encontre `COLOQUE_A_URL_DO_SEU_RENDER_AQUI`.
3. Troque pelo endereço HTTPS do serviço Render, sem barra no final.
4. O arquivo `index.html` já está na raiz do projeto. No GitHub, abra Settings > Pages > Build and deployment > Deploy from a branch, escolha `main` e a pasta `/ (root)`, depois salve.

## Importante
- A chave da API fica somente no Render, nunca no HTML.
- O uso da API OpenAI é separado da assinatura do ChatGPT e pode gerar cobrança. Configure limites de uso e acompanhe o painel de faturamento.
- O plano gratuito do Render pode ficar inativo e demorar para acordar.
- A geração de imagem e áudio depende de acesso e saldo/créditos na API.
- Para restringir CORS, depois de publicar o site, defina `ALLOWED_ORIGIN` no Render com a URL exata do GitHub Pages.

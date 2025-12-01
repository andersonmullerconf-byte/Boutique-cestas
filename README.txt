VALE BOUTIQUE — SITE (Versão 2)
--------------------------------
Conteúdo do pacote:
- index.html (página principal)
- styles.css (estilos luxo preto e dourado)
- script.js (cart, UI, integração com /create_preference)
- public/ (contém imagens: cesta_*.jpg, logo.png)
- server.js (Node/Express backend para criar preferência Mercado Pago)
- package.json
- README (este arquivo)

PASSOS RÁPIDOS PARA RODAR LOCALMENTE:
1) Instale Node.js (v14+)
2) No terminal, rode:
   npm install
   export MP_ACCESS_TOKEN=APP_USR_YOUR_ACCESS_TOKEN  # Linux/Mac
   set MP_ACCESS_TOKEN=APP_USR_YOUR_ACCESS_TOKEN     # Windows Powershell
   export SUCCESS_URL=https://seu-site.com/success
   npm start
3) Abra http://localhost:3000 (o servidor serve a pasta 'public' para arquivos estáticos).
4) No index.html, substitua 'PUBLIC_KEY_HERE' por sua Public Key do Mercado Pago (APP_USR-...).
5) Configure suas URLs de retorno (SUCCESS_URL) como desejar no ambiente.

DESDOBRAMENTOS:
- Ao implantar no Vercel/Heroku, configure a variável de ambiente MP_ACCESS_TOKEN com seu Access Token do Mercado Pago.
- Substitua as URLs de back_urls no server.js conforme seu domínio em produção.
- As rotas /success, /failure e /pending podem apontar para páginas de confirmação que você criar (ex: public/success.html).

IMPORTANTE:
Sem as credenciais do Mercado Pago (PUBLIC KEY no front e ACCESS TOKEN no backend), o checkout não será gerado. Eu posso ajudar a inserir quando você tiver as chaves.

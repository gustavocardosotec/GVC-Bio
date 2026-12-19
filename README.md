<div align="center">

<img src="assets/logo-light.png" alt="Logo da GVC Bio" width="140">

# GVC Bio

Todos os seus links numa página só sua.
Páginas de links e bio, mobile first, publicadas no seu endereço ou no seu domínio.

**Links e Bio** · Versão v0.1.0

🌐 Site oficial: [gvc-bio.vercel.app](https://gvc-bio.vercel.app)

</div>

---

## 📄 Sobre o app

Aplicativo web para criar páginas de links sem mexer em código. Você monta a página pelo navegador, publica e compartilha. Tudo roda num motor único que lê os dados do banco e desenha a página, então não existe download de HTML, CSS ou JavaScript.

## ✨ O que tem

- Login com Google e com e-mail e senha, com vínculo dos dois na mesma conta.
- Painel com os sites da conta e criação bloqueada em 3 de 3.
- Editor da página com título, bio, avatar, tema e botão de publicar.
- Blocos de link ou botão, card de imagem, contato direto (WhatsApp ou e-mail), separador e texto curto.
- Ordem dos blocos ajustada com os botões ↑ e ↓.
- Três temas: Midnight, Paper e Sol.
- Domínio próprio opcional, com status pendente ou ativo.
- Painel do super admin com visão geral de contas e sites.
- Pronto para o Google: robots.txt, sitemap, metadata por página, OpenGraph e canonical.
- Instalável no celular, com manifest e ícones.

## 🔒 Segurança

Nenhuma chave secreta existe neste repositório nem no navegador. O app usa apenas a chave publicável do Supabase, e cada pessoa só enxerga e edita o que é dela por regras de segurança no banco (RLS). O limite de 3 sites, a marca d'água e o status do domínio são impostos no PostgreSQL, nunca só na tela. Cabeçalhos de segurança e política de conteúdo (CSP) estão em `vercel.json`.

Variáveis necessárias na Vercel (veja `.env.example`): `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY`, `NEXT_PUBLIC_APP_URL` e `NEXT_PUBLIC_APP_HOSTS`.

## 👤 Créditos

Criado por **Gustavo Vicente Cardoso (GVC Dev)**
Instagram: [@gvc.dev](https://www.instagram.com/gvc.dev/)

Sintaxe feita por: [**Claude**](https://www.anthropic.com/claude) (Anthropic).

## ⚖️ Direitos

Criação, conteúdo, logo e marca: Gustavo Vicente Cardoso.

© 2027 Gustavo Vicente Cardoso, GVC Bio · Todos os direitos reservados.

⚠️ Este repositório é público apenas para visualização. Não é permitido copiar, modificar, redistribuir ou usar o código, as imagens, a logo ou o nome da marca, no todo ou em parte, sem autorização por escrito do autor.

# Breed Planner – PokeMMO

**Planejador de Breed** · versão 5.9.1

Ferramenta de uma página só (HTML puro, sem instalação e sem servidor) para planejar árvores de breed de IVs no PokeMMO e em servidores com as mesmas regras.

🌐 Idiomas: Português · English · 中文 (seletor no topo da página)

## O que faz

- **Árvore de breed**: escolha a espécie, os IVs 31 que você quer e a natureza, e o planejador monta a árvore completa, de baixo para cima, com o item do Poder (ou a Pedra Eterna) que cada Pokémon segura.
- **Seus Pokémon e itens**: cadastre os Pokémon que você já tem e os itens da bolsa. A árvore encaixa os seus Pokémon e avisa quantos Pokémon e itens ainda faltam.
- **Sempre a mesma árvore**: gerar de novo com os mesmos dados dá a mesma árvore. Ela só muda quando você pede.
- **Procurar árvore melhor**: reorganiza a ordem dos IVs para gastar os itens que você tem, ou mostra quais Pokémon 2x31 prontos trocam pelos itens que faltam. Você vê cada opção antes de trocar.
- **Marcar o progresso**: marque os quadrados conforme consegue cada Pokémon. Os itens e Pokémon já feitos saem da conta.
- **Histórico de árvores**: cada mudança vira uma versão; dá para comparar e voltar a qualquer momento.
- **Perfis**: um perfil para cada Pokémon que você está breedando, cada um com alvo, Pokémon, itens e árvore próprios.
- **CSV do jogo**: importe o CSV exportado pelo jogo para trazer os seus Pokémon com os IVs reais, escolhendo de quais abas. Os Pokémon usados na árvore ganham números (001, 002…) e você baixa um CSV com esses apelidos para enviar no jogo.
- **Mini-árvore na sorte**: para tentar um 2x31 a 4x31 gastando menos itens, com a chance de cada cruzamento.
- **Backup**: exporta e restaura tudo (todos os perfis) em texto ou arquivo.
- **Feedback**: botão 💬 para o usuário mandar bug ou sugestão direto para um canal do Discord.

Tudo fica salvo só no seu navegador (localStorage). Nada é enviado para servidor nenhum.

## Regras de herança usadas

- Cada pai que segura um item do Poder passa aquele IV.
- Os outros IVs vêm de um dos pais, 50% cada.
- A Pedra Eterna passa a natureza.
- Os dois pais (e os itens) são consumidos no cruzamento.
- O filho é da espécie da mãe (com Ditto, da espécie do outro pai).

## Como usar

Abra o `index.html` no navegador, ou acesse a versão publicada.

## Publicar na Vercel

1. Em [vercel.com/new](https://vercel.com/new), importe este repositório.
2. Framework Preset: **Other**. Não precisa de comando de build nem de pasta de saída (deixe em branco).
3. Clique em **Deploy**. O site fica em `https://<nome-do-projeto>.vercel.app`.

A cada push no GitHub, a Vercel publica a versão nova sozinha.

### Ligar o feedback (Discord)

O botão 💬 Feedback manda as mensagens para um canal do seu Discord pela função `api/feedback.js`.

1. No Discord: configurações do canal → **Integrações** → **Webhooks** → **Novo webhook** → **Copiar URL do webhook**.
2. Na Vercel: o projeto → **Settings** → **Environment Variables** → nome `DISCORD_WEBHOOK_URL`, valor = a URL copiada → **Save**.
3. Em **Deployments**, clique em **Redeploy** no último deploy.

A URL do webhook fica só na Vercel, nunca no código. Sem ela (ou abrindo o `index.html` direto do computador), o botão oferece abrir o relato como issue no GitHub.

## Notas de versão

Veja o [CHANGELOG.md](CHANGELOG.md), ou o botão 📝 na barra de cima do planejador.

## Estrutura

```
index.html     o planejador inteiro (HTML, CSS e JavaScript)
api/feedback.js  recebe o feedback e manda para o Discord (função da Vercel)
vercel.json    configuração da Vercel (site estático)
CHANGELOG.md   notas de versão
README.md      este arquivo
```

---

## English

Single-page breed planner for PokeMMO IV breeding: builds the full breeding tree, fits in the Pokémon and items you already have, tracks progress, keeps a tree history, supports profiles, imports the game's CSV export and numbers the Pokémon used. No install, no server: open `index.html` or deploy it as a static site (Vercel preset: Other, no build command). Data stays in your browser.

## 中文

PokeMMO 个体值孵蛋规划器（单页网页）：自动搭建完整的孵蛋树，放入你已有的宝可梦和道具，记录进度，保存树的历史，支持多个档案，可导入游戏导出的 CSV 并为使用的宝可梦编号。无需安装、无需服务器：直接打开 `index.html`，或作为静态网站部署（Vercel 预设选 Other，不需要构建命令）。数据只保存在你的浏览器中。

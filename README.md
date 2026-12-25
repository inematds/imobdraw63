# ImobDraw63

![ImobDraw63](guia/assets/banner.jpg)

[Estúdio](https://inematds.github.io/imobdraw63/) · [Guia](https://inematds.github.io/imobdraw63/guia/) · [Construir do zero](PLAYBOOK.md) · [Português](README.md) · [English](README.en.md) · [Español](README.es.md)

## O que é

Transforme a ficha de um condomínio em um filme 3D vertical. No estúdio, edite os campos, escolha **Aplicar ficha** e clique em **Reproduzir**. Não exige cadastro. A prévia é silenciosa. Para gerar o MP4 com música, use o kit local.

🎬 Vídeo: [Demonstração de 40 s](https://inematds.github.io/imobdraw63/guia/assets/demo.mp4) · [Apresentação do motor de 29 s](https://inematds.github.io/imobdraw63/guia/assets/promo.mp4)

A Casa das Araucárias, o preço, o bairro e as plantas são fictícios. A arquitetura é um modelo editável. O mapa não usa geolocalização. A área é uma informação da ficha e não representa um desenho em escala. Os cômodos ilustram a diferença entre dois programas de uso. Para anúncios reais adapte o mapa, a arquitetura e os textos com dados verificados e imagens autorizadas. Mantenha a identificação de imagem ilustrativa.

## Quanto custa

O guia, o estúdio e o kit são gratuitos, e gerar o vídeo no seu computador não tem cobrança por uso. A IA é opcional: se quiser que ela instale e exporte por você, pode precisar de uma assinatura. Confira o preço no site oficial.

- **🧠 IA:** Opcional. Com o pedido pronto do guia, ela confere o que falta no computador, valida a ficha e ajuda a gerar o vídeo. Isso gasta o limite do seu plano.
- **⚙️ Programa, sem IA:** O estúdio mostra a prévia no navegador. No computador, o kit monta a maquete 3D, grava os quadros e junta a música, sem gastar IA.

## O que vem no kit

Este kit serve para transformar a ficha de um condomínio em um vídeo vertical animado em 3D, com fachada, plantas ilustrativas e sua chamada final. Para isso, você recebe:

**As peças principais**

- **[Estúdio no navegador](index.html)**: mostra a prévia do filme sem som, deixa editar os campos do imóvel e baixa a ficha pronta.
- **[Ficha do imóvel](ficha.json)**: guarda nome, bairro, andares, cor da madeira, duas unidades, preço, contato e foto opcional.
- **[Maquete 3D](modelo.js)**: monta o prédio de 2 a 6 andares e apartamentos mobiliados de 1 ou 2 quartos, sem escala real.
- **[Roteiro de câmera e cenas](estudio.js)**: leva a câmera do bairro ao apartamento, com mapa ilustrativo, anoitecer, andares separados e oferta.
- **[Gerador de vídeo](ferramentas/render.mjs)**: grava no computador o filme de 40 segundos do imóvel ou o de 29 que apresenta o kit, ambos com música.

**O que vem junto**

- **[Manual passo a passo](PLAYBOOK.md)**: explica como instalar, conferir as imagens, gerar os vídeos e adaptar a ficha, em três idiomas.
- **[Testes automáticos](testes.test.js)**: confere se a ficha de exemplo é aceita, se dados inválidos são recusados e se os andares são montados.
- **[Música, fonte e biblioteca 3D](vendor/)**: reúne a trilha do vídeo, a letra dos títulos e o código que desenha em 3D, já dentro da pasta.

## O processo, do início ao fim

1. 🧠 Baixe o projeto em um computador Linux com Git, Node 24 e FFmpeg com libx264. Abra o terminal e rode os comandos a seguir. O Playwright controla o navegador durante a gravação.

```bash
git clone https://github.com/inematds/imobdraw63.git
cd imobdraw63
npm install --no-save playwright@1.64.0
npx playwright install chromium
node --test
```

2. 🧠 Faça uma cópia de segurança com `cp ficha.json exemplo.json`. Substitua `ficha.json` pela ficha baixada no estúdio. Para reproduzir o exemplo basta manter a original. A opção foto aceita um nome simples como `fachada.jpg` na raiz, em orientação vertical. Deixe a opção vazia para manter a maquete. A foto entra por fusão e é recortada para preencher a tela.
3. ⚙️ Gere imagens de conferência e os dois vídeos. Os comandos sobrescrevem os resultados de mesmo nome em `saida/`.

```bash
node ferramentas/render.mjs demo 6 18 24 28 32 37
node ferramentas/render.mjs demo
node ferramentas/render.mjs promo
ffprobe -hide_banner saida/demo.mp4
ffprobe -hide_banner saida/promo.mp4
```

4. 🧠 Confira o nome do empreendimento, as duas plantas, a oferta e o som. Os arquivos locais são independentes dos exemplos publicados. A distribuição é manual.

## Roadmap

- Disponível nesta versão — ficha editável, edifício de 2 a 6 andares, escolha de 1 ou 2 quartos por unidade, mapa ilustrativo, iluminação, pisos separados, entrada pela janela, foto opcional e dois filmes em português.
- Próxima etapa proposta — importar modelos arquitetônicos e trajetos verificados, permitir desativar cenas e trocar a identidade visual.
- Depois — integração com catálogo imobiliário, disponibilidade e variantes por corretor. Ainda sem ligação a CRM ou publicação automática.

## Créditos

Código sob licença MIT, com servidor local adaptado do projeto como-funciona-3d. [Three.js](vendor/three/LICENSE) e [Sora](vendor/OFL.txt) mantêm as licenças próprias. Música [Tropicorp Advertisement, code_box](https://freesound.org/s/561190/) sob CC0, com ajuste de andamento e volume. Artes do guia produzidas com Codex. Os quadros e filmes mostram a saída do motor.

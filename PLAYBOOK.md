# Monte o ImobDraw63 no seu computador

Você vai reproduzir dois filmes no Linux e adaptar uma ficha sem alterar o modelo de origem.

```text
ficha.json → validação → edifício e apartamentos → câmera → quadros → MP4 com música
```

## Antes de começar

Teste de dezembro de 2026 em Linux ARM64, Node 24, Playwright 1.64 e Chromium, FFmpeg 6 com libx264, Git e npm. O navegador precisa de gráficos WebGL 2. Reserve espaço para o navegador e os arquivos de saída. O kit é gratuito e a produção local dispensa serviços pagos. Internet na instalação. Opcionais como assistentes de programação podem ter custo próprio.

## 1. 🧠 Prepare uma pasta de trabalho

Em um diretório vazio, confirme que as ferramentas aparecem e baixe o código.

```bash
git --version
node -v
ffmpeg -version
git clone https://github.com/linnoff88-dev/arckhe-imobdraw63.git
cd imobdraw63
npm install --no-save playwright@1.64.0
npx playwright install chromium
node --test
```

Confira as versões e os cinco testes aprovados. Se o Linux informar bibliotecas de sistema ausentes, peça ao administrador para instalar as dependências do Chromium.

## 2. 🧠 Conheça os arquivos

- `index.html` abre o estúdio. `estudio.js` controla os textos e a câmera em cada instante.
- `modelo.js` valida a ficha e cria as peças 3D. A função predio monta cada pavimento em um grupo para poder separá-lo dos demais.
- `ficha.json` contém nome, local, andares, madeira, duas unidades, preço, contato e foto.
- `ferramentas/nav.mjs` abre um servidor temporário somente no computador. `ferramentas/render.mjs` captura cada quadro e monta o som com FFmpeg.
- `vendor/` guarda a biblioteca Three.js, fonte, licenças e trilha. `guia/` contém o material publicado.
- `package.json` configura o Node. `testes.test.js` verifica dados e peças. `saida/` aparece ao gerar os filmes.

```bash
cat ficha.json
cp ficha.json exemplo.json
cmp exemplo.json ficha.json
```

Confira que a comparação termina sem diferenças. Para um teste personalizado, altere andares de 4 para 3 na ficha ou use a opção Baixar ficha no estúdio. Use só nomes simples sem pastas para a foto local. Os textos principais têm até 28 caracteres e os nomes das unidades até 16.

## 3. ⚙️ Confira antes de gravar

```bash
node ferramentas/render.mjs demo 6 18 24 28 32 37
ls saida/*.jpg
```

Confira seis imagens. A primeira mostra o edifício, a segunda separa os pisos, a terceira e a quarta comparam os espaços, a quinta volta à fachada e a última mostra a oferta. Para testar outra cor com um assistente, use este pedido.

> Faça uma cópia da ficha. Troque apenas a cor da madeira para #884020 e gere os quadros de 6 e 18 segundos. Mostre as duas imagens e espere antes de gravar o vídeo.

## 4. ⚙️ Exporte e confira

```bash
node ferramentas/render.mjs demo
node ferramentas/render.mjs promo
for filme in saida/demo.mp4 saida/promo.mp4; do
  ffprobe -v error -show_entries stream=codec_name,width,height,duration,nb_frames -of csv "$filme"
done
```

Espere vídeo H.264 vertical 1080 × 1920, áudio AAC, 1.200 quadros no primeiro e 870 no segundo. Abra os dois e confira a transição pela janela. O segundo anuncia o próprio motor. Não use a maquete como planta técnica.

## Operação e falhas

Não há agendamento. O terminal exibe o progresso a cada cinco segundos de filme. Para interromper, pressione Ctrl+C e gere novamente o arquivo interrompido. Se o navegador falhar na inicialização gráfica, repita o comando com `SEM_GPU=1` antes de `node` para usar gráficos por software. Se a ficha for recusada, compare com a cópia inicial. Ao alterar a câmera, confira os quadros de retorno após a planta e o avanço da linha no mapa, conforme [falhas observadas](FALHAS.md).

## Próxima adaptação

Para criar outra fachada, altere os grupos de peças em modelo.js. Para outro movimento, altere a trajetória em estudio.js. Repita os testes e confira a prévia em um celular antes de distribuir.

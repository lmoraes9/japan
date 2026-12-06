# Editor de vídeo da viagem

Transforma as fotos e vídeos dos celulares em Reels, Stories e um resumo do dia para a
família. O Claude roda no PC de casa (Windows) durante a viagem: lê os metadados, descobre o
lugar pelo roteiro do app (`../src/data`), olha os quadros dos vídeos, escolhe os cortes,
escreve o plano de edição e renderiza com Remotion. Ninguém posta nada sozinho: tudo sai
como rascunho para o Leonardo e a Priscila aprovarem.

Pacote separado do app: tem o próprio `package.json` e está fora do `tsconfig` e do build
do Next.

**Antes de começar, leia `PROXIMOS.md`**: o que foi decidido até aqui e os próximos
passos pedidos.

## Fluxo

```
entrada/<aparelho>/   ← fotos e vídeos chegam aqui (leo-android, pri-iphone)
npm run importar      → trabalho/catalogo.json + trabalho/quadros/<arquivo>.jpg
npm run rascunho      → trabalho/plano-rascunho.json   (--dia 2026-11-23 para um dia só)
  (Claude revisa e salva trabalho/plano-<algo>.json)
npm run render -- trabalho/plano-x.json --previa   → saida/<titulo>-previa.jpg
npm run render -- trabalho/plano-x.json            → saida/<titulo>.mp4
```

`npm run roteiro` exporta `trabalho/lugares.json`: as paradas com data, horário,
coordenadas e o texto de história. É de lá que saem as notas.

### 1. Importar

O importador lê GPS e data de cada arquivo (exiftool), converte para o fuso do lugar e casa
com o roteiro: distância até a parada, pesada pelo horário marcado naquele dia. Arquivo sem
GPS cai na parada do mesmo dia com horário mais próximo (`metodo: 'roteiro'`).

**O palpite precisa ser confirmado.** Cada mídia traz `candidatos` (os 3 melhores). Abra a
folha de contato e confira: o Kaminarimon fica a 100 m de um café do roteiro e a 400 m do
ponto do Sensō-ji, e só a imagem resolve.

**Fora do roteiro** (o teste em casa, um lugar que surgiu na viagem): o que foi feito a
menos de 300 m vira um lugar só, `lugar.fora: true`, com o nome da cidade pelo GPS
(GeoNames offline, pacote `all-the-cities`; perto do roteiro a cidade fica com o nome do
app). O nome é provisório: olhe a imagem e troque no plano pelo que ela mostra ("Parque
Ibirapuera", não "São Paulo"). Sem GPS, a mídia pega o lugar da vizinha no tempo
(`metodo: 'vizinha'`, mesmo dia, até 2 h).

**Fuso**: quando o arquivo não traz fuso (foto sem GPS, vídeo do Android sem GPS, que só
tem UTC), vale o da mídia vizinha no tempo; sem vizinha, hora do Japão nos dias do roteiro
e a do PC fora deles. `fusoDeduzido` diz de onde veio.

**HEIC** (iPhone em "Alta Eficiência", alguns Android): o Chrome do render não abre, então o
importador converte para `trabalho/jpg/<aparelho>/` com ffmpeg e copia os metadados com o
exiftool; `arquivo` aponta para o JPG e `original` para o HEIC. O `.MOV` de Live Photo (mesmo
nome da foto) fica de fora, e também os arquivos que começam com `.` ou `~` (lixeira do
Android, temporários do Syncthing).

### 2. Olhar os vídeos

Abra cada `trabalho/quadros/*.jpg` (Read na imagem). Os quadros vão da esquerda para a
direita, de cima para baixo, a cada `quadros.passo` segundos, com o tempo no canto.
Descarte:
- câmera procurando enquadramento, apontada para o chão, tremida ou desfocada;
- alguém passando na frente da lente, dedo, tela preta;
- trechos repetidos (fica o melhor).

Procure o momento que conta a história: o portão aparecendo, o cervo entrando no quadro.

### 3. Escrever o plano

Tipos em `src/plano.ts`. Regras da casa:

- **Reel**: 30–60 s. Clipe de vídeo de 2 a 6 s; foto 2–3 s.
- **Mapa a cada mudança de lugar** (o rascunho já insere):
  - `globo` para voos, com as fotos dos aeroportos como `foto` (viram polaroid);
  - `regiao` para trem bala e mudança de cidade, com as próximas cidades em `contexto`;
  - `local` para o que se faz no mesmo dia; as paradas do roteiro no caminho entram como
    `passagem: true`.
  - Legenda com o transporte e o tempo, tirados do roteiro (`legs.ts`), nunca chutados.
- **Nota de história** só em lugar com relevância histórica (não em todo clipe):
  1 ou 2 frases, até ~110 caracteres, escritas a partir do texto de `historia` do lugar em
  `lugares.json`. Nada de fato que não esteja no roteiro. O clipe com nota precisa de pelo
  menos 5 s para dar tempo de ler.
- `lugar.nome` é o nome que as pessoas reconhecem ("Itsukushima", não "Santuário
  Itsukushima"); `jp` em japonês; `linha` = "bairro ou cidade · dia mês, hh:mm".
- Sem música no Reel: o áudio do Instagram entra pelo app. Sugira o clima da música na
  legenda do post.

### Estilos

O mesmo plano sai em visuais diferentes: `"estilo"` no plano ou `--estilo` no render.
Cada um é um arquivo em `src/estilos/`, registrado em `src/estilos/index.ts`. O motor
dos mapas (tempo da rota, câmera) é comum, em `src/rota.ts` e `src/Mapa.tsx`; o estilo
só define a aparência (`VisualMapa`) e os componentes de clipe, título e fecho.

| estilo    | ideia |
|-----------|-------|
| `noite`   | o primeiro: azul-marinho, rota vermelha brilhante, sem serifa (padrão) |
| `outono`  | mapa antigo em papel creme, mincho, folhas de bordo caindo, rajada de folhas nas trocas |
| `caderno` | página quadriculada, mapa à caneta, fotos com fita washi, carimbo de estação por lugar, página virando |
| `ukiyoe`  | gravura de Hiroshige: mar seigaiha, céu em degradê, cartucho vermelho, selo, rolo desenrolando |
| `linha`   | a viagem como linha de trem: painel 次は da porta, placa de estação, painel de partidas, portas fechando |
| `aovivo`  | tela dividida: vídeo em cima, um mapa contínuo embaixo com o pontinho azul e os km rodados |
| `globinho`| foto/vídeo em tela cheia o tempo todo, globo 3D sem fundo no canto de baixo à direita; tempero de outono |
| `globinho-viagem` | o globinho, mas a cada mudança de lugar o globo vem para o meio, maior, mergulha nas ruas da saída, abre para o caminho, mergulha nas ruas da chegada e volta para o canto |

O `globinho` aceita `plano.tema` (`src/estilos/globinhoTemas.tsx`) para combinar com a música:
`outono` (padrão, folhas de bordo), `citypop` (pôr do sol rosa), `neon` (noite, magenta e
ciano), `jazz` (cartaz preto e mostarda, caixa alta), `sereno` (céu azul, pontinhos de luz),
`sumi` (nanquim, brasas) e `ouro` (preto e dourado, faíscas). Com `trilha`, `trilhaDe` diz de
que segundo da música o vídeo começa.

O canto do globo depende de `plano.formato` (`CANTOS` em `globinho.tsx`): no Reels fica acima
da legenda, nos Stories mais embaixo, na versão da família quase no canto da tela.

O `aovivo` e o `globinho` usam `lugar.lat`/`lugar.lng` dos clipes (o rascunho já
preenche) para saber onde vocês estavam em cada vídeo.

O `globinho` remonta a linha do tempo (`src/estilos/globinhoTempo.ts`): mapas com fotos
viram essas fotos no fundo enquanto o avião anda no globo; mapas sem fotos saem da tela
e o trajeto acontece no globo durante o começo do vídeo seguinte. Por isso o vídeo fica
mais curto que nos outros estilos (≈ 38 s contra 55 s no plano de exemplo). Duração e
quadros de prévia por estilo ficam em `src/estilos/tempos.ts`.

### Ilha de Edição (eles montam pelo celular)

Painel no claude.ai (`painel/ilha.html`, artefato privado
https://claude.ai/artifact/LTGmEH6XDhDamBUQfitfK4) onde eles escolhem, para cada edit, a
música, o tema, o estilo e as fotos e vídeos na ordem (e de que segundo cada vídeo começa,
tocando na folha de contato). Abre de qualquer lugar, então funciona do Japão com o PC em casa.
O banco do artefato tem três coleções: `midias` e `musicas` (o Claude grava) e `edits`
(eles gravam; `estado` vai de `rascunho` → `pedido`, e o Claude passa para `renderizando` →
`pronto`, com um recado em `resposta`).

- **Fotos novas**: `npm run painel` gera em `trabalho/painel/` miniaturas de 360 px e as
  folhas de contato reduzidas (só elas sobem; o original fica no PC). Suba os jpg novos como
  assets do artefato e grave as linhas em `midias` com a url de cada um (`mini`, `folha`);
  `trabalho/painel/assets.txt` guarda o id do asset de cada miniatura já enviada.
- **Música nova**: ponha o mp3 em `entrada/extras/musicas/` e rode `python scripts/musica.py`
  (andamento e trecho mais forte, em `trabalho/musicas.json`; confira o bpm de ouvido). Grave
  a linha em `musicas` com `nome`, `tema` sugerido, `bpm`, `unidade` e `dur`.
- **Edit pedido**: leia `edits` (ArtifactData), salve o edit em `trabalho/edits/<id>.json`,
  rode `npm run edit -- trabalho/edits/<id>.json` (monta com o mesmo `montar` do rascunho e
  corta na batida: abertura e vídeo 8 unidades, foto 4, fecho 16), revise o plano como
  sempre (notas, nomes, o `recado` deles), prévia, render, e mande o vídeo. Marque o estado
  no banco a cada passo.
- **Amostras de estilo e tema**: a ficha mostra um vídeo curto (o mesmo trecho em cada
  visual: `trabalho/edits/amostra.json`) do estilo e tema escolhidos. Se um estilo ou tema
  novo entrar ou mudar, refaça a amostra dele: `npm run edit` desse json com o estilo/tema,
  `npm run render -- <plano> --escala 0.4`, reduza a 360 px sem som, suba como asset e troque
  a url em `AMOSTRAS` no `ilha.html`. As `-limpo` são as mesmas com `"semParticulas": true`
  (sem folhas nem brilhos), só para os visuais que têm alguma coisa caindo.

### 4. Conferir e renderizar

Sempre rode `--previa` antes do render longo e olhe a imagem: texto cortado, rótulo
sobreposto, polaroid cobrindo a rota. Para olhar uma animação de perto:
`--quadros 30,60,90` (quadros absolutos). O render completo leva ~4 min por minuto de vídeo.
Renderize um de cada vez: dois em paralelo estouram a memória (o render limita o cache de
quadros de vídeo a 512 MB, mas cada um ainda abre um Chrome e um decodificador).

## Edits avulsos (fora da viagem)

`src/natal/Natal.tsx` (composição `Natal`) é um visual próprio, sem nada da viagem, copiado de um
Reel de "receber em casa" que a Pri gosta: cortes secos em cenas reais (sem timelapse, sem zoom de
impacto), ~2 batidas por cena, muito close de mão trabalhando, empurrão lento de câmera, cor dourada e
quente. Texto só na abertura (Bodoni Moda em caixa alta, em escada, e uma linha cursiva em Sacramento
que "se escreve") e no fim (cursiva). Perto do fim, tela dividida (`abaixo`: duas cenas empilhadas).
Versões rejeitadas, não volte a elas: cartão vermelho/moldura/neve ("cafona") e a "moderna" com punch
de zoom, timelapses e legenda com horário ("cortes grosseiros").
`npm run natal -- trabalho/natal.json [--previa]` → `saida/natal.mp4`. O plano lista `itens`
({arquivo, de?, q (quadros), abaixo?: {arquivo, de?}}), `titulo` (linhas com 
), `subtitulo`, `fim`,
`trilha`/`trilhaDe`. Material: `entrada/natal` (24/12) e `entrada/natal18` (lembrancinhas de 18/12).

`src/gacha/Gacha.tsx` (composição `Gacha`): ranking dos gachapons da viagem, do mais normal ao mais
esquisito. Foto da máquina em tela cheia, cápsula com a posição, legenda (nome + nota) e o
"esquisitômetro" no topo. Renderiza com o mesmo script (`"composicao": "Gacha"` no plano):
`npm run natal -- trabalho/gacha.json` → `saida/gacha.mp4`. As fotos vieram do Google Fotos (Shift+D ou
menu Download no Chrome; é preciso liberar "downloads automáticos" do site) para `entrada/gacha`, e
viram JPG 1920 em `trabalho/gacha/jpg` (HEIC pelo `pillow-heif`).
Perto do fim vira o meme do Sr. Incrível: cada item tem `e` (0 a 1) e a cena fica preto e branco,
escura, granulada, tremendo e deformada (a legenda só treme, para continuar legível). A trilha que
estraga junto sai de `python scripts/gacha-trilha.py trabalho/gacha.json <musica.mp3> <inicio>`
(mais grave, abafada, eco, bits, tremido; o último trecho desacelera) e o plano passa a usar o wav.
Versão atual: Il Vento d'Oro, sem os 4 primeiros (normais demais) e sem o Toyota. O efeito só começa
no #7 (`e = (8 - pos) / 7`) e é suave: a Pri pediu que desse para entender o item até o #1.

Fotos antigas do iCloud da Pri: a pasta tem ~95 mil arquivos, quase todos só na nuvem. A data de
criação do arquivo é a da foto (não precisa baixar para filtrar por dia); nunca rode exiftool na
pasta inteira, cada leitura vira download e a Apple passa a limitar (HTTP 429/503 no log em
`%LOCALAPPDATA%\Packages\AppleInc.iCloud_*\LocalCache\Local\Logs`). Para baixar, fixe com
`attrib +P -U` e espere o atributo O sumir; depois de copiar, `attrib -P +U` devolve à nuvem.
Se o log repete "deferred or failed" para os mesmos arquivos, desafixe esses: eles ocupam as quatro
vagas de download e travam a fila.

## Instalação no PC (Windows)

1. Node 22 LTS.
2. `cd editor && npm install`. O exiftool vem junto (exiftool-vendored), e o ffmpeg e o
   Chrome headless vêm com o Remotion. Para as folhas de contato com o tempo escrito,
   instale o ffmpeg completo: `winget install Gyan.FFmpeg` (sem ele elas saem sem o tempo).
3. `npm run importar` com algum vídeo em `entrada/teste/` para conferir.

`REMOTION_BROWSER` aponta para um Chrome já instalado, se o download automático falhar.

## Fotos chegando sozinhas no PC

- **Android do Leonardo → `entrada/leo-android`**: Syncthing no PC (abre com o Windows, atalho
  na pasta Inicializar; painel em http://127.0.0.1:8384) e Syncthing-Fork no celular. A pasta
  da câmera é "só enviar" no celular e "só receber" no PC, com `ignoreDelete` (apagar no
  celular não apaga no PC), só no Wi-Fi. O `.stignore` da pasta deixa passar só arquivos com
  data a partir de 30/10/2026 no nome, para não baixar a câmera inteira. Mude os padrões
  pela API (`POST /rest/db/ignores?folder=et1ic-68qr8`) ou pelo painel, e sem acento: um
  `.stignore` gravado pelo PowerShell 5.1 com acento sai com a codificação errada e o
  filtro para de valer (quase baixou 493 fotos antigas). O celular é um Galaxy S22 Ultra
  e fotografa em **HEIC** (`20261030_143005.heic`): a conversão do importador já foi
  conferida com uma foto de verdade (em pé, com data, fuso e GPS).
- **iPhone da Priscila (15 Pro Max) → `entrada/pri-iphone`**: iCloud Fotos + iCloud para
  Windows (Store, entrou com o Apple ID dela em 08/11/2026, só "Sync Photos"). A pasta é uma
  junção (`mklink /J`) para `C:\Users\Leonardo\Pictures\iCloud Photos\Photos`. Lá os arquivos
  ficam "na nuvem" e baixam quando alguém os lê; o `stat` não baixa. A data do arquivo é a da
  sincronização (muitos com o mesmo horário), nunca antes da foto: o importador descarta pela
  data do arquivo antes de ler (`DESDE`) e depois pela data do EXIF (foto antiga editada).
  Chegam `.JPEG` e `.MOV` com data, fuso e GPS (conferido); `.PNG` são capturas de tela e
  ficam de fora; os `<uuid>.jpg` sem EXIF são imagens recebidas e ficam sem data (fora da Ilha).
  Vídeo grande na nuvem estoura o limite de 60 s do Windows na primeira leitura (exiftool dá
  "Invalid argument"), mas o download segue por trás: `lerTags` tenta de novo a cada 15 s.
  Na Ilha cada mídia leva o selo **Leo** (azul) ou **Pri** (rosa), pelo campo `aparelho` do
  banco, e o acervo filtra "Dos dois / Só do Leo / Só da Pri"; a fita mistura à vontade.
- **Nunca pelo WhatsApp**: ele apaga o GPS e a data. Sem sincronização, é por cabo.

## Testar sem mídia de verdade

`npm run demo:midia` gera em `entrada/` fotos e vídeos falsos, desenhados em SVG
(`demo/cenas.tsx`), com os metadados que um iPhone e um Android gravariam. Cada vídeo tem um
trecho ruim de propósito. Depois é o fluxo normal: importar, rascunho, plano, render.

`demo/plano-demo.json` é o plano que o Claude escreveu revisando essa mídia falsa (o
"Reel da primeira semana"); serve de exemplo de plano acabado:
`npm run render -- demo/plano-demo.json --estilo ukiyoe`.

## Dados

- `dados/japao.geo.json`: províncias do Japão, de [dataofjapan/land](https://github.com/dataofjapan/land)
  (Kokudo Sūchi Jōhō, MLIT), com a precisão reduzida para 4 casas.
- Mundo: `world-atlas` (Natural Earth, domínio público).
- `dados/extras.json`: aeroportos das conexões, com o fuso de novembro.
- Ruas do bairro no globinho: o render baixa do OpenStreetMap (Overpass) as ruas e trilhos num raio
  de 2,2 km de cada parada dos trajetos e guarda em `trabalho/ruas/` (uma vez por lugar; sem
  internet o vídeo sai sem ruas). O crédito "© OpenStreetMap" aparece embaixo do globo.
- `dados/sp-municipios.geo.json`: municípios do estado de São Paulo (IBGE, malha intermediária), para o globo não ficar vazio nos testes em casa.

`entrada/`, `trabalho/` e `saida/` ficam fora do git: são mídia pessoal e coisas geradas.

import type { ChecklistItem } from './types';

export const CHECKLIST: ChecklistItem[] = [
  // ── Kōyasan: 800 m de altitude em fim de novembro ──
  {
    id: 'koyasan-casaco',
    group: 'mala',
    title: 'Casaco pesado + luvas + gorro',
    subtitle: 'Kōyasan (dia 26) vai a **0 °C à noite** · o resto da viagem é 10–17 °C, então isto é item extra, não o casaco de Tóquio',
  },
  {
    id: 'koyasan-meia',
    group: 'mala',
    title: 'Meia grossa para o templo',
    subtitle: 'Quarto e corredores de tatame, sem sapato · o chão do shukubō é gelado de manhã',
  },
  {
    id: 'koyasan-dinheiro',
    group: 'mala',
    title: 'Dinheiro vivo para Kōyasan',
    subtitle: 'A montanha quase não tem caixa eletrônico — o dos Correios fecha cedo · levar o de dois dias já separado',
  },

  // ── Compras dos primeiros dias ──
  {
    id: 'tenis',
    group: 'compras',
    title: 'Tênis',
    subtitle: 'Ameyoko (London Sports, Mita Sneakers) ou ABC-Mart · tamanho em cm',
  },
  {
    id: 'oculos',
    group: 'compras',
    title: 'Óculos de grau',
    subtitle: 'JINS / Zoff / OWNDAYS · exame grátis na loja, pronto em ~30–60 min, desde ~¥5.900',
  },
  {
    id: 'dock',
    group: 'compras',
    title: 'Dock station Dell (usada)',
    subtitle: 'Janpara Akihabara (2ª loja, periféricos) · dia 2/12 · conferir modelo e fonte',
  },
  {
    id: 'pikachu',
    group: 'compras',
    title: 'Pikachu momiji manjū (exclusivo de Hiroshima)',
    subtitle: 'Pokémon Center no ekie, 2º andar da estação · dia 23, na chegada · ~¥1.650',
  },
  {
    id: 'miso',
    group: 'compras',
    title: 'Missô artesanal (p/ Priscila)',
    subtitle: '**Sano Miso** (Kameido, dia 3 de manhã, ~70 tipos) · **Maboroshi no Miso** do Yamauchi Honten no Ginza Kumamotokan (dia 2, ligar antes: 03-3572-1147) · em Kyoto: Kuradai Miso (Rokkaku, 15 min do hotel, fecha qui) e o branco (Saikyō) do Honda Miso, no depachika do Takashimaya de Shijō-Kawaramachi, a 10 min do hotel · **lacrado e com rótulo**, por causa da alfândega',
  },
  {
    id: 'nori',
    group: 'compras',
    title: 'Nori para levar',
    subtitle: 'Qualquer supermercado (seção de secos: 乾物) ou Don Quijote · procurem **焼のり 全形** (yaki-nori, folha inteira tostada), pacote de 10 folhas ~¥300–700 · **訳あり (wake-ari)** = folhas com defeito de corte, mais baratas e iguais no sabor · 味付けのり é o temperado, de lanche · é leve e vem lacrado: passa fácil na alfândega',
  },
  {
    id: 'cha',
    group: 'compras',
    title: 'Chá (matcha, sencha, hōjicha)',
    subtitle: '**Ippodo** em Kyoto (Teramachi-Nijō, 15 min do hotel) ou em Tóquio (Marunouchi, dia 2/12 às 18:15) · plano B: **Jugetsudo**, Kabuki-za Tower 5F · latas e pacotes **lacrados**',
  },
  {
    id: 'royce',
    group: 'compras',
    title: "Royce' Nama Chocolate (duty free da volta)",
    subtitle: 'Haneda T3, depois da imigração · dia 3/12 · pedir o saco térmico e levar na bagagem de mão',
  },
  // ── Compras (keys originais do roteiro) ──
  {
    id: 'tshirt',
    group: 'compras',
    title: 'Camisetas de algodão — Muji e Uniqlo',
    subtitle: 'Muji Ginza 2º andar · Uniqlo Ginza · linhas Supima e Uniqlo U',
  },
  {
    id: 'iphone',
    group: 'compras',
    title: 'iPhone',
    subtitle: 'Só o 18 Pro/Pro Max existe em novembro · som do obturador travado',
  },
  {
    id: 'redmagic',
    group: 'compras',
    title: 'RedMagic (celular gamer)',
    subtitle: 'Dia 1º/12, junto com o iPhone · Bic Camera Yūrakuchō ou Yodobashi · **12 Pro se já tiver saído no Japão, senão 11S Pro** (¥149.800) · pode usar, mas guardem caixa e recibo e levem na mala de mão',
  },
  {
    id: 'robo',
    group: 'compras',
    title: 'Robô aspirador',
    subtitle: 'Exigir fonte 100–240V · Bic Camera/Yodobashi, não Amazon',
  },
  {
    id: 'cama',
    group: 'compras',
    title: 'Roupa de cama de algodão orgânico',
    subtitle: 'Muji Ginza 4º andar · medir a cama antes de sair do Brasil',
  },
  {
    id: 'faca',
    group: 'compras',
    title: 'Facas',
    subtitle: 'Kappabashi (Tóquio) ou Aritsugu (Nishiki, Kyoto)',
  },
  {
    id: 'colher',
    group: 'compras',
    title: 'Colher de madeira',
    subtitle: 'Kappabashi, dia 20 · as lojas de utensílio (Kama-Asa, Niimi) têm de todo tamanho e madeira',
  },
  {
    id: 'oura-kit',
    group: 'compras',
    title: 'Kit de tamanho do Oura Ring',
    subtitle: 'Bic Camera Yūrakuchō, dia 21 (~¥1.500, volta em pontos) · sem o número certo não dá para comprar o anel',
  },
  {
    id: 'oura',
    group: 'compras',
    title: 'Oura Ring',
    subtitle: 'Bic Camera Yūrakuchō, dia 2 · Ring 4 ¥52.800–59.800, Ring 5 ¥65.800+ · assinatura não cobre o Brasil oficialmente',
  },
  {
    id: 'nambu-tekki',
    group: 'compras',
    title: 'Chaleira de ferro nambu tekki',
    subtitle: 'Iwate Ginga Plaza (Higashi-Ginza), dia 2 · 1,4–2 kg, vai na mala despachada, seca e bem embalada',
  },
  {
    id: 'black-thunder',
    group: 'compras',
    title: 'Black Thunder',
    subtitle: 'O comum em qualquer konbini (¥44) · a edição Kyoto de matcha nas lojas de omiyage da Estação de Kyoto, dia 1',
  },
  {
    id: 'tax',
    group: 'compras',
    title: 'Registro no J-TaxRefund feito',
    subtitle: 'Na primeira compra da viagem · guardar todos os recibos juntos',
  },
  // ── Antes de embarcar ──
  {
    id: 'suica',
    dueAt: '2026-11-10T23:59:00-03:00',
    group: 'pretrip',
    title: 'Suica no Apple Wallet',
    subtitle:
      'Adicionar antes de viajar e recarregar com cartão. Funciona em metrô, ônibus, conveniência e táxi no país inteiro.',
  },
  {
    id: 'esim',
    dueAt: '2026-11-10T23:59:00-03:00',
    group: 'pretrip',
    title: 'eSIM contratado',
    subtitle: 'Ubigi, Airalo ou Sakura Mobile · 20 GB por ¥2.000–4.000 · ativar no avião',
  },
  {
    id: 'dinheiro',
    dueAt: '2026-11-14T23:59:00-03:00',
    group: 'pretrip',
    title: 'Levar ¥30–50.000 em espécie',
    subtitle: 'ATMs da 7-Eleven e Correios aceitam cartão internacional; espécie para templos, mercados e izakaya',
  },
  {
    id: 'reserva-ekoin',
    group: 'pretrip',
    title: 'Tour noturno do Okunoin — FEITO (Awesome Tours)',
    subtitle: 'Voucher RZ260913CQ7084-1, 2 adultos, 26/11 · retirar o passe na recepção Taira até 19:00 · lanterna proibida',
  },
  {
    id: 'reserva-torisei',
    dueAt: '2026-11-13T23:59:00-03:00',
    group: 'pretrip',
    title: 'Reservar o Torisei em Fushimi',
    subtitle: 'Sexta 27/11, ~18:30, 2 pessoas · por telefone (075-622-5533), peça ajuda ao hotel · sem reserva é fila de 1–2 h',
  },
  {
    id: 'reserva-rikugien',
    group: 'pretrip',
    title: 'Ingresso do Rikugien iluminado',
    subtitle: 'Comprado em 5/11 pela Asoview (MGSCRPR3CGT1): 1/12, entrada entre 18:00 e 19:30, 2 adultos · sem QR, abre na página da Asoview no dia',
  },
  {
    id: 'reserva-kitagawa',
    group: 'pretrip',
    title: 'Reservar o chá no Gion Kitagawa Hanbee',
    subtitle: 'Reservado em 1/11 pelo TableCheck (UFR7CG): sábado 28/11 às 18:00, 2 pessoas',
  },
  {
    id: 'reserva-shinkansen',
    dueAt: '2026-11-15T23:59:00-03:00',
    group: 'pretrip',
    title: 'Reservar só o Shinkansen de 23/11 (Tóquio → Hiroshima)',
    subtitle: 'Feriado de três dias, os Nozomi só têm assento reservado · Smart EX troca de horário de graça · os outros trens (25/11, 1/12) compre na hora, sem reservar',
  },
  {
    id: 'reserva-museu-paz',
    group: 'pretrip',
    title: 'Ingresso do Museu Memorial da Paz',
    subtitle: 'Comprado em 1/11: Hiroshima, 23/11, entrada entre 13:00 e 13:30 · voucher N9QNMRY2OBE8, em Reservas',
  },
  {
    id: 'reserva-omakase',
    group: 'pretrip',
    title: 'Reservar sushi omakase de balcão',
    subtitle: 'Reservado em 8/11 pelo TableCheck (9D6VHU): Mantensushi Hibiya, quarta 2/12 às 20:30, 2 pessoas · cancelamento grátis até 24 h antes',
  },
  {
    id: 'adaptador',
    dueAt: '2026-11-14T23:59:00-03:00',
    group: 'pretrip',
    title: 'Adaptador de tomada',
    subtitle: 'Japão é tipo A, 100V · levar adaptador também para usar os aparelhos novos na volta',
  },
  {
    id: 'medidas-cama',
    dueAt: '2026-11-13T23:59:00-03:00',
    group: 'pretrip',
    title: 'Anotar as medidas do colchão em cm',
    subtitle: 'Antes de sair do Brasil — as medidas japonesas não batem com as brasileiras',
  },
  {
    id: 'visit-japan-web',
    dueAt: '2026-11-15T23:59:00-03:00',
    group: 'pretrip',
    title: 'Visit Japan Web preenchido — os dois',
    subtitle:
      'Imigração e alfândega num QR só, em services.digital.go.jp · nome idêntico ao passaporte, senão o código falha · salvar print do QR: o guichê é antes de haver wi-fi',
  },
  {
    id: 'visto-eua',
    dueAt: '2026-11-05T23:59:00-03:00',
    group: 'pretrip',
    title: 'Conferir visto B1/B2 válido',
    subtitle: 'A conexão em JFK e DFW exige entrada nos EUA mesmo só em trânsito',
  },
  // ── Caça ao tesouro de konbini ──
  {
    id: 'konbini-onigiri',
    group: 'konbini',
    title: 'Onigiri',
    subtitle: 'Atum com maionese é o clássico · abrir pelos números 1-2-3 da embalagem',
  },
  {
    id: 'konbini-tamago-sando',
    group: 'konbini',
    title: 'Sanduíche de ovo',
    subtitle: 'Shokupan sem casca + maionese Kewpie · o do Bourdain',
  },
  {
    id: 'konbini-pudding',
    group: 'konbini',
    title: 'Pudding',
    subtitle: 'Geladeira de sobremesas · 7 Premium nameraka purin',
  },
  {
    id: 'konbini-seven-cafe',
    group: 'konbini',
    title: 'Café — comprar o copo e fazer na máquina',
    subtitle: 'Copo no caixa (gelado vem lacrado com gelo) · botões R e L',
  },
  {
    id: 'konbini-ichigo-sando',
    group: 'konbini',
    title: 'Sanduíche de morango com creme',
    subtitle: 'Estação do morango começa em novembro — vocês pegam o auge',
  },
  {
    id: 'konbini-melon-pan',
    group: 'konbini',
    title: 'Melon bread',
    subtitle: 'Prateleira de pães · versão definitiva na Kagetsudō, Asakusa (dia 20)',
  },
  {
    id: 'konbini-mochi-ice',
    group: 'konbini',
    title: 'Sorvete de mochi',
    subtitle: 'Yukimi Daifuku, no freezer · foi criado como sorvete de inverno',
  },
  {
    id: 'konbini-smoothie',
    group: 'konbini',
    title: 'Smoothie de fruta congelada',
    subtitle: 'Copo no freezer + máquina ao lado do caixa · nem toda loja tem',
  },
  // ── Mala ──
  {
    id: 'mala-passaporte',
    group: 'mala',
    title: 'Passaporte (validade > 6 meses) + cópia no celular',
    subtitle: 'Foto das páginas em Mais → Emergência',
  },
  {
    id: 'mala-visto-eua',
    group: 'mala',
    title: 'Visto/ESTA dos EUA e cartão de crédito internacional',
    subtitle: 'As duas conexões (JFK e DFW) exigem entrar nos EUA',
  },
  {
    id: 'mala-seguro',
    group: 'mala',
    title: 'Seguro-viagem: apólice e telefone anotados',
    subtitle: 'Campo em Mais → Emergência',
  },
  {
    id: 'mala-cartoes',
    group: 'mala',
    title: '2 cartões de bandeiras diferentes + Wise/Nomad',
    subtitle: 'Japão aceita cartão bem, mas templos e barracas são em dinheiro',
  },
  {
    id: 'mala-dinheiro',
    group: 'mala',
    title: '¥30.000–50.000 em espécie para os primeiros dias',
    subtitle: 'Depois: caixa eletrônico do 7-Eleven aceita cartão brasileiro',
  },
  {
    id: 'mala-esim',
    group: 'mala',
    title: 'eSIM ativado ou chip pronto para ligar no pouso',
    subtitle: 'Ubigi, Airalo ou Mobal; testar antes de sair',
  },
  {
    id: 'mala-adaptador',
    group: 'mala',
    title: 'Adaptador tipo A (2 pinos chatos) + carregador USB-C forte',
    subtitle: '100V: o carregador do celular funciona; secador brasileiro, não',
  },
  {
    id: 'mala-powerbank',
    group: 'mala',
    title: 'Power bank (até 100 Wh, na bagagem de mão)',
    subtitle: 'Dia inteiro de mapa e foto acaba qualquer bateria',
  },
  {
    id: 'mala-casaco',
    group: 'mala',
    title: 'Casaco quente de verdade + camada leve por baixo',
    subtitle: 'Manhãs de 5–8 °C em Kyoto; tarde de 15 °C em Tóquio',
  },
  {
    id: 'mala-tenis',
    group: 'mala',
    title: 'Tênis já amaciado (vai comprar outro lá, mas chega calçado)',
    subtitle: 'Fushimi, Miyajima e Nara são 15–20 km de caminhada por dia',
  },
  {
    id: 'mala-meias',
    group: 'mala',
    title: 'Meias grossas e sem furo',
    subtitle: 'Templos são de meia: tira o sapato em todo lugar',
  },
  {
    id: 'mala-cachecol',
    group: 'mala',
    title: 'Cachecol, gorro e luvas finas',
    subtitle: 'Miyajima no teleférico e o anoitecer em Fushimi gelam',
  },
  {
    id: 'mala-guarda-chuva',
    group: 'mala',
    title: 'Guarda-chuva compacto',
    subtitle: 'Novembro é seco, mas um dia de chuva é provável',
  },
  {
    id: 'mala-roupa-min',
    group: 'mala',
    title: 'Roupa para 4–5 dias, não para 16',
    subtitle: 'Lavanderia no hotel + UNIQLO/GU no dia 20; a mala tem que voltar vazia',
  },
  {
    id: 'mala-remedios',
    group: 'mala',
    title: 'Farmacinha: analgésico, antialérgico, estômago, band-aid',
    subtitle: 'Remédio controlado precisa da receita traduzida',
  },
  {
    id: 'mala-oculos',
    group: 'mala',
    title: 'Óculos atual (para calibrar o novo na JINS) e lente de reserva',
    subtitle: 'Dia 20 em Akihabara',
  },
  {
    id: 'mala-medidas',
    group: 'mala',
    title: 'Medidas do colchão e do edredom, em cm, anotadas',
    subtitle: 'Para a roupa de cama da MUJI',
  },
  {
    id: 'mala-mala-vazia',
    group: 'mala',
    title: 'Uma mala grande vazia dentro da outra (ou comprar lá)',
    subtitle: 'Robô, roupa de cama, eletrônicos e presentes não cabem na de ida',
  },
  {
    id: 'mala-sacola',
    group: 'mala',
    title: 'Sacola dobrável de compras',
    subtitle: 'Sacolinha é paga nas lojas; os depachika enchem a mão',
  },
  {
    id: 'mala-lenco',
    group: 'mala',
    title: 'Lencinho umedecido e toalhinha de mão',
    subtitle: 'Banheiros públicos não têm papel para secar a mão',
  },
  {
    id: 'mala-caneta',
    group: 'mala',
    title: 'Caneta para os formulários de imigração',
    subtitle: 'Ainda pedem em papel em alguns voos',
  },
  {
    id: 'mala-fotos-docs',
    group: 'mala',
    title: 'Fotos dos documentos e da reserva dos hotéis no celular',
    subtitle: 'Offline, em Mais → Reservas',
  },
];

export const COMPRAS_ITEMS = CHECKLIST.filter((c) => c.group === 'compras');
export const KONBINI_CHECKLIST = CHECKLIST.filter((c) => c.group === 'konbini');
export const MALA_ITEMS = CHECKLIST.filter((c) => c.group === 'mala');
export const PRETRIP_ITEMS = CHECKLIST.filter((c) => c.group === 'pretrip');

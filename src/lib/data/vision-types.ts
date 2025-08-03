
import type { VisionTypeData } from '@/lib/types/vision-types';

const defaultSimulationImage = "https://images.unsplash.com/photo-1464820453369-31d2c0b651af?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHwxfHxjb2xvcmZ1bHxlbnwwfHx8fDE3NTQyMjY1ODd8MA&ixlib=rb-4.1.0&q=80&w=1080";
const defaultDataAiHint = "colorful landscape";

export const visionTypesData: VisionTypeData[] = [
  {
    id: 'normal',
    name: 'Visão Tricromata',
    summary: 'A visão de cores considerada normal, utilizando três tipos de cones (vermelho, verde, azul) para perceber um amplo espectro de cores.',
    image: 'https://i.ibb.co/6yV5W8B/golden-retriever.jpg',
    dataAiHint: 'golden retriever',
    details: {
      title: 'Visão Tricromata (Visão Normal)',
      whatIs: `A visão tricromata representa o padrão ouro da percepção de cores humana. Imagine que seus olhos são como uma tela de TV de alta definição, e os cones são os pixels de cor. Você tem três tipos:

- **Cones L (Longo):** Sintonizados para a luz vermelha.
- **Cones M (Médio):** Sintonizados para a luz verde.
- **Cones S (Curto):** Sintonizados para a luz azul.

Quando a luz atinge sua retina, cada tipo de cone responde com uma intensidade diferente. Seu cérebro age como um artista, misturando esses três sinais primários (vermelho, verde e azul) em tempo real para criar cada cor que você vê. É essa combinação sofisticada que permite a um tricromata distinguir milhões de matizes, desde o rosa mais sutil de uma flor até o azul profundo do oceano.`,
      inPractice: [
        'Apreciar todas as nuances de uma pintura, um filme ou um pôr do sol.',
        'Escolher roupas e ter certeza de que as cores combinam como esperado.',
        'Identificar facilmente se uma carne está crua ou bem passada pela cor.',
        'Trabalhar em campos que exigem precisão de cores, como design gráfico, sem a necessidade de ferramentas assistivas.',
        'Ver um arco-íris e conseguir distinguir claramente todas as suas sete cores.',
      ],
      simulation: {
        image: defaultSimulationImage,
        dataAiHint: defaultDataAiHint,
        caption: 'Uma paisagem vista por um tricromata, com todas as cores vibrantes e distintas.',
        alt: 'Simulação de visão tricromata',
      },
      curiosities: [
        'A condição oposta ao daltonismo é a tetracromacia. Algumas mulheres possuem um quarto tipo de cone, que as permite ver até 100 milhões de cores — 100 vezes mais que um tricromata!',
        'Muitos animais, incluindo a maioria dos primatas do "Novo Mundo", são dicromatas, como os cães.',
        'Pássaros, abelhas e alguns peixes são tetracromatas e podem ver luz ultravioleta, um espectro de cores que para nós é completamente invisível.',
      ],
    },
  },
  {
    id: 'protanopia',
    name: 'Protanopia',
    summary: 'Um tipo de daltonismo onde os cones do tipo L (vermelho) são ausentes, dificultando a distinção entre vermelho e verde.',
    image: 'https://i.ibb.co/kMVx6h9/Morangos-verdes-e-vermelhos-em-uma-cesta.png',
    dataAiHint: 'red green strawberries',
    details: {
      title: 'Protanopia (Ausência do Vermelho)',
      whatIs: `A protanopia ocorre quando os cones L, responsáveis por captar a luz vermelha, não existem na retina. Sem eles, o cérebro perde um dos seus três "pixels" de cor primária. O resultado é que o espectro vermelho-verde entra em colapso.

Uma característica fundamental da protanopia é que os comprimentos de onda vermelhos não apenas se confundem com o verde, mas também são percebidos como muito mais escuros. Isso significa que uma rosa vermelha vibrante pode parecer marrom-escura ou até preta. A visão de mundo se resume a uma paleta de amarelos, azuis e tons de cinza.`,
      inPractice: [
        'Uma luz de freio vermelha de um carro pode parecer apagada e demorar mais para ser notada.',
        'Confundir um indicador de bateria vermelho (vazia) com um verde (cheia).',
        'Dificuldade em seguir mapas de metrô que usam linhas vermelhas e verdes.',
        'Escolher um tomate verde achando que está maduro.',
        'Ver tons de roxo (vermelho + azul) como sendo simplesmente azul.',
      ],
      simulation: {
        image: defaultSimulationImage,
        dataAiHint: defaultDataAiHint,
        caption: 'Simulação para um protanope. Vermelhos e verdes perdem sua distinção e os tons vermelhos escurecem.',
        alt: 'Simulação de visão com protanopia',
      },
      curiosities: [
        'É uma condição genética recessiva ligada ao cromossomo X, afetando cerca de 1% da população masculina.',
        'A forma mais branda, Protanomalia, ocorre quando os cones L existem, mas são defeituosos. A pessoa vê o vermelho, mas de forma mais "fraca" e dessaturada.',
        'Historicamente, caçadores com essa condição poderiam ter uma vantagem, já que a falta de "distração" das cores poderia facilitar a detecção de movimento e camuflagem na vegetação.',
      ],
    },
  },
  {
    id: 'deuteranopia',
    name: 'Deuteranopia',
    summary: 'Daltonismo causado pela ausência de cones do tipo M (verde). Assim como a protanopia, causa confusão entre vermelho e verde.',
    image: 'https://i.ibb.co/b6PjHZH/Papagaios-verdes-e-vermelhos.png',
    dataAiHint: 'red green parrots',
    details: {
      title: 'Deuteranopia (Ausência do Verde)',
      whatIs: `Sendo o tipo mais comum de daltonismo, a deuteranopia é a ausência dos cones M, responsáveis por captar a luz verde. Como as faixas de sensibilidade dos cones vermelhos e verdes se sobrepõem significativamente na visão normal, a falta do verde também leva a uma grande confusão entre os dois.

A principal diferença para a protanopia é que, na deuteranopia, os tons de vermelho não perdem seu brilho. O mundo é percebido em tons muito semelhantes aos de um protanope — dominado por azuis, amarelos e cinzas — mas com uma luminosidade diferente para os objetos vermelhos.`,
      inPractice: [
        'Dificuldade em distinguir a cor de um gramado (verde) de um campo de terra batida (marrom).',
        'Ver o logotipo do Google com cores muito diferentes do original, com o verde e o vermelho parecendo tons de marrom/amarelo.',
        'Problemas para diferenciar tons de verde, amarelo e laranja, especialmente em roupas ou gráficos.',
        'Um semáforo pode parecer uma série de luzes brancas ou amareladas, sendo a posição a única pista confiável.',
      ],
      simulation: {
        image: defaultSimulationImage,
        dataAiHint: defaultDataAiHint,
        caption: 'Simulação para um deuteranope. A percepção de verdes é fraca, levando a tons amarelados e acastanhados.',
        alt: 'Simulação de visão com deuteranopia',
      },
      curiosities: [
        'A forma mais comum de daltonismo no geral é a Deuteranomalia (cones M defeituosos, mas presentes), afetando até 6% dos homens. A condição é geralmente mais branda.',
        'Mark Zuckerberg, fundador do Facebook, tem deuteranopia. Ele escolheu o azul como cor dominante da plataforma porque é a cor que ele consegue ver com mais clareza.',
        'Durante a Segunda Guerra Mundial, daltônicos foram usados para identificar alvos camuflados, pois sua percepção de cor diferente os ajudava a notar padrões que passariam despercebidos por tricromatas.',
      ],
    },
  },
  {
    id: 'tritanopia',
    name: 'Tritanopia',
    summary: 'Um tipo raro de daltonismo onde os cones do tipo S (azul) são ausentes, resultando em confusão entre azul e verde, e amarelo e violeta.',
    image: 'https://i.ibb.co/z5pB4L8/Ceu-amarelo-e-campo-de-lavanda.png',
    dataAiHint: 'yellow sky lavender',
    details: {
      title: 'Tritanopia (Ausência do Azul)',
      whatIs: `A tritanopia é uma forma muito rara de daltonismo onde os cones S, responsáveis pela percepção da luz azul, não funcionam. Sem este terceiro "pixel" de cor, a capacidade de distinguir entre azul e verde é perdida.

Além disso, o amarelo é frequentemente confundido com tons de rosa pálido ou violeta. O mundo de um tritanope é uma paleta composta principalmente por tons de vermelho, ciano (verde-azulado) e cinza.`,
      inPractice: [
        'Ver o céu azul como um tom de verde-água ou cinza.',
        'Olhar para o logotipo do IKEA (azul e amarelo) e ver verde e rosa.',
        'Dificuldade em distinguir um limão amarelo de uma lima verde.',
        'Confundir a cor de uma calça jeans azul com uma calça verde-escura.',
      ],
      simulation: {
        image: defaultSimulationImage,
        dataAiHint: defaultDataAiHint,
        caption: 'Simulação para um tritanope. Azuis e amarelos são difíceis de distinguir, criando uma paleta em tons de rosa e verde-azulado.',
        alt: 'Simulação de visão com tritanopia',
      },
      curiosities: [
        'Diferente dos daltonismos vermelho-verde, a tritanopia não está ligada ao sexo e afeta homens e mulheres na mesma proporção (cerca de 1 em 10.000 pessoas).',
        'É causada por uma mutação genética no cromossomo 7.',
        'A tritanopia pode ser adquirida ao longo da vida devido a glaucoma, envelhecimento da lente do olho (catarata), ou até mesmo após uma forte pancada na cabeça. Nestes casos, ela pode piorar com o tempo.',
      ],
    },
  },
];

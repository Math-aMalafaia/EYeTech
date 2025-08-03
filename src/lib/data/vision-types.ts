
import type { VisionTypeData } from '@/lib/types/vision-types';

const defaultSimulationImage = "https://images.unsplash.com/photo-1464820453369-31d2c0b651af?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHwxfHxjb2xvcmZ1bHxlbnwwfHx8fDE3NTQyMjY1ODd8MA&ixlib=rb-4.1.0&q=80&w=1080";
const defaultDataAiHint = "colorful landscape";

export const visionTypesData: VisionTypeData[] = [
  {
    id: 'normal',
    name: 'Visão Tricromata',
    summary: 'A visão de cores considerada normal, utilizando três tipos de cones (vermelho, verde, azul) para perceber um amplo espectro de cores.',
    image: 'https://placehold.co/500x300/6d28d9/ffffff?text=Visão+Normal',
    dataAiHint: 'golden retriever',
    details: {
      title: 'Visão Tricromata (Normal)',
      whatIs: `A visão tricromata é o padrão para a percepção de cores humana, baseada na capacidade de processar três canais de cor. Nossas retinas contêm três tipos de células fotorreceptoras, chamadas cones, cada uma sintonizada para um pico de sensibilidade em diferentes comprimentos de onda de luz:

- **Cones L (Longo):** Respondem mais à luz na faixa do vermelho.
- **Cones M (Médio):** Respondem mais à luz na faixa do verde.
- **Cones S (Curto):** Respondem mais à luz na faixa do azul.

O cérebro funciona como um processador sofisticado, comparando e combinando os sinais de intensidade de cada tipo de cone. É essa combinação que nos permite distinguir milhões de matizes, criando a rica tapeçaria de cores que a maioria de nós percebe no mundo.`,
      inPractice: [
        'Distinguir facilmente as luzes vermelha, amarela e verde de um semáforo.',
        'Apreciar as sutis variações de tons em um pôr do sol ou em uma obra de arte.',
        'Identificar se uma fruta, como uma banana ou um morango, está madura ou verde pela sua cor.',
        'Navegar por gráficos e mapas codificados por cores sem dificuldade.',
      ],
      simulation: {
        image: defaultSimulationImage,
        dataAiHint: defaultDataAiHint,
        caption: 'Uma paisagem vista por um tricromata, com todas as cores vibrantes.',
        alt: 'Simulação de visão tricromata',
      },
      curiosities: [
        'Algumas mulheres possuem uma mutação que lhes dá um quarto tipo de cone, uma condição chamada tetracromacia, permitindo-lhes ver até 100 milhões de cores, 100 vezes mais que um tricromata.',
        'A maioria dos outros mamíferos, incluindo cães, são dicromatas. Eles veem o mundo em tons de azul e amarelo.',
        'Pássaros e répteis são tetracromatas e podem ver luz ultravioleta, um espectro de cores totalmente invisível para nós.',
      ],
    },
  },
  {
    id: 'protanopia',
    name: 'Protanopia',
    summary: 'Um tipo de daltonismo onde os cones do tipo L (vermelho) são ausentes, dificultando a distinção entre vermelho e verde.',
    image: 'https://placehold.co/500x300/b91c1c/ffffff?text=Protanopia',
    dataAiHint: 'red green strawberries',
    details: {
      title: 'Protanopia (Dicromacia Vermelho-Verde)',
      whatIs: `A protanopia é um tipo de daltonismo dicromático em que os fotorreceptores da retina para o vermelho (cones L) são completamente ausentes. Sem os cones L para detectar a luz de ondas longas, o cérebro não consegue distinguir entre vermelho e verde.

Uma característica chave da protanopia é que os comprimentos de onda vermelhos não são apenas indistinguíveis do verde, mas também parecem muito mais escuros. Isso significa que objetos vermelhos brilhantes podem parecer pretos ou cinza-escuros, afetando a percepção geral de brilho. O mundo é visto em tons de azul, amarelo e cinza.`,
      inPractice: [
        'A luz vermelha de um semáforo pode parecer escura ou âmbar, sendo mais fácil distingui-la pela posição do que pela cor.',
        'Confundir ketchup com chocolate em um prato, devido à aparência escura de ambos.',
        'Dificuldade em saber se a carne está crua ou bem passada pela cor.',
        'Certas tonalidades de roxo (vermelho + azul) podem parecer idênticas ao azul puro.',
      ],
      simulation: {
        image: defaultSimulationImage,
        dataAiHint: defaultDataAiHint,
        caption: 'Simulação de paisagem para um protanope. Vermelhos e verdes perdem sua distinção.',
        alt: 'Simulação de visão com protanopia',
      },
      curiosities: [
        'É uma condição genética recessiva ligada ao cromossomo X, afetando cerca de 1% dos homens e apenas 0.02% das mulheres.',
        'A forma mais branda, onde os cones L existem mas são defeituosos, é a Protanomalia.',
        'Alguns cientistas especulam que, em ambientes de caça antigos, a incapacidade de ser "distraído" por cores como o vermelho poderia tornar mais fácil detectar movimento e camuflagem.',
      ],
    },
  },
  {
    id: 'deuteranopia',
    name: 'Deuteranopia',
    summary: 'Daltonismo causado pela ausência de cones do tipo M (verde). Assim como a protanopia, causa confusão entre vermelho e verde.',
    image: 'https://placehold.co/500x300/166534/ffffff?text=Deuteranopia',
    dataAiHint: 'red green parrots',
    details: {
      title: 'Deuteranopia (Dicromacia Vermelho-Verde)',
      whatIs: `A deuteranopia é o tipo mais comum de daltonismo. Nela, os fotorreceptores para o verde (cones M) estão ausentes. Os cones M são mais sensíveis a comprimentos de onda médios.

Como as curvas de sensibilidade dos cones vermelho e verde normais se sobrepõem bastante, a ausência dos cones verdes também causa uma grande confusão entre vermelho e verde. No entanto, ao contrário da protanopia, a deuteranopia não causa o escurecimento dos tons de vermelho. O mundo também é visto principalmente em tons de azul e amarelo.`,
      inPractice: [
        'Dificuldade em distinguir tons de verde, amarelo, laranja e marrom.',
        'Ver um gramado verde e um campo de terra seca com cores muito semelhantes.',
        'Pode ser difícil saber quando uma banana está verde ou amarela.',
        'Logotipos que dependem do contraste vermelho-verde, como o da bandeira da Itália, podem ser difíceis de interpretar.',
      ],
      simulation: {
        image: defaultSimulationImage,
        dataAiHint: defaultDataAiHint,
        caption: 'Simulação para um deuteranope. A percepção de verdes é fraca, levando a tons amarelados/acastanhados.',
        alt: 'Simulação de visão com deuteranopia',
      },
      curiosities: [
        'Assim como a protanopia, é uma condição genética ligada ao cromossomo X. Cerca de 1% dos homens têm deuteranopia.',
        'A forma mais comum de daltonismo geral é a Deuteranomalia (cones M defeituosos), que afeta até 6% dos homens e é geralmente mais branda.',
        'Mark Zuckerberg, o fundador do Facebook, é daltônico vermelho-verde. O azul é a cor que ele vê melhor, e essa é a razão pela qual o Facebook é predominantemente azul.',
      ],
    },
  },
  {
    id: 'tritanopia',
    name: 'Tritanopia',
    summary: 'Um tipo raro de daltonismo onde os cones do tipo S (azul) são ausentes, resultando em confusão entre azul e verde, e amarelo e violeta.',
    image: 'https://placehold.co/500x300/0284c7/ffffff?text=Tritanopia',
    dataAiHint: 'yellow sky lavender',
    details: {
      title: 'Tritanopia (Dicromacia Azul-Amarelo)',
      whatIs: `A tritanopia é uma forma muito rara de daltonismo onde os cones S (sensíveis à luz azul) são completamente ausentes. Sem a capacidade de perceber os comprimentos de onda curtos, a pessoa não consegue distinguir entre azul e verde.

Adicionalmente, amarelos são confundidos com tons de rosa ou violeta claro. A percepção do mundo é dominada por tons de vermelho e ciano (um tipo de verde-azulado).`,
      inPractice: [
        'Ver o céu azul como um tom de verde claro ou cinza.',
        'Confundir um limão amarelo com uma lima verde, pois ambos podem parecer ter uma cor semelhante.',
        'Ver a cor de jeans azul como sendo verde escuro.',
        'Dificuldade em distinguir o amarelo do rosa pálido.',
      ],
      simulation: {
        image: defaultSimulationImage,
        dataAiHint: defaultDataAiHint,
        caption: 'Simulação para um tritanope. Azuis e amarelos são difíceis de distinguir, criando uma paleta rosa e verde-azulado.',
        alt: 'Simulação de visão com tritanopia',
      },
      curiosities: [
        'Ao contrário dos daltonismos vermelho-verde, a tritanopia não está ligada ao sexo e afeta homens e mulheres com a mesma frequência (cerca de 1 em 10.000 pessoas).',
        'É causada por uma mutação em um gene no cromossomo 7.',
        'A tritanopia também pode ser adquirida ao longo da vida devido a certas doenças, como glaucoma, ou exposição a alguns produtos químicos, e tende a piorar com a idade em alguns casos.',
      ],
    },
  },
];

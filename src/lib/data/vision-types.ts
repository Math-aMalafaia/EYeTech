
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
      whatIs: `A visão tricromata é a referência para a percepção de cores humana. Pense na sua retina como uma orquestra sinfônica, onde três "instrumentistas" principais — os cones — tocam as notas fundamentais da cor.

- **Cones L (Longo):** Especialistas nos tons de vermelho.
- **Cones M (Médio):** Maestros dos tons de verde.
- **Cones S (Curto):** Virtuosos dos tons de azul.

Quando a luz de um objeto atinge seus olhos, cada um desses cones responde com uma intensidade diferente, como músicos tocando em volumes variados. O cérebro, agindo como o maestro, interpreta essa complexa harmonia de sinais para compor a melodia final: a cor que você percebe. É essa colaboração que permite a um tricromata distinguir milhões de matizes, desde a sutileza de um pêssego maduro até a intensidade de um céu violeta ao entardecer.`,
      inPractice: [
        'Diferenciar facilmente entre o vermelho de "parar" e o verde de "seguir" em um semáforo, mesmo à distância.',
        'Escolher o tom exato de base ou batom que combina com seu tom de pele.',
        'Saber se uma fruta, como uma banana, está verde, madura ou passada apenas pela sua cor.',
        'Identificar instantaneamente o seu time em um campo de futebol, distinguindo uniformes de cores próximas como vermelho e laranja.',
        'Apreciar a arte em sua plenitude, percebendo as transições sutis de cor que um artista usou para criar profundidade e emoção.',
      ],
      simulation: {
        image: defaultSimulationImage,
        dataAiHint: defaultDataAiHint,
        caption: 'Uma paisagem vista por um tricromata, com todas as cores vibrantes e distintas.',
        alt: 'Simulação de visão tricromata',
      },
      curiosities: [
        'A condição oposta, a Tetracromacia, é a posse de um quarto tipo de cone. Especula-se que mulheres com essa condição possam ver até 100 milhões de cores, percebendo nuances em um pôr do sol que são completamente invisíveis para a maioria.',
        'Cães e gatos são dicromatas, vendo o mundo em tons de azul e amarelo, semelhante a um humano com daltonismo vermelho-verde.',
        'A lagosta-boxeadora (mantis shrimp) possui até 16 tipos de cones, percebendo cores e luz polarizada de uma forma que mal conseguimos imaginar, possivelmente usando sua visão para comunicação secreta.',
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
      whatIs: `Na protanopia, a orquestra da sua retina está sem o "instrumentista" do vermelho (o cone L). Sem ele, o cérebro não recebe os sinais para os tons de longa onda. O resultado é que todo o espectro vermelho-verde desmorona em tons de marrom, amarelo e cinza.

Uma característica crucial é que as cores vermelhas não apenas mudam de matiz, mas também perdem drasticamente seu brilho. Um letreiro de néon vermelho vibrante pode parecer uma lâmpada marrom-escura e fraca. O mundo se torna uma paleta onde o azul e o amarelo se destacam, enquanto o vermelho e o verde se fundem em um fundo indistinto e, muitas vezes, escurecido.`,
      inPractice: [
        'Um laser pointer vermelho pode ser quase invisível, tornando apresentações difíceis de seguir.',
        'Olhar para um mapa de calor e não conseguir distinguir as áreas "quentes" (vermelhas) das "mornas" (amarelas/verdes).',
        'Cozinhar carne e não conseguir dizer se está mal passada (vermelha) ou ao ponto (marrom) pela cor.',
        'Ver um campo de papoulas vermelhas e, em vez de um contraste vibrante, enxergar flores escuras e sem vida contra um fundo verde-amarronzado.',
        'Confundir um emoji de coração vermelho ❤️ com um emoji de coração partido 💔 ou marrom 🤎.',
      ],
      simulation: {
        image: defaultSimulationImage,
        dataAiHint: defaultDataAiHint,
        caption: 'Simulação para um protanope. Vermelhos e verdes perdem sua distinção e os tons vermelhos escurecem.',
        alt: 'Simulação de visão com protanopia',
      },
      curiosities: [
        'É uma condição genética que afeta cerca de 1% dos homens e é muito rara em mulheres.',
        'Na Segunda Guerra Mundial, alguns militares com deficiência vermelho-verde foram usados para detectar camuflagem. Sua incapacidade de serem "distraídos" por certas cores os tornava melhores em perceber texturas e contornos artificiais na vegetação.',
        'A forma mais leve, Protanomalia, é quando o cone L existe, mas é "desafinado". O vermelho é percebido, mas parece mais fraco, dessaturado e puxado para o verde.',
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
      whatIs: `Sendo a forma mais comum de daltonismo, a deuteranopia ocorre quando o "instrumentista" do verde (o cone M) está ausente. Como as faixas de sensibilidade dos cones vermelho e verde são muito próximas, a falta do verde também causa um colapso na distinção entre eles.

A principal diferença em relação à protanopia é que na deuteranopia, os tons vermelhos mantêm seu brilho. O mundo é igualmente pintado em tons de azul e amarelo, mas um caminhão de bombeiros vermelho brilhante ainda parecerá luminoso, embora seu matiz seja percebido como um amarelo-acastanhado. A percepção de cores é "achatada", com verdes, amarelos, laranjas e vermelhos se tornando uma família de tons semelhantes.`,
      inPractice: [
        'Dificuldade em distinguir a cor de um gramado (verde) de um campo de terra batida (marrom).',
        'Olhar para o logotipo de empresas como o Google ou a bandeira da Itália e ver uma sequência de cores confusa, com o verde e o vermelho parecendo variações do mesmo tom de marrom.',
        'Em um jogo de sinuca, ter dificuldade para diferenciar a bola vermelha da marrom.',
        'Escolher um abacate no supermercado e não saber se está verde (bom para guardar) ou escuro (maduro) pela casca.',
        'Um semáforo pode parecer uma série de luzes amareladas ou brancas, tornando a posição da luz o único indicador confiável.',
      ],
      simulation: {
        image: defaultSimulationImage,
        dataAiHint: defaultDataAiHint,
        caption: 'Simulação para um deuteranope. A percepção de verdes é fraca, levando a tons amarelados e acastanhados.',
        alt: 'Simulação de visão com deuteranopia',
      },
      curiosities: [
        'A forma mais branda, a Deuteranomalia, afeta até 6% dos homens e é geralmente mais sutil. A pessoa pode passar a vida inteira sem saber que tem a condição, apenas achando que tem um "senso de cor ruim".',
        'Mark Zuckerberg, o fundador do Facebook, tem deuteranopia. A cor primária do Facebook é azul porque, segundo ele, "azul é a cor mais rica para mim; eu consigo ver todos os tons de azul".',
        'Não há desvantagem na percepção de detalhes ou acuidade visual; a condição afeta estritamente a percepção dos matizes.',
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
      whatIs: `A tritanopia é uma forma rara de daltonismo onde o "virtuoso do azul" (o cone S) está ausente. Sem este componente, a capacidade de distinguir entre os espectros azul-amarelo é perdida.

O mundo de um tritanope é pintado em uma paleta única de vermelhos, cianos (verde-azulados), rosas e cinzas. O azul do céu pode parecer um verde pálido, enquanto o amarelo de uma banana pode se assemelhar a um rosa claro. A cor violeta (vermelho + azul) é indistinguível do vermelho puro.`,
      inPractice: [
        'Ver o céu e o mar como tons de verde-azulado ou cinza, em vez de azul.',
        'Olhar para o logotipo do IKEA (azul e amarelo) e enxergar verde e rosa.',
        'Ter dificuldade em dizer se uma calça jeans é azul ou verde escura.',
        'Confundir tons de roxo e rosa com tons de vermelho e marrom.',
        'Um campo de girassóis amarelos sob um céu azul pode parecer um campo de flores rosadas sob um céu esverdeado.',
      ],
      simulation: {
        image: defaultSimulationImage,
        dataAiHint: defaultDataAiHint,
        caption: 'Simulação para um tritanope. Azuis e amarelos são difíceis de distinguir, criando uma paleta em tons de rosa e verde-azulado.',
        alt: 'Simulação de visão com tritanopia',
      },
      curiosities: [
        'Diferente dos tipos mais comuns, a tritanopia não é ligada ao cromossomo X, afetando homens e mulheres igualmente. É causada por uma mutação no cromossomo 7.',
        'A tritanopia pode, em alguns casos, ser adquirida ao longo da vida devido a condições como glaucoma, catarata, ou até mesmo exposição a certos produtos químicos e medicamentos.',
        'Como o azul é uma cor menos comum em alimentos naturais (comparado a vermelhos e verdes que indicam maturação ou veneno), argumenta-se que a deficiência na visão azul-amarelo teve menos pressão evolutiva para ser corrigida.',
      ],
    },
  },
];

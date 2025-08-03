
import type { VisionTypeData } from '@/lib/types/vision-types';

const defaultSimulationImage = "https://images.unsplash.com/photo-1464820453369-31d2c0b651af?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHwxfHxjb2xvcmZ1bHxlbnwwfHx8fDE3NTQyMjY1ODd8MA&ixlib=rb-4.1.0&q=80&w=1080";
const defaultDataAiHint = "colorful landscape";

export const visionTypesData: VisionTypeData[] = [
  {
    id: 'normal',
    name: 'Visão Tricromata',
    summary: 'A visão de cores considerada normal, utilizando três tipos de cones (vermelho, verde, azul) para perceber um amplo espectro de cores.',
    image: 'https://placehold.co/500x300.png',
    dataAiHint: 'golden retriever',
    details: {
      title: 'Visão Tricromata (Normal)',
      whatIs: `A visão tricromata é a forma mais comum de visão de cores em humanos. Ela depende de três tipos de células fotorreceptoras na retina, conhecidas como cones:
- **Cones L (Longo):** Sensíveis à luz vermelha.
- **Cones M (Médio):** Sensíveis à luz verde.
- **Cones S (Curto):** Sensíveis à luz azul.

O cérebro combina os sinais desses três tipos de cones para interpretar e distinguir milhões de cores e matizes diferentes. É a base da nossa percepção de um mundo colorido.`,
      inPractice: [
        'Capacidade de distinguir facilmente as cores de um semáforo.',
        'Ver um arco-íris com todas as suas faixas de cores distintas.',
        'Apreciar a sutileza das cores em uma pintura ou fotografia.',
        'Escolher roupas que combinam em cor sem dificuldade.',
      ],
      simulation: {
        image: defaultSimulationImage,
        dataAiHint: defaultDataAiHint,
        caption: 'Uma paisagem vista por um tricromata, com todas as cores vibrantes.',
        alt: 'Simulação de visão tricromata',
      },
      curiosities: [
        'Algumas mulheres podem ter um quarto tipo de cone (tetracromacia), permitindo que vejam até 100 milhões de cores.',
        'A maioria dos mamíferos, como cães e gatos, são dicromatas (possuem apenas dois tipos de cones).',
      ],
    },
  },
  {
    id: 'protanopia',
    name: 'Protanopia',
    summary: 'Um tipo de daltonismo onde os cones do tipo L (vermelho) são ausentes, dificultando a distinção entre vermelho e verde.',
    image: 'https://placehold.co/500x300.png',
    dataAiHint: 'red green strawberries',
    details: {
      title: 'Protanopia (Dicromacia Vermelho-Verde)',
      whatIs: `A protanopia é uma forma de daltonismo em que os cones L, responsáveis pela detecção de comprimentos de onda longos (vermelho), estão ausentes. Isso causa uma confusão significativa entre as cores vermelha e verde.
      
As cores que contêm vermelho parecem mais escuras e menos saturadas. O mundo é percebido principalmente em tons de azul e amarelo.`,
      inPractice: [
        'Dificuldade em ver a luz vermelha de um semáforo, que pode parecer escura ou amarelada.',
        'Confundir um gramado verde com terra marrom.',
        'Não conseguir distinguir entre um tomate maduro (vermelho) e um imaturo (verde).',
        'Certas tonalidades de roxo podem parecer simplesmente azul.',
      ],
      simulation: {
        image: defaultSimulationImage,
        dataAiHint: defaultDataAiHint,
        caption: 'Simulação de paisagem para um protanope. Vermelhos e verdes perdem sua distinção.',
        alt: 'Simulação de visão com protanopia',
      },
      curiosities: [
        'A protanopia é uma condição genética recessiva ligada ao cromossomo X, sendo muito mais comum em homens.',
        'A forma mais branda, onde os cones L estão presentes mas defeituosos, é chamada de Protanomalia.',
      ],
    },
  },
  {
    id: 'deuteranopia',
    name: 'Deuteranopia',
    summary: 'Daltonismo causado pela ausência de cones do tipo M (verde). Assim como a protanopia, causa confusão entre vermelho e verde.',
    image: 'https://placehold.co/500x300.png',
    dataAiHint: 'red green parrots',
    details: {
      title: 'Deuteranopia (Dicromacia Vermelho-Verde)',
      whatIs: `A deuteranopia é o tipo mais comum de daltonismo. Ocorre devido à ausência de cones M, que são sensíveis a comprimentos de onda médios (verde).
      
Assim como na protanopia, isso leva à dificuldade em diferenciar o vermelho do verde. No entanto, as cores vermelhas não parecem tão escuras quanto na protanopia. O espectro de cores é percebido principalmente em tons de azul e amarelo.`,
      inPractice: [
        'As luzes de um semáforo podem ser distinguidas mais pela posição do que pela cor.',
        'Confusão entre tons de verde, amarelo e laranja.',
        'Ver a cor de uma banana madura (amarela) e de uma folha verde como muito semelhantes.',
        'Dificuldade em ler gráficos ou mapas que usam vermelho e verde para codificar informações.',
      ],
      simulation: {
        image: defaultSimulationImage,
        dataAiHint: defaultDataAiHint,
        caption: 'Simulação para um deuteranope. A percepção de verdes é fraca, levando a tons amarelados/acastanhados.',
        alt: 'Simulação de visão com deuteranopia',
      },
      curiosities: [
        'É também uma condição genética ligada ao cromossomo X.',
        'A deuteranomalia (cones M defeituosos) é a forma mais comum de daltonismo em geral, afetando cerca de 6% da população masculina.',
      ],
    },
  },
  {
    id: 'tritanopia',
    name: 'Tritanopia',
    summary: 'Um tipo raro de daltonismo onde os cones do tipo S (azul) são ausentes, resultando em confusão entre azul e verde, e amarelo e violeta.',
    image: 'https://placehold.co/500x300.png',
    dataAiHint: 'yellow sky lavender',
    details: {
      title: 'Tritanopia (Dicromacia Azul-Amarelo)',
      whatIs: `A tritanopia é uma forma muito rara de daltonismo onde os cones S, que detectam comprimentos de onda curtos (azul), estão ausentes.
      
Isso leva à dificuldade em distinguir entre azul e verde, bem como entre amarelo e tons de violeta/rosa. O mundo é percebido em tons de vermelho, verde e cinza.`,
      inPractice: [
        'Ver o céu como esverdeado.',
        'Confundir amarelo com rosa claro.',
        'Dificuldade em distinguir tons de azul e verde.',
        'Logotipos famosos, como o do Facebook (azul), podem ser percebidos como uma cor diferente, talvez cinza ou verde.',
      ],
      simulation: {
        image: defaultSimulationImage,
        dataAiHint: defaultDataAiHint,
        caption: 'Simulação para um tritanope. Azuis e amarelos são difíceis de distinguir, criando uma paleta rosa e verde.',
        alt: 'Simulação de visão com tritanopia',
      },
      curiosities: [
        'Diferente da protanopia e deuteranopia, a tritanopia não é ligada ao sexo e afeta homens e mulheres igualmente.',
        'É frequentemente causada por uma mutação no cromossomo 7.',
      ],
    },
  },
];

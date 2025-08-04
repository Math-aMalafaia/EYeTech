
import type { VisionTypeData } from '@/lib/types/vision-types';

const defaultSimulationImage = "https://images.unsplash.com/photo-1464820453369-31d2c0b651af?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHwxfHxjb2xvcmZ1bHxlbnwwfHx8fDE3NTQyMjY1ODd8MA&ixlib=rb-4.1.0&q=80&w=1080";
const defaultDataAiHint = "colorful landscape";

export const visionTypesData: VisionTypeData[] = [
  {
    id: 'normal',
    name: 'Visão Tricromata',
    summary: 'A visão de cores considerada normal, utilizando três tipos de cones (vermelho, verde, azul) para perceber um amplo espectro de cores.',
    image: 'https://i.ibb.co/3yfBvP56/Vis-o-Tricromata.jpg',
    dataAiHint: 'golden retriever',
    details: {
      title: 'Visão Tricromata (Visão Normal)',
      whatIs: `
        <p>A <strong>visão tricromata</strong> é a forma como a maioria dos humanos percebe o mundo, uma sinfonia de cores orquestrada por três tipos de células fotorreceptoras na retina, conhecidas como <strong>cones</strong>.</p>
        <p>Pense na sua retina como uma tela de altíssima definição. Os "pixels" dessa tela são os cones, e eles vêm em três "sabores":</p>
        <ul>
          <li><strong>Cones L (Longo):</strong> Sensíveis a comprimentos de onda longos, que interpretamos como <em>vermelho</em>.</li>
          <li><strong>Cones M (Médio):</strong> Especialistas em ondas médias, que vemos como <em>verde</em>.</li>
          <li><strong>Cones S (Curto):</strong> Focados em ondas curtas, resultando na percepção do <em>azul</em>.</li>
        </ul>
        <p>Quando a luz de um pôr do sol laranja atinge seus olhos, os cones <strong>L</strong> disparam intensamente, os <strong>M</strong> disparam moderadamente e os <strong>S</strong> quase não reagem. Seu cérebro, como um maestro genial, recebe essa cacofonia de sinais elétricos e a traduz instantaneamente na experiência unificada e vibrante do "laranja". É essa colaboração complexa que nos permite distinguir milhões de matizes.</p>
      `,
      inPractice: `
        <ul>
          <li>Apreciar a transição sutil de cores em um céu crepuscular, do azul profundo ao violeta e ao laranja ardente.</li>
          <li>Distinguir facilmente um tomate maduro (vermelho) de um imaturo (verde) em um pé de tomate.</li>
          <li>Navegar em gráficos complexos e mapas de calor, onde a cor é usada para transmitir dados cruciais.</li>
          <li>Na moda, conseguir criar paletas de cores harmoniosas, diferenciando tons como salmão, coral e rosa.</li>
          <li>Identificar se a carne está mal passada, ao ponto ou bem passada apenas pela sua coloração.</li>
        </ul>
      `,
      simulation: {
        image: defaultSimulationImage,
        dataAiHint: defaultDataAiHint,
        caption: 'Uma paisagem vista por um tricromata, com todas as cores vibrantes e distintas.',
        alt: 'Simulação de visão tricromata',
      },
      curiosities: `
        <ul>
          <li>Algumas mulheres podem ser <strong>tetracromatas</strong>, possuindo um quarto tipo de cone que fica entre o vermelho e o verde. Isso lhes permitiria ver até 100 milhões de cores, percebendo nuances que são invisíveis para a maioria.</li>
          <li>Muitos mamíferos, incluindo cães e gatos, são <strong>dicromatas</strong> (possuem apenas dois tipos de cones), vendo o mundo em tons de azul e amarelo, semelhante a um humano com daltonismo vermelho-verde.</li>
          <li>A <strong>lagosta-boxeadora</strong> (mantis shrimp) é uma campeã da visão, com 12 a 16 tipos de fotorreceptores. Elas podem ver luz polarizada e um espectro de cores que mal conseguimos imaginar, o que possivelmente usam para comunicação secreta.</li>
        </ul>
      `,
    },
  },
  {
    id: 'protanopia',
    name: 'Protanopia',
    summary: 'Um tipo de daltonismo onde os cones do tipo L (vermelho) são ausentes, dificultando a distinção entre vermelho e verde.',
    image: 'https://i.ibb.co/RT9J39rS/Whats-App-Image-2025-08-04-at-07-47-34-1.jpg',
    dataAiHint: 'protanopia landscape',
    details: {
      title: 'Protanopia (Ausência do Vermelho)',
      whatIs: `
        <p>A <strong>Protanopia</strong> é uma forma de daltonismo onde o "instrumentista" do vermelho na orquestra da sua retina está ausente. Os cones do tipo <strong>L</strong>, responsáveis por detectar a luz de ondas longas, não existem ou não funcionam.</p>
        <p>O resultado é um colapso no espectro de cores. Vermelhos, laranjas, amarelos e verdes, em vez de serem cores distintas, fundem-se em uma gama de tons amarelados, marrons e acinzentados. Uma característica marcante da protanopia é que as cores vermelhas não só mudam de matiz, mas também <em>perdem significativamente o seu brilho</em>. Um sinal de "Pare" vermelho vibrante pode parecer um marrom escuro e opaco, quase se misturando com o asfalto.</p>
      `,
      inPractice: `
        <ul>
          <li>Um campo de morangos maduros (vermelhos) sobre a folhagem verde pode parecer quase monocromático, tornando difícil encontrar as frutas.</li>
          <li>Luzes de freio vermelhas em carros podem ser difíceis de notar, especialmente à noite.</li>
          <li>Em um mapa de metrô, as linhas vermelha e verde podem parecer idênticas.</li>
          <li>Um laser pointer vermelho se torna praticamente inútil, pois seu feixe é quase invisível.</li>
          <li>Emojis de coração ❤️ e planta 🌿 podem ter cores muito similares.</li>
        </ul>
      `,
      simulation: {
        image: defaultSimulationImage,
        dataAiHint: defaultDataAiHint,
        caption: 'Simulação para um protanope. Vermelhos e verdes perdem sua distinção e os tons vermelhos escurecem.',
        alt: 'Simulação de visão com protanopia',
      },
      curiosities: `
        <ul>
          <li>A forma mais leve, a <strong>Protanomalia</strong>, é quando o cone L existe, mas sua sensibilidade está deslocada para o verde. O vermelho ainda é percebido, mas é mais "fraco" e dessaturado.</li>
          <li>Surpreendentemente, algumas pessoas com protanopia podem ser melhores em "ver através" de certas camuflagens, pois são menos "distraídas" pelas cores e mais focadas em padrões e texturas.</li>
          <li>A condição é genética, ligada ao cromossomo X, afetando aproximadamente <strong>1% dos homens</strong> e apenas 0.02% das mulheres.</li>
        </ul>
      `,
    },
  },
  {
    id: 'deuteranopia',
    name: 'Deuteranopia',
    summary: 'Daltonismo causado pela ausência de cones do tipo M (verde). Assim como a protanopia, causa confusão entre vermelho e verde.',
    image: 'https://i.ibb.co/Z6CQwspk/Whats-App-Image-2025-08-04-at-07-47-34-2.jpg',
    dataAiHint: 'deuteranopia landscape',
    details: {
      title: 'Deuteranopia (Ausência do Verde)',
      whatIs: `
        <p>Sendo a forma <strong>mais comum de daltonismo</strong>, a Deuteranopia ocorre quando os cones do tipo <strong>M</strong> (verde) estão ausentes. Como as curvas de sensibilidade dos cones vermelho e verde se sobrepõem bastante, a falta do "instrumentista" verde também causa uma confusão massiva entre os tons de vermelho, verde, amarelo e laranja.</p>
        <p>A principal diferença em relação à protanopia é que os tons vermelhos <em>mantêm o seu brilho</em>. Um caminhão de bombeiros vermelho ainda parecerá uma cor "forte" e luminosa, mas seu matiz será percebido como um amarelo-acastanhado. O mundo se torna uma paleta dominada por azuis e amarelos, onde o verde da natureza se transforma em tons de bege e marrom.</p>
      `,
      inPractice: `
        <ul>
          <li>Distinguir o nível de carga de uma bateria em interfaces que usam verde (cheia), amarelo (média) e vermelho (baixa) é extremamente difícil.</li>
          <li>Escolher um abacate no ponto certo é um desafio, já que as nuances de verde na casca são imperceptíveis.</li>
          <li>Jogos de tabuleiro ou videogames que dependem da identificação de peças verdes e vermelhas podem ser impossíveis de jogar sem ajuda.</li>
          <li>Um gramado verde pode ter a mesma cor de um caminho de terra batida.</li>
          <li>Mark Zuckerberg, fundador do Facebook, tem deuteranopia. O azul foi escolhido como a cor primária da plataforma porque é a cor que ele vê com mais clareza e riqueza de detalhes.</li>
        </ul>
      `,
      simulation: {
        image: defaultSimulationImage,
        dataAiHint: defaultDataAiHint,
        caption: 'Simulação para um deuteranope. A percepção de verdes é fraca, levando a tons amarelados e acastanhados.',
        alt: 'Simulação de visão com deuteranopia',
      },
      curiosities: `
        <ul>
          <li>A forma mais branda, a <strong>Deuteranomalia</strong>, afeta até 6% dos homens. Muitas pessoas vivem com ela sem saber, apenas se considerando "ruins com cores".</li>
          <li>Assim como a protanopia, é uma condição genética ligada ao cromossomo X.</li>
          <li>A deuteranopia não afeta a acuidade visual (a clareza da visão), apenas a percepção dos matizes de cor.</li>
        </ul>
      `,
    },
  },
  {
    id: 'tritanopia',
    name: 'Tritanopia',
    summary: 'Um tipo raro de daltonismo onde os cones do tipo S (azul) são ausentes, resultando em confusão entre azul e verde, e amarelo e violeta.',
    image: 'https://i.ibb.co/39nmGzLM/Whats-App-Image-2025-08-04-at-07-47-34.jpg',
    dataAiHint: 'tritanopia lavender',
    details: {
      title: 'Tritanopia (Ausência do Azul)',
      whatIs: `
        <p>A <strong>Tritanopia</strong> é uma forma muito rara de daltonismo onde os cones do tipo <strong>S</strong> (azul) estão ausentes. Sem os receptores para ondas curtas, a capacidade de distinguir o eixo de cores azul-amarelo é perdida.</p>
        <p>O mundo de um tritanope é pintado em uma paleta visualmente impressionante de <em>vermelhos, cianos, rosas e cinzas</em>. O azul do céu pode parecer um verde-azulado pálido, e o amarelo de uma banana pode se assemelhar a um rosa claro. A cor violeta, que é uma mistura de vermelho e azul, se torna indistinguível do vermelho puro.</p>
      `,
      inPractice: `
        <ul>
          <li>Ver um céu azul e um mar azul-esverdeado como tons quase idênticos de ciano ou turquesa.</li>
          <li>Olhar para o logotipo do IKEA (azul e amarelo) e enxergar algo como verde e rosa.</li>
          <li>Ter dificuldade em dizer se uma calça jeans é azul ou verde escura.</li>
          <li>Confundir tons de roxo e rosa com tons de vermelho e marrom.</li>
          <li>Um campo de girassóis amarelos sob um céu azul pode parecer um campo de flores rosadas sob um céu esverdeado, uma visão bastante psicodélica.</li>
        </ul>
      `,
      simulation: {
        image: defaultSimulationImage,
        dataAiHint: defaultDataAiHint,
        caption: 'Simulação para um tritanope. Azuis e amarelos são difíceis de distinguir, criando uma paleta em tons de rosa e verde-azulado.',
        alt: 'Simulação de visão com tritanopia',
      },
      curiosities: `
        <ul>
          <li>Diferente das outras formas, a tritanopia <strong>não é ligada ao sexo</strong>, afetando homens e mulheres igualmente, pois o gene responsável está no cromossomo 7.</li>
          <li>A condição é extremamente rara, afetando cerca de 1 em cada 10.000 pessoas.</li>
          <li>A tritanopia também pode ser <strong>adquirida</strong> ao longo da vida due ao envelhecimento, glaucoma, descolamento de retina ou até mesmo exposição crônica a solventes orgânicos.</li>
        </ul>
      `,
    },
  },
];

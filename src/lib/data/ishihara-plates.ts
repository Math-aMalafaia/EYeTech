
import type { IshiharaPlate } from '@/lib/types/ishihara';

export const ishiharaPlates: IshiharaPlate[] = [
  {
    id: 1,
    image: 'https://i.ibb.co/LgB6T2M/ishihara-1.png',
    responses: { '12': 'normal', 'nada': 'unknown' },
    description: 'Placa de controle. Todos devem ver o número 12.',
  },
  {
    id: 2,
    image: 'https://i.ibb.co/k3Fw4H1/ishihara-2.png',
    responses: { '8': 'normal', '3': 'protanopia', 'nada': 'deuteranopia' },
    description: 'Normal vê 8. Daltônico vermelho-verde vê 3. Daltonismo severo não vê nada.',
  },
  {
    id: 3,
    image: 'https://i.ibb.co/VvzLd2C/ishihara-3.png',
    responses: { '29': 'normal', '70': 'protanopia', 'nada': 'deuteranopia' },
    description: 'Normal vê 29. Daltônico vermelho-verde vê 70.',
  },
  {
    id: 4,
    image: 'https://i.ibb.co/hLTqZLf/ishihara-4.png',
    responses: { '5': 'normal', '2': 'protanopia', 'nada': 'deuteranopia' },
    description: 'Normal vê 5. Daltônico vermelho-verde vê 2.',
  },
  {
    id: 5,
    image: 'https://i.ibb.co/2kM9Q4M/ishihara-5.png',
    responses: { '74': 'normal', '21': 'protanopia', 'nada': 'deuteranopia' },
    description: 'Normal vê 74. Daltônico vermelho-verde vê 21.',
  },
  {
    id: 6,
    image: 'https://i.ibb.co/SsvWJb6/ishihara-6.png',
    responses: { '45': 'normal', 'nada': 'protanopia' },
    description: 'Normal vê 45. A maioria dos daltônicos não vê nada.',
  },
];

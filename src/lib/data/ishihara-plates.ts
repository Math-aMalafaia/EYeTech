
import type { IshiharaPlate } from '@/lib/types/ishihara';

export const ishiharaPlates: IshiharaPlate[] = [
  {
    id: 1,
    image: 'https://i.ibb.co/Vvz7fD3/ishihara-1.png',
    responses: { '12': 'normal' },
    description: 'Placa de controle. Todos devem ver o número 12.',
  },
  {
    id: 2,
    image: 'https://i.ibb.co/bF03Gz0/ishihara-2.png',
    responses: { '8': 'normal', '3': 'red-green', 'nada': 'red-green' },
    description: 'Normal vê 8. Daltônico vermelho-verde vê 3 ou nada.',
  },
    {
    id: 3,
    image: 'https://i.ibb.co/LQrxtLp/ishihara-3.png',
    responses: { '6': 'normal', '5': 'red-green', 'nada': 'red-green' },
    description: 'Normal vê 6. Daltônico vermelho-verde vê 5 ou nada.',
  },
  {
    id: 4,
    image: 'https://i.ibb.co/q0Vv7S7/ishihara-4.png',
    responses: { '29': 'normal', '70': 'red-green', 'nada': 'red-green' },
    description: 'Normal vê 29. Daltônico vermelho-verde vê 70 ou nada.',
  },
    {
    id: 5,
    image: 'https://i.ibb.co/fHn4GZJ/ishihara-5.png',
    responses: { '57': 'normal', '35': 'red-green', 'nada': 'red-green' },
    description: 'Normal vê 57. Daltônico vermelho-verde vê 35 ou nada.',
  },
  {
    id: 6,
    image: 'https://i.ibb.co/xJThk5h/ishihara-6.png',
    responses: { '5': 'normal', '2': 'red-green', 'nada': 'red-green' },
    description: 'Normal vê 5. Daltônico vermelho-verde vê 2 ou nada.',
  },
  {
    id: 7,
    image: 'https://i.ibb.co/P9tN3Yc/ishihara-7.png',
    responses: { '3': 'normal', '5': 'red-green', 'nada': 'red-green' },
    description: 'Normal vê 3. Daltônico vermelho-verde vê 5 ou nada.',
  },
  {
    id: 8,
    image: 'https://i.ibb.co/8Yj005P/ishihara-8.png',
    responses: { '74': 'normal', '21': 'red-green', 'nada': 'red-green' },
    description: 'Normal vê 74. Daltônico vermelho-verde vê 21 ou nada.',
  },
  {
    id: 9,
    image: 'https://i.ibb.co/G02rDcv/ishihara-9.png',
    responses: { '45': 'normal', 'nada': 'red-green' },
    description: 'Normal vê 45. A maioria dos daltônicos não vê nada.',
  },
    {
    id: 10,
    image: 'https://i.ibb.co/6y4G17Y/ishihara-10.png',
    responses: { 'nada': 'normal', '5': 'red-green' },
    description: 'A maioria das pessoas normais não vê nada. Pessoas com deficiência vermelho-verde podem ver um 5.',
  }
];

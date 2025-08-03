
import type { IshiharaPlate } from '@/lib/types/ishihara';

export const ishiharaPlates: IshiharaPlate[] = [
  {
    id: 1,
    image: 'https://placehold.co/300x300.png',
    responses: { '12': 'normal' },
    description: 'Placa de controle. Todos devem ver o número 12.',
  },
  {
    id: 2,
    image: 'https://placehold.co/300x300.png',
    responses: { '8': 'normal', '3': 'red-green', 'nada': 'red-green' },
    description: 'Normal vê 8. Daltônico vermelho-verde vê 3 ou nada.',
  },
  {
    id: 3,
    image: 'https://placehold.co/300x300.png',
    responses: { '29': 'normal', '70': 'red-green', 'nada': 'red-green' },
    description: 'Normal vê 29. Daltônico vermelho-verde vê 70 ou nada.',
  },
  {
    id: 4,
    image: 'https://placehold.co/300x300.png',
    responses: { '5': 'normal', '2': 'red-green', 'nada': 'red-green' },
    description: 'Normal vê 5. Daltônico vermelho-verde vê 2 ou nada.',
  },
  {
    id: 5,
    image: 'https://placehold.co/300x300.png',
    responses: { '74': 'normal', '21': 'red-green', 'nada': 'red-green' },
    description: 'Normal vê 74. Daltônico vermelho-verde vê 21 ou nada.',
  },
  {
    id: 6,
    image: 'https://placehold.co/300x300.png',
    responses: { '45': 'normal', 'nada': 'red-green' },
    description: 'Normal vê 45. A maioria dos daltônicos não vê nada.',
  },
];


export type VisionDeficiency = 'normal' | 'protanopia' | 'deuteranopia' | 'unknown' | 'red-green';

export interface IshiharaPlate {
  id: number;
  image: string;
  // A chave é a resposta do usuário, o valor é o tipo de visão que daria essa resposta.
  responses: Record<string, VisionDeficiency>;
  description: string;
}

export interface Answer {
  plateId: number;
  answer: string;
  deficiency: VisionDeficiency;
  isCorrect: boolean;
}

export interface Diagnosis {
  type: string;
  description: string;
}

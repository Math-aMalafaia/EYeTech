
export type VisionDeficiency = 'normal' | 'protanopia' | 'deuteranopia' | 'unknown';

export interface IshiharaPlate {
  id: number;
  image: string;
  responses: Record<string, VisionDeficiency>;
  description: string;
}

export interface Answer {
  plateId: number;
  answer: string;
  deficiency: VisionDeficiency;
}

export interface Diagnosis {
  type: string;
  description: string;
}

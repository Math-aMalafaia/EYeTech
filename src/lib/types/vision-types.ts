
export interface VisionTypeData {
    id: 'normal' | 'protanopia' | 'deuteranopia' | 'tritanopia';
    name: string;
    summary: string;
    image: string;
    dataAiHint: string;
    details: VisionTypeDetails;
}

export interface VisionTypeDetails {
    title: string;
    whatIs: string;
    inPractice: string[];
    simulation: {
        image: string;
        alt: string;
        caption: string;
        dataAiHint: string;
    };
    curiosities: string[];
}

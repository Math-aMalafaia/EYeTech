
"use client";

import { useState, useEffect, useRef } from 'react';
import { Slider } from "@/components/ui/slider";
import { Tooltip, TooltipProvider, TooltipTrigger, TooltipContent } from "@/components/ui/tooltip";
import { ConeIcon } from "@/components/icons/cone";
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from './ui/dialog';
import { Button } from './ui/button';
import { ArrowRight, MinusCircle, PlusCircle, Upload } from 'lucide-react';
import Image from 'next/image';

type ConeType = 'l' | 'm' | 's';
type VisionPreset = 'normal' | 'protanopia' | 'deuteranopia' | 'tritanopia' | 'achromatopsia' | 'custom';


interface Cone {
  id: ConeType;
  name: string;
  sensitivity: string;
  color: string;
  description: string;
}

const initialCones: Cone[] = [
  { id: 'l', name: 'L-Cone', sensitivity: '(vermelho)', color: 'hsl(var(--chart-1))', description: 'Sensível a ondas longas' },
  { id: 'm', name: 'M-Cone', sensitivity: '(verde)', color: 'hsl(var(--chart-2))', description: 'Sensível a ondas médias' },
  { id: 's', name: 'S-Cone', sensitivity: '(azul)', color: 'hsl(var(--chart-3))', description: 'Sensível a ondas curtas' },
];

const visionPresets: { [key in VisionPreset]: { l: number; m: number; s: number } } = {
  normal: { l: 100, m: 100, s: 100 },
  protanopia: { l: 0, m: 100, s: 100 },
  deuteranopia: { l: 100, m: 0, s: 100 },
  tritanopia: { l: 100, m: 100, s: 0 },
  achromatopsia: { l: 0, m: 0, s: 0 },
  custom: { l: 100, m: 100, s: 100 },
};

const getDynamicVisionType = (levels: { l: number, m: number, s: number }): string => {
    const { l, m, s } = levels;
    if (l === 100 && m === 100 && s === 100) return 'Visão Normal (Tricromacia)';
    if (l === 0 && m === 0 && s === 0) return 'Acromatopsia (Monocromacia)';

    const deficiencies: string[] = [];
    if (l === 0) deficiencies.push('Protanopia (sem vermelho)');
    else if (l === 50) deficiencies.push('Protanomalia (vermelho fraco)');

    if (m === 0) deficiencies.push('Deuteranopia (sem verde)');
    else if (m === 50) deficiencies.push('Deuteranomalia (verde fraco)');

    if (s === 0) deficiencies.push('Tritanopia (sem azul)');
    else if (s === 50) deficiencies.push('Tritanomalia (azul fraco)');

    if (deficiencies.length === 0) {
        if (l < 100 || m < 100 || s < 100) return 'Combinação personalizada';
        return 'Visão Normal (Tricromacia)';
    }

    return deficiencies.join(' + ');
};

export const getDynamicFilter = (levels: { l: number, m: number, s: number }): React.CSSProperties => {
    const l = levels.l / 100;
    const m = levels.m / 100;
    const s = levels.s / 100;

    // Based on https://github.com/daltonize/daltonize and other color blindness simulation matrices
    // These matrices are simplified for this simulation.
    // The values represent how much of the original R, G, B channels contribute to the new R, G, B channels.
    // Normal vision matrix would be an identity matrix.
    
    // Matrix for Protanopia (L cone absent)
    const protanMatrix = [
        0.567, 0.433, 0,     0, 0,
        0.558, 0.442, 0,     0, 0,
        0,     0.242, 0.758, 0, 0,
        0,     0,     0,     1, 0,
    ];

    // Matrix for Deuteranopia (M cone absent)
    const deutanMatrix = [
        0.625, 0.375, 0,   0, 0,
        0.7,   0.3,   0,   0, 0,
        0,     0.3,   0.7, 0, 0,
        0,     0,     0,   1, 0,
    ];

    // Matrix for Tritanopia (S cone absent)
    const tritanMatrix = [
        0.95, 0.05,  0,     0, 0,
        0,    0.433, 0.567, 0, 0,
        0,    0.475, 0.525, 0, 0,
        0,    0,     0,     1, 0,
    ];

    // Identity matrix for normal vision
    const identityMatrix = [
        1, 0, 0, 0, 0,
        0, 1, 0, 0, 0,
        0, 0, 1, 0, 0,
        0, 0, 0, 1, 0,
    ];

    // Interpolate between identity and deficiency matrices based on cone levels
    const finalMatrix = identityMatrix.map((val, i) => {
        let protanVal = (1 - l) * (protanMatrix[i] - val);
        let deutanVal = (1 - m) * (deutanMatrix[i] - val);
        let tritanVal = (1 - s) * (tritanMatrix[i] - val);
        // This combination logic is a simplification.
        // A more accurate model would involve more complex matrix multiplication.
        // For this use case, we average the effects.
        if (l < 1 && m < 1 && s < 1) {
             return val + (protanVal + deutanVal + tritanVal)/3;
        }
        if (l < 1 && m < 1) {
             return val + (protanVal + deutanVal)/2;
        }
        if (l < 1 && s < 1) {
             return val + (protanVal + tritanVal)/2;
        }
        if (m < 1 && s < 1) {
             return val + (deutanVal + tritanVal)/2;
        }
        return val + protanVal + deutanVal + tritanVal;
    });

    const matrix = finalMatrix.join(' ');
    
    // Grayscale for achromatopsia
    if (l === 0 && m === 0 && s === 0) {
        return { filter: 'grayscale(100%)' };
    }
    
    const filterValue = `url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg'><filter id='daltonize'><feColorMatrix type='matrix' values='${matrix}' /></filter></svg>#daltonize")`;

    return { filter: filterValue };
};


export function ConeSimulator() {
  const [coneLevels, setConeLevels] = useState<{ [key in ConeType]: number }>({ l: 100, m: 100, s: 100 });
  const [visionType, setVisionType] = useState('Visão Normal (Tricromacia)');
  const [showTutorial, setShowTutorial] = useState(false);
  const [tutorialStep, setTutorialStep] = useState(0);
  const [activePreset, setActivePreset] = useState<VisionPreset>('normal');
  const [uploadedImage, setUploadedImage] = useState<string | null>('https://images.unsplash.com/photo-1464820453369-31d2c0b651af?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHwxfHxjb2xvcmZ1bHxlbnwwfHx8fDE3NTQyMjY1ODd8MA&ixlib=rb-4.1.0&q=80&w=1080');
  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const firstVisit = localStorage.getItem('hasVisitedConeSimulator');
    if (!firstVisit) {
      setShowTutorial(true);
      localStorage.setItem('hasVisitedConeSimulator', 'true');
    }
  }, []);

  const handleSliderChange = (id: ConeType, value: number[]) => {
    setActivePreset('custom');
    setConeLevels(prev => ({ ...prev, [id]: value[0] }));
  };

  const handleButtonClick = (id: ConeType, direction: 'increase' | 'decrease') => {
    setActivePreset('custom');
    setConeLevels(prev => {
      const currentValue = prev[id];
      let newValue;
      if (direction === 'increase') {
        newValue = Math.min(100, currentValue + 50);
      } else {
        newValue = Math.max(0, currentValue - 50);
      }
      return { ...prev, [id]: newValue };
    });
  };

  const handlePresetClick = (preset: VisionPreset) => {
    if (preset !== 'custom') {
      setConeLevels(visionPresets[preset]);
      setActivePreset(preset);
    }
  };

  useEffect(() => {
    const { l, m, s } = coneLevels;
    
    const calculatedPreset = Object.keys(visionPresets).find(p => {
        const presetValues = visionPresets[p as VisionPreset];
        return presetValues.l === l && presetValues.m === m && presetValues.s === s;
    }) as VisionPreset | undefined;
    
    if (calculatedPreset && calculatedPreset !== 'custom') {
        setActivePreset(calculatedPreset);
    } else {
        setActivePreset('custom');
    }

    setVisionType(getDynamicVisionType(coneLevels));
    
  }, [coneLevels]);


  const getOpacity = (level: number) => {
    if (level === 0) return 0.2;
    if (level === 50) return 0.6;
    return 1;
  };

  const handleNextTutorialStep = () => {
    if (tutorialStep < 2) {
      setTutorialStep(prev => prev + 1);
    } else {
      setShowTutorial(false);
    }
  };
  
    const handleImageUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setUploadedImage(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const triggerFileUpload = () => {
    fileInputRef.current?.click();
  };

  const tutorialContent = [
    {
      title: "Bem-vindo ao Simulador!",
      description: "Esta é a sua janela para o mundo da percepção de cores. Vamos explorar como funciona.",
      target: null
    },
    {
      title: "Controle os Cones",
      description: "Use estes sliders para ajustar a sensibilidade dos cones L (vermelho), M (verde) e S (azul). Veja como as cores do site mudam em tempo real!",
      target: ".sliders-card"
    },
    {
      title: "Entenda o Tipo de Visão",
      description: "A legenda abaixo dos controles informa o tipo de visão que você está experienciando. Pronto para explorar?",
      target: ".vision-type-display"
    }
  ];
  
  return (
    <section id="simulador" className="w-full py-12 md:py-24 lg:py-32 bg-background transition-colors duration-500">
       <Dialog open={showTutorial} onOpenChange={setShowTutorial}>
        <DialogContent className="sm:max-w-[425px]">
          <DialogHeader>
            <DialogTitle>{tutorialContent[tutorialStep].title}</DialogTitle>
            <DialogDescription>
              {tutorialContent[tutorialStep].description}
            </DialogDescription>
          </DialogHeader>
          <div className="flex justify-end">
            <Button onClick={handleNextTutorialStep}>
              {tutorialStep < 2 ? "Próximo" : "Começar"}
              <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          </div>
        </DialogContent>
      </Dialog>
      <div className="container px-4 md:px-6">
        <div className="mx-auto flex max-w-5xl flex-col items-center justify-center space-y-4 text-center">
          <div className="space-y-2">
            <h2 className="font-headline text-3xl font-bold tracking-tighter text-accent sm:text-5xl">Como funciona sua percepção?</h2>
            <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
              Use os botões para simular tipos comuns de daltonismo ou ajuste os sliders para uma experiência personalizada. <strong className="font-semibold text-foreground">Envie sua própria imagem</strong> e veja como ela se transforma!
            </p>
          </div>
            <div className="flex flex-wrap justify-center gap-2 mt-4">
              <Button onClick={() => handlePresetClick('normal')} variant={activePreset === 'normal' ? 'default' : 'outline'}>Visão Normal</Button>
              <Button onClick={() => handlePresetClick('protanopia')} variant={activePreset === 'protanopia' ? 'default' : 'outline'}>Protanopia</Button>
              <Button onClick={() => handlePresetClick('deuteranopia')} variant={activePreset === 'deuteranopia' ? 'default' : 'outline'}>Deuteranopia</Button>
              <Button onClick={() => handlePresetClick('tritanopia')} variant={activePreset === 'tritanopia' ? 'default' : 'outline'}>Tritanopia</Button>
              <Button onClick={() => handlePresetClick('achromatopsia')} variant={activePreset === 'achromatopsia' ? 'default' : 'outline'}>Acromatopsia</Button>
              <Button onClick={triggerFileUpload} variant="secondary">
                <Upload className="mr-2 h-4 w-4" />
                Enviar Imagem
              </Button>
              <input
                type="file"
                ref={fileInputRef}
                onChange={handleImageUpload}
                className="hidden"
                accept="image/*"
              />
            </div>
        </div>

        {uploadedImage && (
          <div className="mt-12 grid gap-8 md:grid-cols-2 max-w-6xl mx-auto">
            <Card>
              <CardHeader>
                <CardTitle>Original</CardTitle>
              </CardHeader>
              <CardContent>
                <Image src={uploadedImage} alt="Imagem original enviada pelo usuário" width={800} height={600} className="rounded-md object-contain aspect-video" data-ai-hint="colorful landscape" />
              </CardContent>
            </Card>
            <Card>
              <CardHeader>
                <CardTitle>Simulada</CardTitle>
              </CardHeader>
              <CardContent>
                 <Image src={uploadedImage} alt="Imagem com simulação de daltonismo" width={800} height={600} className="rounded-md object-contain aspect-video" style={getDynamicFilter(coneLevels)} />
              </CardContent>
            </Card>
          </div>
        )}

        <Card className="mt-12 max-w-6xl mx-auto bg-card/50 sliders-card">
            <CardContent className="p-6">
                <div className="grid gap-6">
                {initialCones.map((cone) => (
                    <div key={cone.id} className="grid grid-cols-[auto_1fr_auto] items-center gap-4">
                        <TooltipProvider>
                            <Tooltip>
                                <TooltipTrigger>
                                    <ConeIcon
                                        className="h-10 w-10 shrink-0 cursor-help"
                                        style={{ 
                                          color: cone.color, 
                                          opacity: getOpacity(coneLevels[cone.id]), 
                                          transition: 'opacity 0.4s ease, transform 0.4s ease', 
                                          transform: `scale(${1 + (coneLevels[cone.id] / 250)})` 
                                        }}
                                    />
                                </TooltipTrigger>
                                <TooltipContent>
                                    <p className="font-bold">{cone.name} {cone.sensitivity}</p>
                                    <p>{cone.description}</p>
                                </TooltipContent>
                            </Tooltip>
                        </TooltipProvider>

                        <div className="flex w-full items-center gap-4">
                            <Button variant="ghost" size="icon" onClick={() => handleButtonClick(cone.id, 'decrease')} disabled={coneLevels[cone.id] === 0}>
                                <MinusCircle className="h-6 w-6" />
                            </Button>
                            <Slider
                                value={[coneLevels[cone.id]]}
                                onValueChange={(val) => handleSliderChange(cone.id, val)}
                                step={50}
                                max={100}
                                min={0}
                                className="w-full"
                                color={cone.color}
                                aria-label={`${cone.name} sensitivity`}
                            />
                            <Button variant="ghost" size="icon" onClick={() => handleButtonClick(cone.id, 'increase')} disabled={coneLevels[cone.id] === 100}>
                                <PlusCircle className="h-6 w-6" />
                            </Button>
                        </div>
                        <span className="w-12 text-right font-mono text-lg font-bold tabular-nums text-foreground">
                            {(coneLevels[cone.id] / 100).toLocaleString('en-US', { minimumFractionDigits: 1, maximumFractionDigits: 1 })}
                        </span>
                    </div>
                ))}
                </div>
            </CardContent>
        </Card>
        <div className="mt-4 w-full text-center vision-type-display">
            <p className="text-sm text-muted-foreground">Tipo de Visão Simulada: <span className="font-bold text-primary">{visionType}</span></p>
        </div>
      </div>
    </section>
  );
}

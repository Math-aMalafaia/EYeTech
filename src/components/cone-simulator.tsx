
"use client";

import { useState, useEffect, useRef } from 'react';
import { Slider } from "@/components/ui/slider";
import { Tooltip, TooltipProvider, TooltipTrigger, TooltipContent } from "@/components/ui/tooltip";
import { ConeIcon } from "@/components/icons/cone";
import Image from 'next/image';
import { Card, CardContent } from './ui/card';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from './ui/dialog';
import { Button } from './ui/button';
import { ArrowRight, MinusCircle, PlusCircle, Upload } from 'lucide-react';
import { cn } from '@/lib/utils';

type ConeType = 's' | 'm' | 'l';
type VisionPreset = 'normal' | 'protanopia' | 'deuteranopia' | 'tritanopia' | 'custom';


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

const visionTypes: { [key: string]: string } = {
    '100,100,100': 'Visão Normal (Tricromacia)',
    '100,100,50': 'Tritanomalia (azul enfraquecido)',
    '100,100,0': 'Tritanopia (sem azul)',
    '100,50,100': 'Deuteranomalia (verde fraco)',
    '100,50,50': 'Deuteranomalia + Tritanomalia leve',
    '100,50,0': 'Deuteranomalia + Tritanopia',
    '100,0,100': 'Deuteranopia (sem verde)',
    '100,0,50': 'Deuteranopia + Tritanomalia',
    '100,0,0': 'Deuteranopia + Tritanopia (dicromacia dupla)',
    '50,100,100': 'Protanomalia (vermelho fraco)',
    '50,100,50': 'Protanomalia + Tritanomalia',
    '50,100,0': 'Protanomalia + Tritanopia',
    '50,50,100': 'Tricromacia fraca (todas anômalas)',
    '50,50,50': 'Anomalia tricromática grave',
    '50,50,0': 'Anomalia dicromática complexa',
    '50,0,100': 'Protanomalia + Deuteranopia',
    '50,0,50': 'Protanomalia + Deuteranopia + Tritanomalia',
    '50,0,0': 'Protanomalia + Deuteranopia + Tritanopia',
    '0,100,100': 'Protanopia (sem vermelho)',
    '0,100,50': 'Protanopia + Tritanomalia',
    '0,100,0': 'Protanopia + Tritanopia',
    '0,50,100': 'Protanopia + Deuteranomalia',
    '0,50,50': 'Protanopia + Deuteranomalia + Tritanomalia',
    '0,50,0': 'Protanopia + Deuteranomalia + Tritanopia',
    '0,0,100': 'Dicromacia azul-verde (sem L e M cones)',
    '0,0,50': 'Apenas azul fraco',
    '0,0,0': 'Monocromacia (cegueira total para cores)',
};

const colorThemes: { [key: string]: { background: string; foreground: string; primary: string; accent: string; } } = {
    '100,100,100': { background: '195 53% 96%', foreground: '220 13% 20%', primary: '206 60% 85%', accent: '271 25% 82%' },
    '100,100,50': { background: '195 50% 95%', foreground: '220 12% 22%', primary: '206 55% 83%', accent: '271 22% 80%' },
    '100,100,0': { background: '60 30% 95%', foreground: '60 5% 15%', primary: '180 50% 45%', accent: '150 60% 40%' },
    '100,50,100': { background: '195 53% 96%', foreground: '220 13% 20%', primary: '206 60% 85%', accent: '271 25% 82%' },
    '100,50,0': { background: '45 35% 94%', foreground: '45 8% 12%', primary: '120 30% 50%', accent: '90 40% 45%' },
    '100,0,100': { background: '200 50% 96%', foreground: '300 10% 5%', primary: '210 65% 55%', accent: '240 70% 50%' },
    '50,100,100': { background: '190 50% 96%', foreground: '210 12% 6%', primary: '190 70% 52%', accent: '155 80% 48%' },
    '0,100,100': { background: '180 45% 96%', foreground: '180 10% 4%', primary: '185 68% 53%', accent: '150 78% 47%' },
    '0,0,100': { background: '220 60% 97%', foreground: '240 15% 2%', primary: '220 75% 60%', accent: '200 85% 55%' },
    '0,0,0': { background: '0 0% 90%', foreground: '0 0% 20%', primary: '0 0% 50%', accent: '0 0% 35%' },
};

const visionPresets: { [key in VisionPreset]: { l: number; m: number; s: number } } = {
  normal: { l: 100, m: 100, s: 100 },
  protanopia: { l: 0, m: 100, s: 100 },
  deuteranopia: { l: 100, m: 0, s: 100 },
  tritanopia: { l: 100, m: 100, s: 0 },
  custom: { l: 100, m: 100, s: 100 },
};

const defaultImage = "https://placehold.co/600x400.png";

export function ConeSimulator() {
  const [coneLevels, setConeLevels] = useState<{ [key in ConeType]: number }>({ l: 100, m: 100, s: 100 });
  const [visionType, setVisionType] = useState('Visão Normal (Tricromacia)');
  const [filterClass, setFilterClass] = useState('');
  const [showTutorial, setShowTutorial] = useState(false);
  const [tutorialStep, setTutorialStep] = useState(0);
  const [activePreset, setActivePreset] = useState<VisionPreset>('normal');
  const [uploadedImage, setUploadedImage] = useState<string>(defaultImage);
  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const firstVisit = localStorage.getItem('hasVisitedConeSimulator');
    if (!firstVisit) {
      setShowTutorial(true);
      localStorage.setItem('hasVisitedConeSimulator', 'true');
    }
  }, []);

  const handleSliderChange = (id: ConeType, value: number[]) => {
    setConeLevels(prev => ({ ...prev, [id]: value[0] }));
    setActivePreset('custom'); 
  };

  const handleButtonClick = (id: ConeType, direction: 'increase' | 'decrease') => {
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
    setActivePreset('custom');
  };

  const handlePresetClick = (preset: VisionPreset) => {
    if (preset !== 'custom') {
      setConeLevels(visionPresets[preset]);
      setActivePreset(preset);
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

  useEffect(() => {
    const { l, m, s } = coneLevels;
    const key = `${l},${m},${s}`;
    
    setVisionType(visionTypes[key] || 'Combinação personalizada');
    
    // Determine filter class based on preset or levels
    if (activePreset === 'protanopia' || (l === 0 && m === 100 && s === 100)) {
        setFilterClass('filter-protanopia');
    } else if (activePreset === 'deuteranopia' || (l === 100 && m === 0 && s === 100)) {
        setFilterClass('filter-deuteranopia');
    } else if (activePreset === 'tritanopia' || (l === 100 && m === 100 && s === 0)) {
        setFilterClass('filter-tritanopia');
    } else if (l === 0 && m === 0 && s === 0) {
        setFilterClass('filter-achromatopsia');
    } else {
        setFilterClass('');
    }

    const themeKey = (activePreset !== 'custom' && activePreset !== 'normal') 
        ? `${visionPresets[activePreset].l},${visionPresets[activePreset].m},${visionPresets[activePreset].s}`
        : key;

    const theme = colorThemes[themeKey] || {
        background: '195 53% 96%',
        foreground: '220 13% 20%',
        primary: `hsl(206, ${60 * (l / 120 + 0.2)}%, ${85 * (m / 150 + 0.4)}%)`,
        accent: `hsl(271, ${25 * (s / 120 + 0.2)}%, ${82* (s / 150 + 0.4)}%)`
    };

    if (typeof window !== 'undefined') {
        document.documentElement.style.setProperty('--background', theme.background);
        document.documentElement.style.setProperty('--foreground', theme.foreground);
        document.documentElement.style.setProperty('--primary', theme.primary);
        document.documentElement.style.setProperty('--accent', theme.accent);
    }

  }, [coneLevels, activePreset]);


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

  const tutorialContent = [
    {
      title: "Bem-vindo ao Simulador!",
      description: "Esta é a sua janela para o mundo da percepção de cores. Vamos explorar como funciona.",
      target: null
    },
    {
      title: "Controle os Cones",
      description: "Use estes sliders para ajustar a sensibilidade dos cones L (vermelho), M (verde) e S (azul). Veja como a imagem e as cores do site mudam em tempo real!",
      target: ".sliders-card"
    },
    {
      title: "Veja a Simulação",
      description: "Aqui você vê a imagem original e a versão simulada lado a lado. A legenda informa o tipo de visão que você está experienciando. Pronto para explorar?",
      target: ".image-panels"
    }
  ];

  return (
    <section id="simulador" className="w-full py-12 md:py-24 lg:py-32 bg-background transition-colors duration-500">
       <svg width="0" height="0" className="absolute">
        <defs>
          <filter id="protanopia">
            <feColorMatrix type="matrix" values="0.567, 0.433, 0, 0, 0, 0.558, 0.442, 0, 0, 0, 0, 0.242, 0.758, 0, 0, 0, 0, 0, 1, 0" />
          </filter>
          <filter id="deuteranopia">
            <feColorMatrix type="matrix" values="0.625, 0.375, 0, 0, 0, 0.7, 0.3, 0, 0, 0, 0, 0.3, 0.7, 0, 0, 0, 0, 0, 1, 0" />
          </filter>
          <filter id="tritanopia">
            <feColorMatrix type="matrix" values="0.95, 0.05, 0, 0, 0, 0, 0.433, 0.567, 0, 0, 0, 0.475, 0.525, 0, 0, 0, 0, 0, 1, 0" />
          </filter>
        </defs>
      </svg>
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
              Clique nos botões para simular os tipos mais comuns de daltonismo, use os sliders para uma simulação personalizada ou envie sua própria imagem.
            </p>
          </div>
            <div className="flex flex-wrap justify-center gap-2 mt-4">
              <Button onClick={() => handlePresetClick('normal')} variant={activePreset === 'normal' ? 'default' : 'outline'}>Visão Normal</Button>
              <Button onClick={() => handlePresetClick('protanopia')} variant={activePreset === 'protanopia' ? 'default' : 'outline'}>Protanopia</Button>
              <Button onClick={() => handlePresetClick('deuteranopia')} variant={activePreset === 'deuteranopia' ? 'default' : 'outline'}>Deuteranopia</Button>
              <Button onClick={() => handlePresetClick('tritanopia')} variant={activePreset === 'tritanopia' ? 'default' : 'outline'}>Tritanopia</Button>
               <input
                type="file"
                ref={fileInputRef}
                onChange={handleImageUpload}
                className="hidden"
                accept="image/png, image/jpeg, image/webp"
              />
              <Button onClick={() => fileInputRef.current?.click()} variant="outline">
                <Upload className="mr-2 h-4 w-4" />
                Enviar Imagem
              </Button>
            </div>
        </div>
        <div className="mx-auto mt-12 grid max-w-6xl gap-8 lg:grid-cols-2 image-panels">
            <div className="relative flex flex-col items-center justify-center overflow-hidden rounded-xl">
                 <Image
                    src={uploadedImage}
                    alt="Paisagem colorida original"
                    data-ai-hint="colorful landscape"
                    width={600}
                    height={400}
                    className="h-auto w-full rounded-md object-cover"
                  />
                <div className="mt-4 w-full text-center">
                    <p className="text-sm text-muted-foreground">Original (Visão Comum)</p>
                </div>
            </div>

            <div className="relative flex flex-col items-center justify-center overflow-hidden rounded-xl">
                 <Image
                    src={uploadedImage}
                    alt="Paisagem colorida simulada"
                    data-ai-hint="colorful landscape"
                    width={600}
                    height={400}
                    className={cn(
                        "h-auto w-full rounded-md object-cover transition-all duration-500",
                        filterClass
                    )}
                  />
                <div className="mt-4 w-full text-center">
                     <p className="text-sm text-muted-foreground">Simulada: <span className="font-bold text-primary">{visionType}</span></p>
                </div>
            </div>
        </div>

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
      </div>
    </section>
  );
}

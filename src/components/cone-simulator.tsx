
"use client";

import { useState, useEffect } from 'react';
import { Slider } from "@/components/ui/slider";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip";
import { ConeIcon } from "@/components/icons/cone";
import Image from 'next/image';

type ConeType = 's' | 'm' | 'l';

interface Cone {
  id: ConeType;
  name: string;
  sensitivity: string;
  color: string;
  description: string;
}

const initialCones: Cone[] = [
  { id: 'l', name: 'L-Cones', sensitivity: '(long)', color: 'hsl(0, 100%, 50%)', description: 'Sensíveis ao vermelho' },
  { id: 'm', name: 'M-Cones', sensitivity: '(medium)', color: 'hsl(120, 100%, 50%)', description: 'Sensíveis ao verde' },
  { id: 's', name: 'S-Cones', sensitivity: '(short)', color: 'hsl(240, 100%, 50%)', description: 'Sensíveis ao azul' },
];

const colorThemes: { [key: string]: { [key: string]: string } } = {
  // l, m, s
  "1-1-1": { // Normal
    "--background": "200 56% 94%", "--foreground": "224 71% 4%", "--primary": "201 58% 48%", "--accent": "276 27% 79%",
  },
  "1-1-0.5": { // Tritanomalia
    "--background": "200 50% 92%", "--foreground": "220 60% 10%", "--primary": "195 55% 45%", "--accent": "300 20% 75%",
  },
  "1-1-0": { // Tritanopia
    "--background": "180 5% 90%", "--foreground": "180 5% 10%", "--primary": "180 10% 40%", "--accent": "0 0% 70%",
  },
  "1-0.5-1": { // Deuteranomalia
    "--background": "210 40% 94%", "--foreground": "220 50% 8%", "--primary": "210 50% 50%", "--accent": "20 80% 80%",
  },
  "1-0-1": { // Deuteranopia
    "--background": "30 20% 92%", "--foreground": "30 30% 10%", "--primary": "30 50% 50%", "--accent": "45 80% 80%",
  },
  "0.5-1-1": { // Protanomalia
    "--background": "190 40% 93%", "--foreground": "210 40% 10%", "--primary": "190 50% 48%", "--accent": "290 50% 85%",
  },
  "0-1-1": { // Protanopia
    "--background": "180 20% 91%", "--foreground": "180 30% 9%", "--primary": "180 40% 46%", "--accent": "240 50% 88%",
  },
  "0-0-0": { // Acromatopsia
    "--background": "0 0% 95%", "--foreground": "0 0% 5%", "--primary": "0 0% 50%", "--accent": "0 0% 80%",
  },
  // Default/fallback themes for combined conditions
  "default": {
    "--background": "210 20% 93%", "--foreground": "210 20% 15%", "--primary": "210 25% 55%", "--accent": "210 15% 80%",
  }
};


export function ConeSimulator() {
  const [coneLevels, setConeLevels] = useState<{ [key in ConeType]: number }>({
    l: 100,
    m: 100,
    s: 100,
  });
  const [visionType, setVisionType] = useState('Visão Normal (Tricromacia)');


  const handleSliderChange = (id: ConeType, value: number[]) => {
    setConeLevels(prev => ({ ...prev, [id]: value[0] }));
  };
  
  const getVisionTypeAndTheme = (l: number, m: number, s: number) => {
    const lKey = l === 1 ? '1' : l === 0.5 ? '0.5' : '0';
    const mKey = m === 1 ? '1' : m === 0.5 ? '0.5' : '0';
    const sKey = s === 1 ? '1' : s === 0.5 ? '0.5' : '0';
    const key = `${lKey}-${mKey}-${sKey}`;
    
    const types: {[key: string]: string} = {
        "1-1-1": "Visão Normal (Tricromacia)",
        "1-1-0.5": "Tritanomalia (azul enfraquecido)",
        "1-1-0": "Tritanopia (sem azul)",
        "1-0.5-1": "Deuteranomalia (verde fraco)",
        "1-0.5-0.5": "Deuteranomalia + Tritanomalia leve",
        "1-0.5-0": "Deuteranomalia + Tritanopia",
        "1-0-1": "Deuteranopia (sem verde)",
        "1-0-0.5": "Deuteranopia + Tritanomalia",
        "1-0-0": "Deuteranopia + Tritanopia",
        "0.5-1-1": "Protanomalia (vermelho fraco)",
        "0.5-1-0.5": "Protanomalia + Tritanomalia",
        "0.5-1-0": "Protanomalia + Tritanopia",
        "0.5-0.5-1": "Tricromacia fraca",
        "0.5-0.5-0.5": "Anomalia tricromática grave",
        "0.5-0.5-0": "Anomalia dicromática complexa",
        "0.5-0-1": "Protanomalia + Deuteranopia",
        "0.5-0-0.5": "Protanomalia + Deuteranopia + Tritanomalia",
        "0.5-0-0": "Protanomalia + Deuteranopia + Tritanopia",
        "0-1-1": "Protanopia (sem vermelho)",
        "0-1-0.5": "Protanopia + Tritanomalia",
        "0-1-0": "Protanopia + Tritanopia",
        "0-0.5-1": "Protanopia + Deuteranomalia",
        "0-0.5-0.5": "Protanopia + Deuteranomalia + Tritanomalia",
        "0-0.5-0": "Protanopia + Deuteranomalia + Tritanopia",
        "0-0-1": "Dicromacia azul-verde",
        "0-0-0.5": "Apenas azul fraco",
        "0-0-0": "Monocromacia (Acromatopsia)",
    };

    const themeKey = (colorThemes[key] ? key : Object.keys(colorThemes).find(k => k === `${lKey}-${mKey}-1` || k === `${lKey}-1-${sKey}` || k === `1-${mKey}-${sKey}`) || 'default');
    
    return {
        type: types[key] || 'Combinação não listada',
        theme: colorThemes[themeKey] || colorThemes["default"]
    };
  };

  useEffect(() => {
    const l = coneLevels.l / 100;
    const m = coneLevels.m / 100;
    const s = coneLevels.s / 100;

    const { type, theme } = getVisionTypeAndTheme(l, m, s);
    setVisionType(type);

    const root = document.documentElement;
    if (root) {
        Object.entries(theme).forEach(([key, value]) => {
            root.style.setProperty(key, value);
        });
    }

  }, [coneLevels]);


  const getOpacity = (level: number) => {
    if (level === 0) return 0.1;
    if (level === 50) return 0.5;
    return 1;
  };

  return (
    <section className="w-full bg-muted py-12 md:py-24 lg:py-32 transition-colors duration-500">
      <div className="container px-4 md:px-6">
        <div className="mx-auto flex max-w-5xl flex-col items-center justify-center space-y-4 text-center">
          <div className="space-y-2">
            <h2 className="font-headline text-3xl font-bold tracking-tighter sm:text-5xl">Simulador Interativo de Cones</h2>
            <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
              Ajuste a sensibilidade dos três tipos de células cone em seus olhos para simular diferentes formas de visão de cores. Veja como o mundo se parece com diferentes níveis de percepção de vermelho, verde e azul.
            </p>
          </div>
        </div>
        <div className="mx-auto mt-12 grid max-w-5xl gap-8 lg:grid-cols-2">
            <div className="relative flex flex-col items-center justify-center overflow-hidden rounded-xl bg-card p-4 shadow-lg">
                 <Image 
                    src="https://placehold.co/600x400.png" 
                    alt="Colorful landscape" 
                    data-ai-hint="colorful landscape" 
                    width={600}
                    height={400}
                    className="h-auto w-full rounded-md object-cover transition-all duration-500"
                  />
                  <div className="mt-4 rounded-md bg-background/80 px-4 py-2 text-center shadow-inner">
                    <p className="font-headline text-lg font-bold">Tipo Visual Provável:</p>
                    <p className="text-primary">{visionType}</p>
                  </div>
            </div>

            <div className="flex flex-col justify-center space-y-8">
            {initialCones.map((cone) => (
              <div key={cone.id} className="grid gap-3">
                <TooltipProvider>
                  <Tooltip>
                    <TooltipTrigger asChild>
                      <div className="flex cursor-help items-center gap-3">
                        <ConeIcon
                          className="h-10 w-10 shrink-0"
                          style={{ color: cone.color, opacity: getOpacity(coneLevels[cone.id]) }}
                        />
                        <div className="text-left">
                          <p className="font-bold">{cone.name} <span className="text-sm font-normal text-muted-foreground">{cone.sensitivity}</span></p>
                          <p className="text-sm text-muted-foreground">{cone.description}</p>
                        </div>
                      </div>
                    </TooltipTrigger>
                    <TooltipContent>
                      <p>{cone.name} são responsáveis pela percepção da cor {cone.description.toLowerCase().replace('sensíveis ao ', '')}.</p>
                    </TooltipContent>
                  </Tooltip>
                </TooltipProvider>

                <div className="flex items-center gap-4">
                  <Slider
                      value={[coneLevels[cone.id]]}
                      onValueChange={(val) => handleSliderChange(cone.id, val)}
                      step={50}
                      max={100}
                      min={0}
                      className="w-full"
                      aria-label={`${cone.name} sensitivity`}
                  />
                  <span className="w-12 text-right font-mono text-lg font-bold tabular-nums text-foreground">{(coneLevels[cone.id] / 100).toLocaleString(undefined, { minimumFractionDigits: 1, maximumFractionDigits: 1 })}</span>
                </div>
              </div>
            ))}
            </div>
        </div>
      </div>
    </section>
  );
}

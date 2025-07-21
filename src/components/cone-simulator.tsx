"use client";

import { useState } from 'react';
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

export function ConeSimulator() {
  const [coneLevels, setConeLevels] = useState<{ [key in ConeType]: number }>({
    l: 100,
    m: 100,
    s: 100,
  });

  const handleSliderChange = (id: ConeType, value: number[]) => {
    setConeLevels(prev => ({ ...prev, [id]: value[0] }));
  };

  const getOpacity = (level: number) => {
    if (level === 0) return 0.1;
    if (level === 50) return 0.5;
    return 1;
  };

  const getImageStyle = () => {
    const l = coneLevels.l / 100;
    const m = coneLevels.m / 100;
    const s = coneLevels.s / 100;
    
    // This is a very simplified simulation. Real color blindness simulation is more complex.
    const grayscale = 1 - Math.max(l, m, s) * 0.8;
    
    return { filter: `grayscale(${grayscale})` };
  };

  return (
    <section className="w-full bg-muted py-12 md:py-24 lg:py-32">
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
            <div className="relative overflow-hidden rounded-xl shadow-lg">
                 <Image 
                    src="https://placehold.co/600x400.png" 
                    alt="Colorful landscape" 
                    data-ai-hint="colorful landscape" 
                    width={600}
                    height={400}
                    className="h-full w-full object-cover transition-all duration-300" 
                    style={getImageStyle()} 
                  />
            </div>

            <div className="flex flex-col justify-center space-y-6">
            {initialCones.map((cone) => (
                <TooltipProvider key={cone.id}>
                <Tooltip>
                    <div className="grid grid-cols-[auto,1fr,auto] items-center gap-4">
                        <TooltipTrigger asChild>
                            <div className="flex items-center gap-3 cursor-help">
                                <ConeIcon
                                    className="h-10 w-10 shrink-0"
                                    style={{ color: cone.color, opacity: getOpacity(coneLevels[cone.id]) }}
                                />
                                <div className="text-left">
                                    <p className="font-bold">{cone.name} <span className="font-normal text-sm text-muted-foreground">{cone.sensitivity}</span></p>
                                    <p className="text-sm text-muted-foreground">{cone.description}</p>
                                </div>
                            </div>
                        </TooltipTrigger>
                        <Slider
                            value={[coneLevels[cone.id]]}
                            onValueChange={(val) => handleSliderChange(cone.id, val)}
                            step={50}
                            max={100}
                            min={0}
                            className="w-full"
                            aria-label={`${cone.name} sensitivity`}
                        />
                        <span className="w-12 text-right font-mono text-lg">{coneLevels[cone.id]}%</span>
                    </div>
                    <TooltipContent>
                        <p>{cone.name} são responsáveis pela percepção da cor {cone.description.toLowerCase().replace('sensíveis ao ', '')}.</p>
                    </TooltipContent>
                </Tooltip>
                </TooltipProvider>
            ))}
            </div>
        </div>
      </div>
    </section>
  );
}

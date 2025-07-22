
"use client";

import { useState, useEffect } from 'react';
import { Slider } from "@/components/ui/slider";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip";
import { ConeIcon } from "@/components/icons/cone";
import Image from 'next/image';
import { Card, CardContent } from './ui/card';

type ConeType = 's' | 'm' | 'l';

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

  useEffect(() => {
    // A lógica de mudança de tema será adicionada aqui
  }, [coneLevels]);


  const getOpacity = (level: number) => {
    if (level === 0) return 0.2;
    if (level === 50) return 0.6;
    return 1;
  };

  return (
    <section id="simulador" className="w-full py-12 md:py-24 lg:py-32 bg-background">
      <div className="container px-4 md:px-6">
        <div className="mx-auto flex max-w-5xl flex-col items-center justify-center space-y-4 text-center">
          <div className="space-y-2">
            <h2 className="font-headline text-3xl font-bold tracking-tighter text-accent sm:text-5xl">Como funciona sua percepção?</h2>
            <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
              Use os sliders para simular diferentes tipos de daltonismo e veja como a percepção das cores muda.
            </p>
          </div>
        </div>
        <div className="mx-auto mt-12 grid max-w-6xl gap-8 lg:grid-cols-2">
            <div className="relative flex flex-col items-center justify-center overflow-hidden rounded-xl">
                 <Image
                    src="https://placehold.co/600x400.png"
                    alt="Paisagem colorida original"
                    data-ai-hint="colorful landscape"
                    width={600}
                    height={400}
                    className="h-auto w-full rounded-md object-cover transition-all duration-500"
                  />
                <div className="mt-4 w-full text-center">
                    <p className="text-sm text-muted-foreground">Original (Visão Comum)</p>
                </div>
            </div>

            <div className="relative flex flex-col items-center justify-center overflow-hidden rounded-xl">
                 <Image
                    src="https://placehold.co/600x400.png"
                    alt="Paisagem colorida simulada"
                    data-ai-hint="colorful landscape"
                    width={600}
                    height={400}
                    className="h-auto w-full rounded-md object-cover transition-all duration-500"
                  />
                <div className="mt-4 w-full text-center">
                     <p className="text-sm text-muted-foreground">Simulada: <span className="font-bold text-primary">{visionType}</span></p>
                </div>
            </div>
        </div>

        <Card className="mt-12 max-w-6xl mx-auto bg-card/50">
            <CardContent className="p-6">
                <div className="grid gap-8">
                {initialCones.map((cone) => (
                  <div key={cone.id} className="grid gap-3">
                    <TooltipProvider>
                      <Tooltip>
                        <TooltipTrigger asChild>
                          <div className="flex cursor-help items-center gap-4">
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
                          <p>{cone.name} são responsáveis pela percepção da cor {cone.sensitivity.replace(/[()]/g, '')}.</p>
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
                      <span className="w-12 text-right font-mono text-lg font-bold tabular-nums text-foreground">
                        {(coneLevels[cone.id] / 100).toLocaleString('en-US', { minimumFractionDigits: 1, maximumFractionDigits: 1 })}
                      </span>
                    </div>
                  </div>
                ))}
                </div>
            </CardContent>
        </Card>
      </div>
    </section>
  );
}

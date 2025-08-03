
"use client";

import { useState } from 'react';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogTrigger } from "@/components/ui/dialog";
import Image from "next/image";
import { visionTypesData } from '@/lib/data/vision-types';
import type { VisionTypeData } from '@/lib/types/vision-types';
import { VisionTypeDetails } from './vision-type-details';

export function Introduction() {
    const [selectedVisionType, setSelectedVisionType] = useState<VisionTypeData | null>(null);

    return (
        <section id="inicio" className="w-full py-12 md:py-24 lg:py-32 relative z-10">
            <div className="container px-4 md:px-6">
                <div className="mx-auto flex max-w-5xl flex-col items-center justify-center space-y-4 text-center mb-12">
                    <h1 className="font-headline text-4xl font-bold tracking-tighter text-foreground sm:text-5xl xl:text-6xl/none">
                        O que é a <span className="text-accent">Visão de Cores?</span>
                    </h1>
                    <p className="max-w-[700px] text-muted-foreground md:text-xl">
                        Explore o fascinante mundo da <strong className="font-semibold text-foreground">percepção cromática</strong>. Entenda como nossos olhos e cérebro decodificam a luz em um espectro de cores vibrantes e como isso pode variar de pessoa para pessoa.
                    </p>
                </div>

                <Dialog>
                    <div className="mx-auto grid max-w-5xl gap-6 sm:grid-cols-2 md:grid-cols-4">
                        {visionTypesData.map((visionType) => (
                             <DialogTrigger key={visionType.id} asChild onClick={() => setSelectedVisionType(visionType)}>
                                <Card className="flex flex-col cursor-pointer transform transition-transform duration-300 hover:shadow-lg hover:-translate-y-1">
                                    <CardHeader>
                                        <Image
                                            src={visionType.image}
                                            alt={visionType.name}
                                            data-ai-hint={visionType.dataAiHint}
                                            width={500}
                                            height={300}
                                            className="rounded-t-lg object-cover aspect-video"
                                        />
                                        <CardTitle className="pt-4">{visionType.name}</CardTitle>
                                    </CardHeader>
                                    <CardContent className="flex-grow">
                                        <p className="text-sm text-muted-foreground">{visionType.summary}</p>
                                    </CardContent>
                                    <CardFooter>
                                        <Button variant="link" className="p-0">Saiba Mais &rarr;</Button>
                                    </CardFooter>
                                </Card>
                            </DialogTrigger>
                        ))}
                    </div>
                     {selectedVisionType && (
                        <DialogContent className="max-w-4xl h-[90vh] flex flex-col">
                           <VisionTypeDetails details={selectedVisionType.details} visionTypeId={selectedVisionType.id} />
                        </DialogContent>
                    )}
                </Dialog>
            </div>
        </section>
    );
}

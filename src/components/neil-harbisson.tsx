
"use client";

import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Button } from "./ui/button";
import { useState, useEffect, useRef } from 'react';
import { ArrowLeft, ArrowRight } from "lucide-react";

const timelineEvents = [
    {
        year: "1984",
        title: "Nascimento",
        description: "Nasceu com acromatopsia, uma condição que o faz ver o mundo em tons de cinza.",
        image: "https://placehold.co/400x300/777/ddd?text=Bebê+em+tons+de+cinza",
        dataAiHint: "grayscale baby photo"
    },
    {
        year: "2004",
        title: "O Eyeborg",
        description: "Desenvolveu o 'Eyeborg', um dispositivo que converte cores em frequências sonoras audíveis, permitindo-lhe 'ouvir' as cores.",
        image: "https://placehold.co/400x300/333/eee?text=Protótipo+Eyeborg",
        dataAiHint: "early cyborg prototype"
    },
    {
        year: "2010",
        title: "Fundação Cyborg",
        description: "Co-fundou a Cyborg Foundation, uma organização que ajuda humanos a se tornarem ciborgues e defende os direitos dos ciborgues.",
        image: "https://placehold.co/400x300/1c2d3a/e8eaed?text=Logo+Cyborg+Foundation",
        dataAiHint: "cyborg foundation logo"
    },
    {
        year: "2012",
        title: "Reconhecimento Oficial",
        description: "O governo do Reino Unido o reconheceu oficialmente como um ciborgue, permitindo que ele aparecesse em sua foto de passaporte com o Eyeborg.",
        image: "https://placehold.co/400x300/d0d7de/1c2d3a?text=Passaporte+com+Eyeborg",
        dataAiHint: "passport photo with eyeborg"
    },
    {
        year: "Hoje",
        title: "Arte Sonora e Percepção Estendida",
        description: "Cria 'retratos sonoros' e 'concertos de cores', e seu dispositivo agora pode detectar cores infravermelhas e ultravioletas, invisíveis ao olho humano.",
        image: "data:image/png;base64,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",
        dataAiHint: "sound waves art"
    }
];

export function NeilHarbisson() {
    const [currentIndex, setCurrentIndex] = useState(0);
    const [isPaused, setIsPaused] = useState(false);
    const intervalRef = useRef<NodeJS.Timeout | null>(null);

    const goToPrevious = () => {
        const isFirstSlide = currentIndex === 0;
        const newIndex = isFirstSlide ? timelineEvents.length - 1 : currentIndex - 1;
        setCurrentIndex(newIndex);
    };

    const goToNext = () => {
        const isLastSlide = currentIndex === timelineEvents.length - 1;
        const newIndex = isLastSlide ? 0 : currentIndex + 1;
        setCurrentIndex(newIndex);
    };

    const startAutoPlay = () => {
        intervalRef.current = setInterval(() => {
            goToNext();
        }, 2000);
    };

    const stopAutoPlay = () => {
        if (intervalRef.current) {
            clearInterval(intervalRef.current);
        }
    };

    useEffect(() => {
        if (!isPaused) {
            startAutoPlay();
        } else {
            stopAutoPlay();
        }
        return () => stopAutoPlay();
    }, [isPaused, currentIndex]);


    return (
        <section id="neil" className="w-full py-12 md:py-24 lg:py-32 bg-secondary/50">
            <div className="container px-4 md:px-6">
                <div className="mx-auto flex max-w-5xl flex-col items-center justify-center space-y-4 text-center mb-12">
                    <h2 className="font-headline text-3xl font-bold tracking-tighter text-accent sm:text-5xl">Neil Harbisson: "Ver com os ouvidos"</h2>
                    <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
                        Conheça o primeiro ciborgue reconhecido do mundo, que usa um sensor implantado para "ouvir" as cores.
                    </p>
                </div>
                
                <div 
                    className="relative mx-auto max-w-4xl"
                    onMouseEnter={() => setIsPaused(true)}
                    onMouseLeave={() => setIsPaused(false)}
                >
                    <div className="overflow-hidden relative h-[450px]">
                        {timelineEvents.map((event, index) => (
                             <div key={index} className={`absolute w-full h-full transition-opacity duration-700 ease-in-out ${index === currentIndex ? 'opacity-100' : 'opacity-0'}`}>
                                <Card className="w-full h-full flex flex-col md:flex-row items-center overflow-hidden">
                                    <div className="md:w-1/2 h-full">
                                         <img src={event.image} alt={event.title} data-ai-hint={event.dataAiHint} className="object-cover w-full h-full" />
                                    </div>
                                    <div className="md:w-1/2 p-6 flex flex-col justify-center">
                                        <CardHeader>
                                            <p className="text-sm font-bold text-accent">{event.year}</p>
                                            <CardTitle className="text-2xl">{event.title}</CardTitle>
                                        </CardHeader>
                                        <CardContent>
                                            <p className="text-muted-foreground">{event.description}</p>
                                        </CardContent>
                                    </div>
                                </Card>
                            </div>
                        ))}
                    </div>
                     <div className="absolute top-1/2 -translate-y-1/2 w-full flex justify-between px-2">
                        <Button variant="outline" size="icon" onClick={goToPrevious}>
                            <ArrowLeft className="h-4 w-4" />
                        </Button>
                        <Button variant="outline" size="icon" onClick={goToNext}>
                            <ArrowRight className="h-4 w-4" />
                        </Button>
                    </div>
                     <div className="flex justify-center mt-4 space-x-2">
                        {timelineEvents.map((_, index) => (
                            <button
                                key={index}
                                onClick={() => setCurrentIndex(index)}
                                className={`h-2 w-2 rounded-full transition-colors ${currentIndex === index ? 'bg-accent' : 'bg-muted'}`}
                                aria-label={`Go to slide ${index + 1}`}
                            />
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}

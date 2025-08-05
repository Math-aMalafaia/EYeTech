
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
        image: "https://i.ibb.co/2vVzZzB/Beb-rec-m-nascido-em-preto-e-branco-com-olhos-expressivos.png",
        dataAiHint: "grayscale baby photo"
    },
    {
        year: "2004",
        title: "O Eyeborg",
        description: "Desenvolveu o 'Eyeborg', um dispositivo que converte cores em frequências sonoras audíveis, permitindo-lhe 'ouvir' as cores.",
        image: "https://i.ibb.co/8YjGz53/Prot-tipo-inicial-de-um-dispositivo-cibern-tico-antigo.png",
        dataAiHint: "early cyborg prototype"
    },
    {
        year: "2010",
        title: "Fundação Cyborg",
        description: "Co-fundou a Cyborg Foundation, uma organização que ajuda humanos a se tornarem ciborgues e defende os direitos dos ciborgues.",
        image: "https://i.ibb.co/1Mj6Tq2/Logo-da-Funda-o-Cyborg-com-design-futurista.png",
        dataAiHint: "cyborg foundation logo"
    },
    {
        year: "2012",
        title: "Reconhecimento Oficial",
        description: "O governo do Reino Unido o reconheceu oficialmente como um ciborgue, permitindo que ele aparecesse em sua foto de passaporte com o Eyeborg.",
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTkLjfnf1MIkJxhIGZQi3Ize4GZKbGK7iZRYg&s",
        dataAiHint: "neil harbisson official"
    },
    {
        year: "Hoje",
        title: "Arte Sonora e Percepção Estendida",
        description: "Cria 'retratos sonoros' e 'concertos de cores', e seu dispositivo agora pode detectar cores infravermelhas e ultravioletas, invisíveis ao olho humano.",
        image: "https://i.ibb.co/LzKKkG12/download.jpg",
        dataAiHint: "retina photoreceptors"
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
        stopAutoPlay(); 
        intervalRef.current = setInterval(() => {
            goToNext();
        }, 5000); 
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
    // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [isPaused, currentIndex]);


    return (
        <section id="neil" className="w-full py-12 md:py-24 lg:py-32 bg-secondary/50">
            <div className="container px-4 md:px-6">
                <div className="mx-auto flex max-w-5xl flex-col items-center justify-center space-y-4 text-center mb-12">
                    <h2 className="font-headline text-3xl font-bold tracking-tighter text-accent sm:text-5xl">Neil Harbisson: "Ouvindo" as Cores</h2>
                    <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
                        Conheça o <strong className="font-semibold text-foreground">primeiro ciborgue reconhecido do mundo</strong>, que usa um sensor implantado para "ouvir" as cores que não pode ver.
                    </p>
                </div>
                
                <div 
                    className="relative mx-auto max-w-4xl"
                    onMouseEnter={() => setIsPaused(true)}
                    onMouseLeave={() => setIsPaused(false)}
                >
                    <div className="overflow-hidden relative h-[450px] rounded-lg shadow-lg">
                        {timelineEvents.map((event, index) => (
                             <div 
                                key={index} 
                                className="absolute w-full h-full transition-all duration-700 ease-in-out-custom"
                                style={{
                                    transform: `translateX(${(index - currentIndex) * 100}%)`,
                                    opacity: index === currentIndex ? 1 : 0,
                                }}
                            >
                                <Card className="w-full h-full flex flex-col md:flex-row items-center overflow-hidden border-0">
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
                     <div className="absolute z-10 top-1/2 -translate-y-1/2 w-full flex justify-between px-2 pointer-events-none">
                        <Button 
                            variant="outline" 
                            size="icon" 
                            onClick={goToPrevious} 
                            className="rounded-full bg-background/40 hover:bg-black/20 text-foreground/80 hover:text-foreground shadow-md h-10 w-10 border-border/70 hover:border-border transition-all pointer-events-auto"
                        >
                            <ArrowLeft className="h-6 w-6" />
                        </Button>
                        <Button 
                            variant="outline" 
                            size="icon" 
                            onClick={goToNext} 
                            className="rounded-full bg-background/40 hover:bg-black/20 text-foreground/80 hover:text-foreground shadow-md h-10 w-10 border-border/70 hover:border-border transition-all pointer-events-auto"
                        >
                            <ArrowRight className="h-6 w-6" />
                        </Button>
                    </div>
                     <div className="flex justify-center mt-4 space-x-2">
                        {timelineEvents.map((_, index) => (
                            <button
                                key={index}
                                onClick={() => setCurrentIndex(index)}
                                className={`h-2 w-2 rounded-full transition-all duration-300 ${currentIndex === index ? 'bg-accent w-4' : 'bg-muted/50 hover:bg-muted'}`}
                                aria-label={`Go to slide ${index + 1}`}
                            />
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}

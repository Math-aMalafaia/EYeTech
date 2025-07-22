
import { Button } from "./ui/button";
import { MoveDown } from 'lucide-react';

export function Introduction() {
  return (
    <section id="inicio" className="w-full py-24 md:py-32 lg:py-40 xl:py-48 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-background via-background/80 to-transparent z-0"></div>
        <div className="container px-4 md:px-6 relative z-10">
            <div className="grid gap-6 lg:grid-cols-[1fr_400px] lg:gap-12 xl:grid-cols-[1fr_600px]">
                <div className="flex flex-col justify-center space-y-4">
                    <div className="space-y-2">
                        <h1 className="font-headline text-4xl font-bold tracking-tighter text-white sm:text-5xl xl:text-7xl/none">
                            O que é a visão de cores?
                        </h1>
                        <p className="max-w-[600px] text-muted-foreground md:text-xl">
                            Explore o fascinante mundo da percepção cromática. Entenda como nossos olhos, especialmente as células chamadas <span className="text-accent font-semibold">cones</span>, decodificam a luz em um espectro de cores vibrantes como <span className="text-destructive font-semibold">vermelho</span>, <span className="text-green-500 font-semibold">verde</span> e <span className="text-blue-500 font-semibold">azul</span>.
                        </p>
                    </div>
                    <div className="flex flex-col gap-2 min-[400px]:flex-row">
                        <a href="#simulador">
                            <Button size="lg" variant="default" className="bg-accent hover:bg-accent/90 text-accent-foreground">
                                Testar Percepção de Cores
                                <MoveDown className="ml-2 h-5 w-5" />
                            </Button>
                        </a>
                    </div>
                </div>
                 <div className="hidden lg:block">
                    {/* Placeholder for animated eye illustration */}
                    <img src="https://placehold.co/600x400/1e1e2e/d1d5db?text=Olho+Animado" alt="Ilustração de olho" className="mx-auto aspect-video overflow-hidden rounded-xl object-cover" data-ai-hint="animated eye illustration" />
                 </div>
            </div>
        </div>
    </section>
  );
}

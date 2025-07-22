
import { Button } from "./ui/button";
import { Share2, BrainCircuit, TestTube } from 'lucide-react';

export function Share() {
    return (
        <section id="compartilhe" className="w-full py-12 md:py-24 lg:py-32">
            <div className="container px-4 md:px-6">
                <div className="mx-auto flex max-w-3xl flex-col items-center justify-center space-y-6 text-center">
                    <h2 className="font-headline text-3xl font-bold tracking-tighter text-accent sm:text-5xl">Compartilhe, Teste e Reflita</h2>
                    <p className="text-muted-foreground md:text-xl/relaxed">
                        A conscientização é o primeiro passo para um mundo mais inclusivo.
                    </p>
                    <div className="flex flex-col sm:flex-row gap-4 mt-6">
                        <Button size="lg" variant="outline">
                            <Share2 className="mr-2 h-5 w-5" />
                            Compartilhar Simulação
                        </Button>
                         <Button size="lg" variant="outline">
                            <BrainCircuit className="mr-2 h-5 w-5" />
                            Quiz de Percepção
                        </Button>
                         <Button size="lg" variant="outline" asChild>
                           <a href="https://www.colorlitelens.com/ishihara-test" target="_blank" rel="noopener noreferrer">
                             <TestTube className="mr-2 h-5 w-5" />
                             Teste de Ishihara
                           </a>
                        </Button>
                    </div>
                </div>
            </div>
        </section>
    );
}

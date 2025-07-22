
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";

export function NeilHarbisson() {
    return (
        <section id="neil" className="w-full py-12 md:py-24 lg:py-32 bg-background/80">
            <div className="container px-4 md:px-6">
                <div className="mx-auto flex max-w-5xl flex-col items-center justify-center space-y-4 text-center">
                    <h2 className="font-headline text-3xl font-bold tracking-tighter text-accent sm:text-5xl">Neil Harbisson: O Primeiro Ciborgue</h2>
                    <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
                        Nascido com acromatopsia, Neil Harbisson não via cores. Hoje, ele as ouve através de uma antena implantada em seu crânio.
                    </p>
                </div>
                <div className="relative mt-12">
                    {/* Interactive Timeline will go here */}
                     <div className="w-full h-96 flex items-center justify-center bg-card rounded-lg">
                        <p className="text-muted-foreground">Linha do tempo interativa em breve...</p>
                        <img src="https://placehold.co/800x400/1e1e2e/d1d5db?text=Neil+Harbisson" alt="Neil Harbisson" data-ai-hint="cyborg artist" className="rounded-md object-cover" />
                    </div>
                </div>
            </div>
        </section>
    );
}

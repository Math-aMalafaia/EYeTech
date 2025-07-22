
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";

export function NeilHarbisson() {
    return (
        <section id="neil" className="w-full py-12 md:py-24 lg:py-32 bg-background/80">
            <div className="container px-4 md:px-6">
                <div className="mx-auto flex max-w-5xl flex-col items-center justify-center space-y-4 text-center">
                    <h2 className="font-headline text-3xl font-bold tracking-tighter text-accent sm:text-5xl">Neil Harbisson: "Ver com os ouvidos"</h2>
                    <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
                        Conheça o primeiro ciborgue reconhecido do mundo, que usa um sensor implantado para "ouvir" as cores.
                    </p>
                </div>
                <div className="mx-auto mt-12 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
                    <Card>
                        <CardHeader>
                            <CardTitle>Color Concerts</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <img src="https://placehold.co/400x300.png" alt="Concerto de Cores" data-ai-hint="sound waves art" className="rounded-md" />
                            <p className="mt-4 text-sm text-muted-foreground">Neil cria performances onde o público ouve as cores de objetos e rostos.</p>
                        </CardContent>
                    </Card>
                    <Card>
                        <CardHeader>
                            <CardTitle>Retratos Sonoros</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <img src="https://placehold.co/400x300.png" alt="Retrato Sonoro" data-ai-hint="audio waveform portrait" className="rounded-md" />
                            <p className="mt-4 text-sm text-muted-foreground">Ele pinta retratos sonoros, traduzindo as cores de um rosto em uma composição musical.</p>
                        </CardContent>
                    </Card>
                    <Card>
                        <CardHeader>
                            <CardTitle>Visão Infravermelha e Ultravioleta</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <img src="https://placehold.co/400x300.png" alt="Infravermelho" data-ai-hint="infrared ultraviolet spectrum" className="rounded-md" />
                            <p className="mt-4 text-sm text-muted-foreground">Sua tecnologia permite que ele perceba cores invisíveis ao olho humano.</p>
                        </CardContent>
                    </Card>
                </div>
            </div>
        </section>
    );
}

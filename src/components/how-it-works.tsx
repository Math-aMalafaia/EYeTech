
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";

export function HowItWorks() {
  return (
    <section id="explicacao" className="w-full py-12 md:py-24 lg:py-32 bg-background/80">
      <div className="container px-4 md:px-6">
        <div className="mx-auto flex max-w-5xl flex-col items-center justify-center space-y-4 text-center">
            <h2 className="font-headline text-3xl font-bold tracking-tighter text-accent sm:text-5xl">Como o Daltonismo Funciona?</h2>
            <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
                A deficiência na visão de cores ocorre quando um ou mais tipos de cones não funcionam corretamente.
            </p>
        </div>
        <div className="mx-auto grid gap-8 md:grid-cols-2 lg:grid-cols-3 mt-12">
            <Card>
                <CardHeader>
                    <CardTitle>Retina Interativa</CardTitle>
                </CardHeader>
                <CardContent>
                    <img src="https://placehold.co/400x300/1e1e2e/d1d5db?text=Retina" alt="Retina" data-ai-hint="interactive retina diagram" className="rounded-md" />
                    <p className="mt-4 text-sm text-muted-foreground">Passe o mouse para ver os cones L, M e S em ação.</p>
                </CardContent>
            </Card>
            <Card>
                <CardHeader>
                    <CardTitle>Espectro de Luz</CardTitle>
                </CardHeader>
                <CardContent>
                    <img src="https://placehold.co/400x300/1e1e2e/d1d5db?text=Espectro" alt="Espectro de Luz" data-ai-hint="light spectrum graph" className="rounded-md" />
                    <p className="mt-4 text-sm text-muted-foreground">A sensibilidade de cada cone a diferentes comprimentos de onda.</p>
                </CardContent>
            </Card>
             <Card>
                <CardHeader>
                    <CardTitle>Fator Genético</CardTitle>
                </CardHeader>
                <CardContent>
                    <img src="https://placehold.co/400x300/1e1e2e/d1d5db?text=DNA" alt="Genética" data-ai-hint="animated DNA strand" className="rounded-md" />
                     <p className="mt-4 text-sm text-muted-foreground">A condição é mais comum em homens (8%) do que em mulheres (0.5%) devido à herança ligada ao cromossomo X.</p>
                </CardContent>
            </Card>
        </div>
      </div>
    </section>
  );
}

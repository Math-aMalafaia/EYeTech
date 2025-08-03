
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import Image from "next/image";

export function Solutions() {
  return (
    <section id="tratamentos" className="w-full py-12 md:py-24 lg:py-32">
      <div className="container px-4 md:px-6">
        <div className="mx-auto flex max-w-5xl flex-col items-center justify-center space-y-4 text-center">
            <h2 className="font-headline text-3xl font-bold tracking-tighter text-accent sm:text-5xl">Soluções e Tecnologias</h2>
            <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
                Embora não haja cura, <strong className="font-semibold text-foreground">tecnologias assistivas</strong> podem melhorar drasticamente a percepção das cores.
            </p>
        </div>
        <div className="mx-auto grid gap-8 md:grid-cols-2 lg:grid-cols-3 mt-12">
            <Card className="transform transition-transform duration-300 ease-in-out-custom hover:shadow-xl hover:-translate-y-2">
                <CardHeader>
                    <CardTitle>Óculos Especiais</CardTitle>
                </CardHeader>
                <CardContent>
                    <Image src="https://i.ibb.co/pnvXXfb/culos-modernos-com-lentes-coloridas-em-fundo-minimalista.png" alt="Óculos EnChroma" data-ai-hint="modern glasses colored lenses" className="rounded-md" width={400} height={300} />
                    <p className="mt-4 text-sm text-muted-foreground">Óculos como os da <strong className="font-semibold text-foreground">EnChroma</strong> filtram comprimentos de onda de luz para aumentar o contraste entre as cores.</p>
                </CardContent>
            </Card>
            <Card className="transform transition-transform duration-300 ease-in-out-custom hover:shadow-xl hover:-translate-y-2">
                <CardHeader>
                    <CardTitle>Aplicativos Assistivos</CardTitle>
                </CardHeader>
                <CardContent>
                    <Image src="https://i.ibb.co/G03VwMB/Interface-de-aplicativo-de-celular-mostrando-identificador-de-cores.png" alt="Interface de aplicativo assistivo" data-ai-hint="mobile app interface color identifier" className="rounded-md" width={400} height={300} />
                    <p className="mt-4 text-sm text-muted-foreground">Apps como o <strong className="font-semibold text-foreground">Colorblind Pal</strong> usam a câmera do celular para identificar e nomear cores em tempo real.</p>
                </CardContent>
            </Card>
             <Card className="transform transition-transform duration-300 ease-in-out-custom hover:shadow-xl hover:-translate-y-2">
                <CardHeader>
                    <CardTitle>Acessibilidade Web</CardTitle>
                </CardHeader>
                <CardContent>
                    <Image src="https://i.ibb.co/JqKz3d4/Exemplo-de-site-com-design-de-alto-contraste-para-acessibilidade.png" alt="Diretrizes de acessibilidade web com alto contraste" data-ai-hint="web accessibility high contrast" className="rounded-md" width={400} height={300} />
                     <p className="mt-4 text-sm text-muted-foreground">Designers e desenvolvedores podem usar <strong className="font-semibold text-foreground">alto contraste, padrões e rótulos</strong> para criar experiências inclusivas.</p>
                </CardContent>
            </Card>
        </div>
      </div>
    </section>
  );
}

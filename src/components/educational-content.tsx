import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Card, CardContent } from "@/components/ui/card";

const educationalData = [
  {
    value: "item-1",
    title: "O que é Daltonismo?",
    content: "O daltonismo, também conhecido como deficiência de visão de cores, é uma condição em que uma pessoa tem dificuldade em distinguir entre certas cores. Geralmente é uma condição genética, mas também pode ser causada por doenças ou lesões que afetam o olho ou o cérebro.",
  },
  {
    value: "item-2",
    title: "Tipos de Daltonismo",
    content: "Existem vários tipos de daltonismo. O mais comum é a dificuldade em distinguir entre vermelho e verde (protanopia e deuteranopia). Menos comum é a dificuldade em distinguir entre azul e amarelo (tritanopia). A acromatopsia, a incapacidade de ver qualquer cor, é muito rara.",
  },
  {
    value: "item-3",
    title: "Causas e Diagnóstico",
    content: "A maioria dos casos de daltonismo é hereditária, ligada ao cromossomo X. Isso significa que é muito mais comum em homens do que em mulheres. O diagnóstico é geralmente feito através de testes simples, como as pranchas de Ishihara, que consistem em padrões de pontos coloridos.",
  },
  {
      value: "item-4",
      title: "Mitos Comuns",
      content: "Um mito comum é que os daltônicos veem o mundo em preto e branco; na realidade, a maioria vê uma gama de cores, mas de forma diferente da visão normal. Outro mito é que não pode ser tratado. Embora não haja cura para o daltonismo hereditário, lentes especiais e aplicativos podem ajudar a melhorar a distinção de cores."
  }
];

export function EducationalContent() {
  return (
    <section className="w-full py-12 md:py-24 lg:py-32">
      <div className="container px-4 md:px-6">
        <div className="mx-auto max-w-3xl space-y-8">
            <div className="space-y-2 text-center">
                <h2 className="font-headline text-3xl font-bold tracking-tighter sm:text-5xl">Aprenda sobre Daltonismo</h2>
                <p className="text-muted-foreground md:text-xl/relaxed">
                    Informações e fatos sobre a visão de cores e suas deficiências.
                </p>
            </div>
            <Card className="shadow-lg">
                <CardContent className="p-6">
                    <Accordion type="single" collapsible className="w-full">
                    {educationalData.map((item) => (
                        <AccordionItem value={item.value} key={item.value}>
                        <AccordionTrigger className="font-headline text-lg hover:no-underline">{item.title}</AccordionTrigger>
                        <AccordionContent className="pt-2 text-base text-muted-foreground">
                            {item.content}
                        </AccordionContent>
                        </AccordionItem>
                    ))}
                    </Accordion>
                </CardContent>
            </Card>
        </div>
      </div>
    </section>
  );
}

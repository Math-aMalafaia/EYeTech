
"use client";

import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { LineChart, Line, XAxis, YAxis, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { Lightbulb, Dna, Eye } from 'lucide-react';

const coneSensitivityData = [
  { wavelength: 400, S: 0.6, M: 0.05, L: 0 },
  { wavelength: 450, S: 1.0, M: 0.2, L: 0.05 },
  { wavelength: 500, S: 0.5, M: 0.8, L: 0.3 },
  { wavelength: 550, S: 0, M: 1.0, L: 0.8 },
  { wavelength: 600, S: 0, M: 0.5, L: 1.0 },
  { wavelength: 650, S: 0, M: 0.1, L: 0.7 },
  { wavelength: 700, S: 0, M: 0, L: 0.1 },
];

export function HowItWorks() {
  return (
    <section id="explicacao" className="w-full py-12 md:py-24 lg:py-32 bg-secondary/50">
      <div className="container px-4 md:px-6">
        <div className="mx-auto flex max-w-5xl flex-col items-center justify-center space-y-4 text-center">
            <h2 className="font-headline text-3xl font-bold tracking-tighter text-accent sm:text-5xl">Como o Daltonismo Funciona?</h2>
            <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
                A deficiência na visão de cores, popularmente conhecida como <strong className="font-semibold text-foreground">daltonismo</strong>, ocorre quando um ou mais dos três tipos de <strong className="font-semibold text-foreground">células cone</strong> na retina não funcionam corretamente.
            </p>
        </div>
        <div className="mx-auto grid gap-8 md:grid-cols-1 lg:grid-cols-3 mt-12">
            <Card className="transform transition-transform duration-300 ease-in-out-custom hover:shadow-xl hover:-translate-y-2">
                <CardHeader className="flex-row items-center gap-4">
                    <Eye className="w-8 h-8 text-accent"/>
                    <CardTitle>A Retina e os Cones</CardTitle>
                </CardHeader>
                <CardContent>
                    <img src="https://placehold.co/400x300.png" alt="Diagrama da Retina com cones e bastonetes" data-ai-hint="retina diagram eye" className="rounded-md w-full" />
                    <p className="mt-4 text-sm text-muted-foreground">Nossos olhos possuem três tipos de cones: <strong className="text-foreground">S (azul)</strong>, <strong className="text-foreground">M (verde)</strong> e <strong className="text-foreground">L (vermelho)</strong>. O cérebro interpreta as cores com base na intensidade do sinal vindo de cada um deles. Uma falha em qualquer um desses cones causa o daltonismo.</p>
                </CardContent>
            </Card>
            <Card className="lg:col-span-2 transform transition-transform duration-300 ease-in-out-custom hover:shadow-xl hover:-translate-y-2">
                <CardHeader className="flex-row items-center gap-4">
                    <Lightbulb className="w-8 h-8 text-accent"/>
                    <CardTitle>Sensibilidade ao Espectro de Luz</CardTitle>
                </CardHeader>
                <CardContent>
                    <p className="text-sm text-muted-foreground mb-4">Este gráfico mostra como cada tipo de cone responde a diferentes <strong className="text-foreground">comprimentos de onda de luz</strong>. A sobreposição das curvas é crucial para a distinção de cores.</p>
                     <div style={{ width: '100%', height: 250 }}>
                        <ResponsiveContainer>
                            <LineChart data={coneSensitivityData}>
                                <XAxis dataKey="wavelength" unit="nm" />
                                <YAxis label={{ value: 'Sensibilidade', angle: -90, position: 'insideLeft' }} />
                                <Tooltip labelFormatter={(w) => `${w}nm`} formatter={(value, name) => [value.toFixed(2), `Cone ${name}`]} />
                                <Legend />
                                <Line type="monotone" dataKey="S" stroke="hsl(var(--chart-3))" name="S (Azul)" strokeWidth={3} dot={false} animationEasing="ease-in-out" />
                                <Line type="monotone" dataKey="M" stroke="hsl(var(--chart-2))" name="M (Verde)" strokeWidth={3} dot={false} animationEasing="ease-in-out" />
                                <Line type="monotone" dataKey="L" stroke="hsl(var(--chart-1))" name="L (Vermelho)" strokeWidth={3} dot={false} animationEasing="ease-in-out" />
                            </LineChart>
                        </ResponsiveContainer>
                    </div>
                </CardContent>
            </Card>
             <Card className="lg:col-span-3 transform transition-transform duration-300 ease-in-out-custom hover:shadow-xl hover:-translate-y-2">
                <CardHeader className="flex-row items-center gap-4">
                    <Dna className="w-8 h-8 text-accent"/>
                    <CardTitle>O Fator Genético</CardTitle>
                </CardHeader>
                <CardContent className="flex flex-col md:flex-row items-center gap-6">
                    <img src="https://i.ibb.co/yN1QdD7/Ilustra-o-estilizada-de-um-cromossomo-X-com-cores-vibrantes.png" alt="Cromossomo X" data-ai-hint="dna chromosome illustration" className="rounded-md w-full md:w-1/3" />
                     <p className="text-sm text-muted-foreground">A maioria dos casos de daltonismo (tipos vermelho-verde) é genética e ligada ao <strong className="text-foreground">cromossomo X</strong>. Como os homens (XY) têm apenas um cromossomo X, um único gene recessivo é suficiente para causar a condição. As mulheres (XX) precisariam herdar o gene de ambos os pais, tornando a condição muito mais rara nelas. Cerca de <strong className="text-foreground">8% dos homens</strong> e <strong className="text-foreground">0.5% das mulheres</strong> têm alguma forma de daltonismo.</p>
                </CardContent>
            </Card>
        </div>
      </div>
    </section>
  );
}

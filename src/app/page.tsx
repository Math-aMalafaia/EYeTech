
"use client";

import { useEffect, useState } from 'react';
import { ConeSimulator } from '@/components/cone-simulator';
import { EducationalContent } from '@/components/educational-content';
import { Eye } from 'lucide-react';

function Copyright() {
  const [year, setYear] = useState(new Date().getFullYear());

  useEffect(() => {
    setYear(new Date().getFullYear());
  }, []);

  return <>{year}</>;
}


export default function Home() {
  return (
    <div className="flex min-h-dvh w-full flex-col bg-background text-foreground">
      <header className="sticky top-0 z-50 flex h-16 items-center justify-center border-b bg-background/95 backdrop-blur-sm">
        <div className="container flex items-center gap-3 px-4 md:px-6">
          <Eye className="h-7 w-7 text-primary" />
          <h1 className="font-headline text-2xl font-bold text-foreground">
            Color Vision Insights
          </h1>
        </div>
      </header>
      <main className="flex-1">
        <section className="w-full border-b py-12 md:py-24 lg:py-32">
          <div className="container px-4 md:px-6">
            <div className="mx-auto grid max-w-5xl items-center gap-6 text-center">
              <div className="flex flex-col justify-center space-y-4">
                <div className="space-y-2">
                  <h2 className="font-headline text-3xl font-bold tracking-tighter sm:text-5xl xl:text-6xl/none">
                    Entendendo a Visão de Cores
                  </h2>
                  <p className="mx-auto max-w-[700px] text-muted-foreground md:text-xl">
                    Explore como nossos olhos percebem as cores e aprenda sobre os diferentes tipos de deficiência de visão de cores com nosso simulador interativo.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        <ConeSimulator />
        <EducationalContent />
      </main>
      <footer className="flex w-full shrink-0 flex-col items-center justify-center gap-2 border-t px-4 py-6 sm:flex-row md:px-6">
        <p className="text-xs text-muted-foreground">
          &copy; <Copyright /> Color Vision Insights. Feito para fins informativos.
        </p>
      </footer>
    </div>
  );
}

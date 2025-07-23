
"use client";

import { RetinaIcon } from "./icons/retina";
import { useToast } from "@/hooks/use-toast";

const navItems = [
  { name: "Início", href: "#inicio" },
  { name: "Simulador", href: "#simulador" },
  { name: "Como Funciona", href: "#explicacao" },
  { name: "Soluções", href: "#tratamentos" },
  { name: "O Ciborgue", href: "#neil" },
  { name: "Participe", href: "#compartilhe" },
];

const developers = [
  "Renato Alves",
  "João Victor Sousa",
  "Matheus Henrique",
  "Matheus Gomes",
];

export function AppHeader() {
  const { toast } = useToast();

  const showCredits = () => {
    toast({
      title: "Desenvolvido por",
      description: (
        <ul className="list-disc pl-5 space-y-1 mt-2">
          {developers.map((dev) => (
            <li key={dev}>{dev}</li>
          ))}
        </ul>
      ),
      duration: 500, 
    });
  };

  return (
    <header className="sticky top-0 z-50 flex h-16 items-center justify-center border-b border-border/50 bg-background/80 backdrop-blur-sm">
      <div className="container flex items-center justify-between px-4 md:px-6">
        <button
          onClick={showCredits}
          className="flex items-center gap-3 focus:outline-none"
        >
          <RetinaIcon className="h-8 w-8 text-accent" />
          <h1 className="font-headline text-2xl font-bold text-foreground hidden sm:block">
            Color Vision Insights
          </h1>
        </button>
        <nav className="hidden items-center gap-6 text-sm font-medium md:flex">
          {navItems.map((item) => (
            <a
              key={item.name}
              href={item.href}
              className="text-muted-foreground transition-colors hover:text-foreground"
            >
              {item.name}
            </a>
          ))}
        </nav>
      </div>
    </header>
  );
}

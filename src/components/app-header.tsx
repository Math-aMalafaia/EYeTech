
"use client";

import { RetinaIcon } from "./icons/retina";

const navItems = [
    { name: "Início", href: "#inicio" },
    { name: "Simulador", href: "#simulador" },
    { name: "Explicação", href: "#explicacao" },
    { name: "Tratamentos", href: "#tratamentos" },
    { name: "Neil Harbisson", href: "#neil" },
    { name: "Compartilhe", href: "#compartilhe" },
];

export function AppHeader() {
  return (
    <header className="sticky top-0 z-50 flex h-16 items-center justify-center border-b border-border/50 bg-background/80 backdrop-blur-sm">
      <div className="container flex items-center justify-between px-4 md:px-6">
        <div className="flex items-center gap-3">
          <RetinaIcon className="h-8 w-8 text-accent" />
          <h1 className="font-headline text-2xl font-bold text-foreground hidden sm:block">
            Color Vision
          </h1>
        </div>
        <nav className="hidden items-center gap-6 text-sm font-medium md:flex">
            {navItems.map((item) => (
                <a key={item.name} href={item.href} className="text-muted-foreground transition-colors hover:text-foreground">
                    {item.name}
                </a>
            ))}
        </nav>
      </div>
    </header>
  );
}

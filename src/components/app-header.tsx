
"use client";

import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { RetinaIcon } from "./icons/retina";

const navItems = [
  { name: "Início", href: "#inicio" },
  { name: "Simulador", href: "#simulador" },
  { name: "Explicação", href: "#explicacao" },
  { name: "Tratamentos", href: "#tratamentos" },
  { name: "Neil Harbisson", href: "#neil" },
  { name: "Compartilhe", href: "#compartilhe" },
];

const developers = [
  "Renato Alves",
  "João Victor Sousa",
  "Matheus Henrique",
  "Matheus Gomes",
];

export function AppHeader() {
  return (
    <header className="sticky top-0 z-50 flex h-16 items-center justify-center border-b border-border/50 bg-background/80 backdrop-blur-sm">
      <div className="container flex items-center justify-between px-4 md:px-6">
        <Dialog>
          <DialogTrigger asChild>
            <button className="flex items-center gap-3 focus:outline-none">
              <RetinaIcon className="h-8 w-8 text-accent" />
              <h1 className="font-headline text-2xl font-bold text-foreground hidden sm:block">
                Color Vision
              </h1>
            </button>
          </DialogTrigger>
          <DialogContent className="sm:max-w-[425px]">
            <DialogHeader>
              <DialogTitle>Desenvolvido por</DialogTitle>
            </DialogHeader>
            <ul className="list-disc pl-5 space-y-2">
              {developers.map((dev) => (
                <li key={dev} className="text-muted-foreground">{dev}</li>
              ))}
            </ul>
          </DialogContent>
        </Dialog>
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

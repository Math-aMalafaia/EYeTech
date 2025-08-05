
"use client";

import { Button } from "./ui/button";
import { Share2, TestTube, Sparkles, Loader2, Link, QrCode } from 'lucide-react';
import { useState, useEffect } from "react";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "./ui/card";
import { Dialog, DialogContent, DialogTrigger, DialogHeader, DialogTitle, DialogDescription } from "./ui/dialog";
import { IshiharaTest } from "./ishihara-test";
import { useToast } from "@/hooks/use-toast";
import { QRCodeGenerator } from "./qr-code-generator";


export function Share() {
    const [isIshiharaDialogOpen, setIsIshiharaDialogOpen] = useState(false);
    const [isShareDialogOpen, setIsShareDialogOpen] = useState(false);
    const [pageUrl, setPageUrl] = useState('');
    const { toast } = useToast();

    useEffect(() => {
        // Ensure this runs only on the client
        setPageUrl(window.location.href);
    }, []);

    const handleTestComplete = () => {
      setTimeout(() => {
        setIsIshiharaDialogOpen(false);
      }, 5000);
    };

    const handleCopyLink = async () => {
        try {
            await navigator.clipboard.writeText(pageUrl);
            toast({
                title: 'Link copiado!',
                description: 'O link da simulação foi copiado para a sua área de transferência.',
            });
        } catch (copyError) {
            console.error('Erro ao copiar o link:', copyError);
                toast({
                title: 'Erro ao copiar',
                description: 'Não foi possível copiar o link. Por favor, copie a URL manualmente.',
                variant: 'destructive',
            });
        }
    };


    return (
        <section id="compartilhe" className="w-full py-12 md:py-24 lg:py-32 relative z-10">
            <div className="container px-4 md:px-6">
                <div className="mx-auto flex max-w-3xl flex-col items-center justify-center space-y-6 text-center">
                    <h2 className="font-headline text-3xl font-bold tracking-tighter sm:text-5xl"><span className="text-accent">Compartilhe</span>, <span className="text-accent">Teste</span> e <span className="text-accent">Reflita</span></h2>
                    <p className="text-muted-foreground md:text-xl/relaxed">
                        A <strong className="font-semibold text-foreground">conscientização</strong> é o primeiro passo para um mundo mais inclusivo.
                    </p>
                    <div className="flex flex-col sm:flex-row gap-4 mt-6">
                         <Dialog open={isShareDialogOpen} onOpenChange={setIsShareDialogOpen}>
                            <DialogTrigger asChild>
                                <Button size="lg" variant="outline">
                                    <Share2 className="mr-2 h-5 w-5" />
                                    Compartilhar Simulação
                                </Button>
                            </DialogTrigger>
                            <DialogContent className="max-w-sm">
                                <DialogHeader>
                                    <DialogTitle>Compartilhe esta Experiência</DialogTitle>
                                    <DialogDescription>
                                        Copie o link ou escaneie o QR code para que outros possam explorar a percepção de cores.
                                    </DialogDescription>
                                </DialogHeader>
                                <div className="flex flex-col items-center gap-4 py-4">
                                    {pageUrl && <QRCodeGenerator url={pageUrl} />}
                                    <Button onClick={handleCopyLink} className="w-full">
                                        <Link className="mr-2 h-4 w-4" />
                                        Copiar Link
                                    </Button>
                                </div>
                            </DialogContent>
                        </Dialog>
                         <Dialog open={isIshiharaDialogOpen} onOpenChange={setIsIshiharaDialogOpen}>
                            <DialogTrigger asChild>
                                <Button size="lg" variant="default">
                                    <TestTube className="mr-2 h-5 w-5" />
                                    Teste de Ishihara
                                </Button>
                            </DialogTrigger>
                            <DialogContent className="max-w-sm">
                                 <DialogHeader>
                                    <DialogTitle>Teste de Ishihara</DialogTitle>
                                    <DialogDescription>
                                        Este teste <strong className="font-semibold">não substitui</strong> um diagnóstico profissional.
                                    </DialogDescription>
                                </DialogHeader>
                                <IshiharaTest onTestComplete={handleTestComplete} />
                            </DialogContent>
                        </Dialog>
                    </div>
                </div>
            </div>
        </section>
    );
}

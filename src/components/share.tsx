
"use client";

import { Button } from "./ui/button";
import { Share2, TestTube, Sparkles, Loader2, Link, QrCode } from 'lucide-react';
import { useState, useEffect } from "react";
import { generateQuestions } from "@/ai/flows/quiz-flow";
import type { Question } from "@/ai/flows/quiz-flow";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "./ui/card";
import { Dialog, DialogContent, DialogTrigger, DialogHeader, DialogTitle, DialogDescription } from "./ui/dialog";
import { IshiharaTest } from "./ishihara-test";
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious, type CarouselApi } from "./ui/carousel";
import { useToast } from "@/hooks/use-toast";
import { QRCodeGenerator } from "./qr-code-generator";

const QUIZ_BATCH_SIZE = 10;
const QUIZ_HISTORY_SIZE = 50;

function QuizCard({ question, onAnswer }: { question: Question; onAnswer: (correct: boolean) => void }) {
    const [selectedAnswer, setSelectedAnswer] = useState<string | null>(null);
    const [isCorrect, setIsCorrect] = useState<boolean | null>(null);

    const handleAnswerClick = (option: string) => {
        if (selectedAnswer !== null) return;

        const correct = option === question.answer;
        setSelectedAnswer(option);
        setIsCorrect(correct);
        onAnswer(correct);
    };
    
    // Reset state when question changes
    useEffect(() => {
        setSelectedAnswer(null);
        setIsCorrect(null);
    }, [question]);


    return (
        <Card>
            <CardHeader>
                <CardTitle className="whitespace-normal text-balance">{question.question}</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
                <div className="flex flex-col space-y-2">
                    {question.options.map((option) => (
                        <Button
                            key={option}
                            variant={selectedAnswer === option ? (isCorrect ? 'default' : 'destructive') : 'outline'}
                            onClick={() => handleAnswerClick(option)}
                            disabled={selectedAnswer !== null}
                            className="justify-start h-auto min-h-10 py-2"
                        >
                            <span className="text-left whitespace-normal">{option}</span>
                        </Button>
                    ))}
                </div>
            </CardContent>
            <CardFooter>
                {selectedAnswer !== null && (
                    isCorrect ? (
                        <p className={'text-sm font-bold text-green-600'}>
                            Resposta Correta!
                        </p>
                    ) : (
                        <p className={'text-sm font-bold text-red-600'}>
                            Incorreto. A resposta certa é: {question.answer}
                        </p>
                    )
                )}
            </CardFooter>
        </Card>
    );
}

export function Share() {
    const [allQuestions, setAllQuestions] = useState<Question[]>([]);
    const [currentBatch, setCurrentBatch] = useState<Question[]>([]);
    const [loading, setLoading] = useState(false);
    const [isQuizDialogOpen, setIsQuizDialogOpen] = useState(false);
    const [isIshiharaDialogOpen, setIsIshiharaDialogOpen] = useState(false);
    const [isShareDialogOpen, setIsShareDialogOpen] = useState(false);
    const [pageUrl, setPageUrl] = useState('');
    const [carouselApi, setCarouselApi] = useState<CarouselApi>();
    const [currentSlide, setCurrentSlide] = useState(0);
    const { toast } = useToast();

    useEffect(() => {
        // Ensure this runs only on the client
        setPageUrl(window.location.href);
    }, []);

    useEffect(() => {
        if (!carouselApi) {
            return;
        }

        const handleSelect = () => {
             if(carouselApi){
                setCurrentSlide(carouselApi.selectedScrollSnap());
             }
        };

        carouselApi.on("select", handleSelect);
        handleSelect();

        return () => {
            if (carouselApi) {
                carouselApi.off("select", handleSelect);
            }
        };
    }, [carouselApi]);


    const handleGenerateQuiz = async () => {
        setLoading(true);
        setIsQuizDialogOpen(true);

        try {
            const existingQuestionTitles = allQuestions.map(q => q.question).slice(-QUIZ_HISTORY_SIZE);
            const newQuestions = await generateQuestions({ count: QUIZ_BATCH_SIZE, existingQuestions: existingQuestionTitles });
            
            setAllQuestions(prev => [...prev, ...newQuestions]);
            setCurrentBatch(newQuestions);
            
            setTimeout(() => {
                carouselApi?.scrollTo(0, true);
                setCurrentSlide(0);
            }, 0);


        } catch (error) {
            console.error("Failed to generate quiz questions:", error);
            toast({
                title: "Erro ao gerar quiz",
                description: "Não foi possível buscar novas perguntas. Tente novamente mais tarde.",
                variant: "destructive"
            });
            setIsQuizDialogOpen(false);
        } finally {
            setLoading(false);
        }
    };
    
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
                        <Dialog open={isQuizDialogOpen} onOpenChange={setIsQuizDialogOpen}>
                            <DialogTrigger asChild>
                                <Button size="lg" variant="default" onClick={handleGenerateQuiz}>
                                    {loading ? <Loader2 className="mr-2 h-5 w-5 animate-spin" /> : <Sparkles className="mr-2 h-5 w-5" />}
                                    Gerar Quiz com IA
                                </Button>
                            </DialogTrigger>
                             <DialogContent className="max-w-xl">
                                <DialogHeader>
                                    <DialogTitle>Quiz de Percepção</DialogTitle>
                                    <DialogDescription className="sr-only">
                                        Uma pergunta gerada por IA para testar seus conhecimentos sobre visão de cores.
                                    </DialogDescription>
                                </DialogHeader>
                                {loading ? (
                                    <div className="flex items-center justify-center p-12">
                                        <Loader2 className="h-12 w-12 animate-spin text-accent" />
                                    </div>
                                ) : (
                                   currentBatch.length > 0 && (
                                    <div className="relative px-12">
                                        <div className="relative">
                                            <Carousel setApi={setCarouselApi} className="w-full">
                                                <CarouselContent>
                                                    {currentBatch.map((question, index) => (
                                                        <CarouselItem key={index}>
                                                             <div className="p-1">
                                                                 <QuizCard question={question} onAnswer={(correct) => {
                                                                     // Could add scoring logic here
                                                                 }} />
                                                             </div>
                                                        </CarouselItem>
                                                    ))}
                                                </CarouselContent>
                                            </Carousel>
                                        </div>
                                        <div className="flex justify-center items-center gap-4 mt-4">
                                            <p className="text-sm text-muted-foreground w-28 text-center">
                                                Questão {currentSlide + 1} de {currentBatch.length}
                                            </p>
                                        </div>
                                    </div>
                                   )
                                )}
                            </DialogContent>
                        </Dialog>
                         <Dialog open={isIshiharaDialogOpen} onOpenChange={setIsIshiharaDialogOpen}>
                            <DialogTrigger asChild>
                                <Button size="lg" variant="outline">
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

    


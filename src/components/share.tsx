
"use client";

import { Button } from "./ui/button";
import { Share2, TestTube, Sparkles, Loader2 } from 'lucide-react';
import { useState } from "react";
import { generateQuizQuestion } from "@/ai/flows/quiz-flow";
import type { QuizQuestion } from "@/ai/flows/quiz-flow";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "./ui/card";
import { Dialog, DialogContent, DialogTrigger, DialogHeader, DialogTitle, DialogDescription } from "./ui/dialog";
import { IshiharaTest } from "./ishihara-test";

export function Share() {
    const [quizQuestion, setQuizQuestion] = useState<QuizQuestion | null>(null);
    const [loading, setLoading] = useState(false);
    const [selectedAnswer, setSelectedAnswer] = useState<string | null>(null);
    const [isCorrect, setIsCorrect] = useState<boolean | null>(null);
    const [isQuizDialogOpen, setIsQuizDialogOpen] = useState(false);
    const [isIshiharaDialogOpen, setIsIshiharaDialogOpen] = useState(false);

    const handleGenerateQuiz = async () => {
        setLoading(true);
        setIsQuizDialogOpen(true);
        setQuizQuestion(null);
        setSelectedAnswer(null);
        setIsCorrect(null);
        try {
            const question = await generateQuizQuestion();
            setQuizQuestion(question);
        } catch (error) {
            console.error("Failed to generate quiz question:", error);
            setIsQuizDialogOpen(false);
        } finally {
            setLoading(false);
        }
    };

    const handleAnswerClick = (option: string) => {
        if (!quizQuestion) return;
        setSelectedAnswer(option);
        setIsCorrect(option === quizQuestion.answer);
    }

    return (
        <section id="compartilhe" className="w-full py-12 md:py-24 lg:py-32">
            <div className="container px-4 md:px-6">
                <div className="mx-auto flex max-w-3xl flex-col items-center justify-center space-y-6 text-center">
                    <h2 className="font-headline text-3xl font-bold tracking-tighter text-accent sm:text-5xl">Compartilhe, Teste e Reflita</h2>
                    <p className="text-muted-foreground md:text-xl/relaxed">
                        A <strong className="font-semibold text-foreground">conscientização</strong> é o primeiro passo para um mundo mais inclusivo.
                    </p>
                    <div className="flex flex-col sm:flex-row gap-4 mt-6">
                        <Button size="lg" variant="outline">
                            <Share2 className="mr-2 h-5 w-5" />
                            Compartilhar Simulação
                        </Button>
                        <Dialog open={isQuizDialogOpen} onOpenChange={setIsQuizDialogOpen}>
                            <DialogTrigger asChild>
                                <Button size="lg" variant="default" onClick={handleGenerateQuiz}>
                                    <Sparkles className="mr-2 h-5 w-5" />
                                    Gerar Quiz com IA
                                </Button>
                            </DialogTrigger>
                             <DialogContent>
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
                                ) : quizQuestion && (
                                    <Card className="border-0 shadow-none">
                                        <CardHeader>
                                            <CardTitle>{quizQuestion.question}</CardTitle>
                                        </CardHeader>
                                        <CardContent className="space-y-4">
                                            <div className="flex flex-col space-y-2">
                                                {quizQuestion.options.map((option) => (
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
                                                        Incorreto. A resposta certa é: {quizQuestion.answer}
                                                    </p>
                                                )
                                            )}
                                        </CardFooter>
                                    </Card>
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
                            <DialogContent className="max-w-md">
                                 <DialogHeader>
                                    <DialogTitle>Teste de Ishihara</DialogTitle>
                                    <DialogDescription>
                                        Este teste <strong className="font-semibold">não substitui</strong> um diagnóstico profissional.
                                    </DialogDescription>
                                </DialogHeader>
                                <IshiharaTest onTestComplete={() => setIsIshiharaDialogOpen(false)} />
                            </DialogContent>
                        </Dialog>
                    </div>
                </div>
            </div>
        </section>
    );
}

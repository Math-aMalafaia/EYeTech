
"use client";

import { Button } from "./ui/button";
import { Share2, BrainCircuit, TestTube, Sparkles } from 'lucide-react';
import { useState } from "react";
import { generateQuizQuestion } from "@/ai/flows/quiz-flow";
import type { QuizQuestion } from "@/ai/flows/quiz-flow";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "./ui/card";
import { Dialog, DialogContent, DialogTrigger } from "./ui/dialog";

export function Share() {
    const [quizQuestion, setQuizQuestion] = useState<QuizQuestion | null>(null);
    const [loading, setLoading] = useState(false);
    const [selectedAnswer, setSelectedAnswer] = useState<string | null>(null);
    const [isCorrect, setIsCorrect] = useState<boolean | null>(null);

    const handleGenerateQuiz = async () => {
        setLoading(true);
        setQuizQuestion(null);
        setSelectedAnswer(null);
        setIsCorrect(null);
        try {
            const question = await generateQuizQuestion();
            setQuizQuestion(question);
        } catch (error) {
            console.error("Failed to generate quiz question:", error);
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
                        A conscientização é o primeiro passo para um mundo mais inclusivo.
                    </p>
                    <div className="flex flex-col sm:flex-row gap-4 mt-6">
                        <Button size="lg" variant="outline">
                            <Share2 className="mr-2 h-5 w-5" />
                            Compartilhar Simulação
                        </Button>
                        <Dialog>
                            <DialogTrigger asChild>
                                <Button size="lg" variant="default" onClick={handleGenerateQuiz}>
                                    <Sparkles className="mr-2 h-5 w-5" />
                                    Gerar Quiz com IA
                                </Button>
                            </DialogTrigger>
                             {quizQuestion && (
                                <DialogContent>
                                    <Card className="border-0 shadow-none">
                                        <CardHeader>
                                            <CardTitle>Quiz de Percepção</CardTitle>
                                        </CardHeader>
                                        <CardContent className="space-y-4">
                                            <p className="font-semibold">{quizQuestion.question}</p>
                                            <div className="flex flex-col space-y-2">
                                                {quizQuestion.options.map((option) => (
                                                    <Button
                                                        key={option}
                                                        variant={selectedAnswer === option ? (isCorrect ? 'default' : 'destructive') : 'outline'}
                                                        onClick={() => handleAnswerClick(option)}
                                                        disabled={selectedAnswer !== null}
                                                        className="justify-start"
                                                    >
                                                        {option}
                                                    </Button>
                                                ))}
                                            </div>
                                        </CardContent>
                                        <CardFooter>
                                            {selectedAnswer && (
                                                <p className={`text-sm font-bold ${isCorrect ? 'text-green-600' : 'text-red-600'}`}>
                                                    {isCorrect ? 'Resposta Correta!' : `Incorreto. A resposta certa é: ${quizQuestion.answer}`}
                                                </p>
                                            )}
                                        </CardFooter>
                                    </Card>
                                </DialogContent>
                            )}
                        </Dialog>
                         <Button size="lg" variant="outline" asChild>
                           <a href="https://www.colorlitelens.com/ishihara-test" target="_blank" rel="noopener noreferrer">
                             <TestTube className="mr-2 h-5 w-5" />
                             Teste de Ishihara
                           </a>
                        </Button>
                    </div>
                </div>
            </div>
        </section>
    );
}

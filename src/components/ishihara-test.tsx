
"use client";

import { useState } from 'react';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { ishiharaPlates } from '@/lib/data/ishihara-plates';
import { IshiharaResult } from './ishihara-result';
import type { Answer, Diagnosis } from '@/lib/types/ishihara';
import { Progress } from './ui/progress';
import { ArrowRight } from 'lucide-react';

export function IshiharaTest({ onTestComplete }: { onTestComplete: () => void }) {
    const [currentPlateIndex, setCurrentPlateIndex] = useState(0);
    const [answers, setAnswers] = useState<Answer[]>([]);
    const [inputValue, setInputValue] = useState('');
    const [diagnosis, setDiagnosis] = useState<Diagnosis | null>(null);

    const currentPlate = ishiharaPlates[currentPlateIndex];
    const isLastPlate = currentPlateIndex === ishiharaPlates.length - 1;
    const progress = ((currentPlateIndex + 1) / ishiharaPlates.length) * 100;

    const handleNext = () => {
        const userAnswer = inputValue.trim().toLowerCase() || 'nada';
        
        const plateResponse = currentPlate.responses[userAnswer] || currentPlate.responses['nada'];
        const isCorrect = plateResponse === 'normal';

        const newAnswer: Answer = {
            plateId: currentPlate.id,
            answer: userAnswer,
            deficiency: isCorrect ? 'normal' : plateResponse || 'unknown',
            isCorrect: isCorrect,
        };

        const newAnswers = [...answers, newAnswer];
        setAnswers(newAnswers);
        setInputValue('');

        if (isLastPlate) {
            calculateDiagnosis(newAnswers);
        } else {
            setCurrentPlateIndex(currentPlateIndex + 1);
        }
    };

    const calculateDiagnosis = (finalAnswers: Answer[]) => {
        const errors = finalAnswers.filter(a => !a.isCorrect);
        const errorCount = errors.length;

        let result: Diagnosis;

        if (errorCount <= 1) { // Allow for one mistake
            result = {
                type: 'Visão Normal',
                description: 'Suas respostas indicam uma visão de cores normal. Você acertou a grande maioria das placas.'
            };
        } else {
            const protanErrors = errors.filter(e => e.deficiency === 'protanopia').length;
            const deutanErrors = errors.filter(e => e.deficiency === 'deuteranopia').length;
            const redGreenErrors = errors.filter(e => e.deficiency === 'red-green').length;

            if (protanErrors > deutanErrors) {
                 result = {
                    type: 'Possível Protanopia',
                    description: 'Suas respostas sugerem uma dificuldade em perceber a cor vermelha. Recomenda-se consultar um oftalmologista para um diagnóstico preciso.'
                };
            } else if (deutanErrors > protanErrors) {
                result = {
                    type: 'Possível Deuteranopia',
                    description: 'Suas respostas sugerem uma dificuldade em perceber a cor verde. Recomenda-se consultar um oftalmologista para um diagnóstico preciso.'
                };
            } else if (redGreenErrors > 2) {
                 result = {
                    type: 'Possível Deficiência Vermelho-Verde',
                    description: 'Suas respostas sugerem alguma dificuldade na percepção das cores vermelho e verde. Recomenda-se consultar um oftalmologista para um diagnóstico preciso.'
                };
            }
            else {
                result = {
                    type: 'Resultado Inconclusivo',
                    description: 'Não foi possível determinar um padrão claro. Para uma avaliação precisa, por favor, consulte um oftalmologista.'
                };
            }
        }
        setDiagnosis(result);
        onTestComplete();
    };


    const handleRestart = () => {
        setCurrentPlateIndex(0);
        setAnswers([]);
        setInputValue('');
        setDiagnosis(null);
    };

    if (diagnosis) {
        return <IshiharaResult diagnosis={diagnosis} onRestart={handleRestart} />;
    }

    return (
        <div className="flex flex-col items-center gap-4">
            <Progress value={progress} className="w-full" />
            <p className="text-sm text-muted-foreground">Placa {currentPlateIndex + 1} de {ishiharaPlates.length}</p>
            <div className="relative w-full aspect-square rounded-full overflow-hidden border">
                <Image
                    src={currentPlate.image}
                    alt={`Placa de teste de Ishihara ${currentPlate.id}`}
                    data-ai-hint="ishihara plate"
                    layout="fill"
                    objectFit="cover"
                />
            </div>
            <p className="text-center font-medium">O que você vê na imagem?</p>
             <div className="flex w-full max-w-sm items-center space-x-2">
                <Input
                    type="text"
                    value={inputValue}
                    onChange={(e) => setInputValue(e.target.value)}
                    placeholder="Digite o número ou 'nada'"
                    className="text-center"
                    onKeyDown={(e) => e.key === 'Enter' && handleNext()}
                />
                <Button onClick={handleNext}>
                   {isLastPlate ? 'Ver Resultado' : 'Próxima'} <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
            </div>
             <Button variant="link" size="sm" onClick={() => {
                setInputValue('nada');
                handleNext();
             }}>
                Não vejo nada
            </Button>
        </div>
    );
}


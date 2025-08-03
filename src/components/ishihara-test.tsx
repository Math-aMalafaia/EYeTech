
"use client";

import { useState } from 'react';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { ishiharaPlates } from '@/lib/data/ishihara-plates';
import { IshiharaResult } from './ishihara-result';
import type { Answer, Diagnosis, VisionDeficiency } from '@/lib/types/ishihara';
import { Progress } from './ui/progress';
import { ArrowRight, RotateCw } from 'lucide-react';

export function IshiharaTest({ onTestComplete }: { onTestComplete: () => void }) {
    const [currentPlateIndex, setCurrentPlateIndex] = useState(0);
    const [answers, setAnswers] = useState<Answer[]>([]);
    const [inputValue, setInputValue] = useState('');
    const [diagnosis, setDiagnosis] = useState<Diagnosis | null>(null);

    const currentPlate = ishiharaPlates[currentPlateIndex];
    const isLastPlate = currentPlateIndex === ishiharaPlates.length - 1;
    const progress = ((currentPlateIndex + 1) / ishiharaPlates.length) * 100;

    const handleNext = () => {
        const userAnswer = inputValue.trim();
        const newAnswer: Answer = {
            plateId: currentPlate.id,
            answer: userAnswer,
            deficiency: currentPlate.responses[userAnswer] || 'unknown',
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
        const deficiencyCounts: Record<VisionDeficiency, number> = {
            normal: 0,
            protanopia: 0,
            deuteranopia: 0,
            unknown: 0,
        };

        finalAnswers.forEach(answer => {
            if(answer.deficiency) {
                deficiencyCounts[answer.deficiency]++;
            }
        });

        let result: Diagnosis;
        const totalPlates = finalAnswers.length;

        if (deficiencyCounts.normal > totalPlates * 0.7) {
            result = {
                type: 'Visão Normal',
                description: 'Você parece ter uma visão de cores normal, acertando a maioria das placas.'
            };
        } else if (deficiencyCounts.protanopia > deficiencyCounts.deuteranopia && deficiencyCounts.protanopia > 2) {
             result = {
                type: 'Possível Protanopia',
                description: 'Suas respostas sugerem uma dificuldade em perceber a cor vermelha. Recomenda-se consultar um oftalmologista.'
            };
        } else if (deficiencyCounts.deuteranopia > deficiencyCounts.protanopia && deficiencyCounts.deuteranopia > 2) {
            result = {
                type: 'Possível Deuteranopia',
                description: 'Suas respostas sugerem uma dificuldade em perceber a cor verde. Recomenda-se consultar um oftalmologista.'
            };
        } else {
            result = {
                type: 'Resultado Inconclusivo',
                description: 'Não foi possível determinar um padrão claro. Isso pode ocorrer por vários motivos. Um oftalmologista pode fornecer um diagnóstico preciso.'
            };
        }
        setDiagnosis(result);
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
             <Button variant="link" size="sm" onClick={() => setInputValue('nada')}>
                Não vejo nada
            </Button>
        </div>
    );
}

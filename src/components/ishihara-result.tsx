
"use client";

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import type { Diagnosis } from '@/lib/types/ishihara';
import { CheckCircle, AlertTriangle, RotateCw } from 'lucide-react';

interface IshiharaResultProps {
  diagnosis: Diagnosis;
  onRestart: () => void;
}

export function IshiharaResult({ diagnosis, onRestart }: IshiharaResultProps) {
  const isNormal = diagnosis.type === 'Visão Normal';

  return (
    <Card className="w-full text-center">
      <CardHeader>
        <div className="flex justify-center mb-4">
          {isNormal ? (
            <CheckCircle className="w-16 h-16 text-green-500" />
          ) : (
            <AlertTriangle className="w-16 h-16 text-yellow-500" />
          )}
        </div>
        <CardTitle>{diagnosis.type}</CardTitle>
        <CardDescription>Resultado do Teste</CardDescription>
      </CardHeader>
      <CardContent>
        <p className="text-muted-foreground">{diagnosis.description}</p>
      </CardContent>
      <CardFooter className="flex justify-center">
        <Button onClick={onRestart}>
          <RotateCw className="mr-2 h-4 w-4" />
          Refazer Teste
        </Button>
      </CardFooter>
    </Card>
  );
}

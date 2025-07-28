
'use server';
/**
 * @fileOverview Um fluxo de IA para gerar perguntas de quiz sobre daltonismo.
 *
 * - generateQuizQuestion - Gera uma única pergunta de múltipla escolha.
 * - QuizQuestion - O tipo de retorno para a função.
 */

import {ai} from '@/ai/genkit';
import {z} from 'zod';

const QuizQuestionSchema = z.object({
  question: z.string().describe('A pergunta a ser feita ao usuário.'),
  options: z.array(z.string()).length(4).describe('Uma lista de 4 possíveis respostas.'),
  answer: z.string().describe('A resposta correta para a pergunta.'),
});

export type QuizQuestion = z.infer<typeof QuizQuestionSchema>;

export async function generateQuizQuestion(): Promise<QuizQuestion> {
  return quizFlow();
}

const prompt = ai.definePrompt({
  name: 'quizPrompt',
  output: {schema: QuizQuestionSchema},
  prompt: `Você é um especialista em oftalmologia e percepção de cores. Gere uma pergunta de quiz de múltipla escolha sobre daltonismo, percepção de cores ou a biologia do olho. A pergunta deve ser interessante e educativa. Forneça quatro opções e indique a resposta correta.`,
});

const quizFlow = ai.defineFlow(
  {
    name: 'quizFlow',
    outputSchema: QuizQuestionSchema,
  },
  async () => {
    const {output} = await prompt();
    return output!;
  }
);

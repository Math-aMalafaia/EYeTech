
'use server';
/**
 * @fileOverview Um fluxo de IA para gerar perguntas de quiz sobre daltonismo.
 *
 * - generateQuizQuestions - Gera um lote de perguntas de múltipla escolha.
 * - QuizQuestion - O tipo para uma única pergunta do quiz.
 * - GenerateQuizInput - O tipo de entrada para a função de geração.
 */

import {ai} from '@/ai/genkit';
import {z} from 'zod';

const QuizQuestionSchema = z.object({
  question: z.string().describe('A pergunta a ser feita ao usuário.'),
  options: z.array(z.string()).length(4).describe('Uma lista de 4 possíveis respostas.'),
  answer: z.string().describe('A resposta correta para a pergunta.'),
});

export type QuizQuestion = z.infer<typeof QuizQuestionSchema>;

const GenerateQuizInputSchema = z.object({
    count: z.number().min(1).max(10).describe("O número de perguntas a serem geradas."),
    existingQuestions: z.array(z.string()).describe("Uma lista de perguntas existentes para evitar duplicação.")
});

export type GenerateQuizInput = z.infer<typeof GenerateQuizInputSchema>;

const QuizOutputSchema = z.object({
    questions: z.array(QuizQuestionSchema)
});

export async function generateQuizQuestions(input: GenerateQuizInput): Promise<QuizQuestion[]> {
  const result = await quizFlow(input);
  return result.questions;
}

const prompt = ai.definePrompt({
  name: 'quizPrompt',
  input: {schema: GenerateQuizInputSchema},
  output: {schema: QuizOutputSchema},
  prompt: `Você é um especialista em oftalmologia e percepção de cores. Gere um conjunto de {{count}} perguntas de quiz de múltipla escolha sobre daltonismo, percepção de cores ou a biologia do olho. As perguntas devem ser interessantes, educativas e únicas.

Evite gerar perguntas sobre os seguintes tópicos, pois eles já foram usados:
{{#each existingQuestions}}
- {{{this}}}
{{/each}}

Para cada pergunta, forneça quatro opções e indique a resposta correta.`,
});

const quizFlow = ai.defineFlow(
  {
    name: 'quizFlow',
    inputSchema: GenerateQuizInputSchema,
    outputSchema: QuizOutputSchema,
  },
  async (input) => {
    const {output} = await prompt(input);
    return output!;
  }
);

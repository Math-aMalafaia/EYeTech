
'use server';
/**
 * @fileOverview Um fluxo de IA para gerar perguntas de quiz sobre daltonismo.
 *
 * - generateQuestions - Gera um lote de perguntas de múltipla escolha.
 * - Question - O tipo para uma única pergunta do quiz.
 * - GenerateInput - O tipo de entrada para a função de geração.
 */

import {ai} from '@/ai/genkit';
import {z} from 'zod';

const QuestionSchema = z.object({
  question: z.string().describe('A pergunta a ser feita ao usuário.'),
  options: z.array(z.string()).length(4).describe('Uma lista de 4 possíveis respostas.'),
  answer: z.string().describe('A resposta correta para a pergunta.'),
});

export type Question = z.infer<typeof QuestionSchema>;

const GenerateInputSchema = z.object({
    count: z.number().min(1).max(10).describe("O número de perguntas a serem geradas."),
    existingQuestions: z.array(z.string()).describe("Uma lista de perguntas existentes para evitar duplicação.")
});

export type GenerateInput = z.infer<typeof GenerateInputSchema>;

const OutputSchema = z.object({
    questions: z.array(QuestionSchema)
});

export async function generateQuestions(input: GenerateInput): Promise<Question[]> {
  const result = await quizFlow(input);
  return result.questions;
}

const quizPrompt = ai.definePrompt({
  name: 'quizPrompt',
  input: {schema: GenerateInputSchema},
  output: {schema: OutputSchema},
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
    inputSchema: GenerateInputSchema,
    outputSchema: OutputSchema,
  },
  async (input) => {
    const {output} = await quizPrompt(input);
    return output!;
  }
);

    
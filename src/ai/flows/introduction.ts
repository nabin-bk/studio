'use server';

import {z} from 'zod';
import {ai} from '../genkit';

export async function generateIntroduction(input: { tone: 'friendly' | 'professional', topic: string }): Promise<string> {
  return generateIntroductionFlow(input);
}

const generateIntroductionFlow = ai.defineFlow(
  {
    name: 'generateIntroductionFlow',
    inputSchema: z.object({
      tone: z.enum(['friendly', 'professional']),
      topic: z.string().describe('The name of the person or company to address.'),
    }),
    outputSchema: z.string(),
  },
  async ({tone, topic}) => {
    const prompt = `You are a developer writing an introduction on your portfolio website. Write a short, personalized introduction message addressed to "${topic}". The tone of the message should be ${tone}. Keep it under 50 words and be creative.`;

    const {text} = await ai.generate({
      prompt: prompt,
    });

    return text;
  }
);
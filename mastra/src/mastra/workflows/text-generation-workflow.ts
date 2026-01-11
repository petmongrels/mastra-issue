import { createWorkflow, createStep } from '@mastra/core/workflows';
import { z } from 'zod';
import { openaiAgent } from '../agents/openai-agent';

const generateTextStep = createStep({
  id: 'generateText',
  inputSchema: z.object({
    prompt: z.string(),
  }),
  outputSchema: z.object({
    text: z.string(),
    tokensUsed: z.number(),
  }),
  execute: async ({ inputData }) => {
    const { prompt } = inputData;

    const response = await openaiAgent.generate(prompt);

    return {
      text: response.text,
      tokensUsed: response.usage?.totalTokens || 0,
    };
  },
});

export const textGenerationWorkflow = createWorkflow({
  name: 'text-generation-workflow',
  inputSchema: z.object({
    prompt: z.string().describe('The prompt to send to the AI'),
  }),
  outputSchema: z.object({
    text: z.string(),
    tokensUsed: z.number(),
  }),
})
  .then(generateTextStep)
  .commit();

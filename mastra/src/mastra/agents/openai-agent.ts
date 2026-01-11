import { Agent } from '@mastra/core/agent';

export const openaiAgent = new Agent({
  id: 'openai-assistant',
  name: 'OpenAI Assistant',
  instructions: `You are a helpful AI assistant powered by OpenAI.
You can answer questions, provide information, and help with various tasks.
Be concise, accurate, and friendly in your responses.`,
  model: 'openai/gpt-4o-mini',
});

export const openaiAgentWithSchema = new Agent({
  id: 'openai-structured-assistant',
  name: 'OpenAI Structured Assistant',
  instructions: `You are a helpful AI assistant that provides structured responses.
Extract key information and present it in a structured format.`,
  model: 'openai/gpt-4o-mini',
});

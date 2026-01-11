import { mastra } from './mastra';

async function example() {
  const agent = mastra.getAgent('openai-assistant');

  const response = await agent.generate('What are the best practices for gardening?');

  console.log('Response:', response.text);
}

example().catch(console.error);

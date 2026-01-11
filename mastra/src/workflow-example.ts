import { mastra } from './mastra';

async function workflowExample() {
  const workflow = mastra.getWorkflow('textGenerationWorkflow');

  const run = await workflow.createRun();

  const result = await run.start({
    inputData: {
      prompt: 'What are the top 3 gardening tips for beginners?',
    },
  });

  console.log('Workflow Result:', result);
  console.log('Generated Text:', result.text);
  console.log('Tokens Used:', result.tokensUsed);
}

workflowExample().catch(console.error);

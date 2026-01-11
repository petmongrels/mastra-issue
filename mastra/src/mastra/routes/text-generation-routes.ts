import { registerApiRoute } from '@mastra/core/server';

const TEXT_GENERATION_WORKFLOW_KEY = 'textGenerationWorkflow';
const TEXT_GENERATION_WORKFLOW_ID = 'text-generation-workflow';

export const textGenerationRoutes = [
  registerApiRoute('/workflows/text-generation/run', {
    method: 'POST',
    handler: async (c) => {
      try {
        const mastra = c.get('mastra');
        const body = await c.req.json();
        const { prompt } = body || {};

        if (!prompt) {
          return c.json({ error: 'prompt is required' }, 400);
        }

        const workflow =
          mastra.getWorkflow(TEXT_GENERATION_WORKFLOW_KEY) ||
          mastra.getWorkflow(TEXT_GENERATION_WORKFLOW_ID);

        if (!workflow) {
          return c.json({ error: 'text-generation-workflow not found' }, 404);
        }

        const run = await workflow.createRun();
        const result = await run.start({ inputData: { prompt } });

        return c.json({
          success: true,
          workflowName: workflow.name,
          result,
        });
      } catch (error) {
        console.error('Text generation workflow execution error:', error);
        return c.json(
          {
            success: false,
            error: error instanceof Error ? error.message : 'Failed to execute text generation workflow',
          },
          500
        );
      }
    },
  }),
];

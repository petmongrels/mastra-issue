import { Mastra } from '@mastra/core/mastra';
import { openaiAgent, openaiAgentWithSchema } from './agents/openai-agent';
import { textGenerationWorkflow } from './workflows/text-generation-workflow';
import { workflowRoutes } from './routes/workflow-routes';
import { textGenerationRoutes } from './routes/text-generation-routes';

export const mastra = new Mastra({
  agents: {
    openaiAgent,
    openaiAgentWithSchema,
  },
  tools: {},
  workflows: {
    textGenerationWorkflow,
  },
  server: {
    apiRoutes: [...workflowRoutes, ...textGenerationRoutes],
  },
});

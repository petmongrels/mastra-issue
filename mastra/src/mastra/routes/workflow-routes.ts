import { registerApiRoute } from '@mastra/core/server';

export const workflowRoutes = [
  registerApiRoute('/workflows/run', {
    method: 'POST',
    handler: async (c) => {
      try {
        const mastra = c.get('mastra');
        const body = await c.req.json();
        const { workflowName, inputData } = body;

        if (!workflowName) {
          return c.json({ error: 'workflowName is required' }, 400);
        }

        const workflow = mastra.getWorkflow(workflowName);

        if (!workflow) {
          return c.json({ error: 'Workflow not found' }, 404);
        }

        const run = await workflow.createRun();
        const result = await run.start({ inputData });

        return c.json({
          success: true,
          workflowName,
          result,
        });
      } catch (error) {
        console.error('Workflow execution error:', error);
        return c.json(
          {
            success: false,
            error: error instanceof Error ? error.message : 'Failed to execute workflow',
          },
          500
        );
      }
    },
  }),
  registerApiRoute('/workflows/step/execute', {
    method: 'POST',
    handler: async (c) => {
      try {
        const mastra = c.get('mastra');
        const body = await c.req.json();
        const { workflowName, stepId, inputData } = body;

        if (!workflowName) {
          return c.json({ error: 'workflowName is required' }, 400);
        }

        if (!stepId) {
          return c.json({ error: 'stepId is required' }, 400);
        }

        const workflow = mastra.getWorkflow(workflowName);

        if (!workflow) {
          return c.json({ error: 'Workflow not found' }, 404);
        }

        const run = await workflow.createRun();
        const result = await run.start({ inputData });

        return c.json({
          success: true,
          workflowName,
          stepId,
          result,
        });
      } catch (error) {
        console.error('Workflow step execution error:', error);
        return c.json(
          {
            success: false,
            error: error instanceof Error ? error.message : 'Failed to execute workflow step',
          },
          500
        );
      }
    },
  }),

  registerApiRoute('/workflows/list', {
    method: 'GET',
    handler: async (c) => {
      try {
        const mastra = c.get('mastra');
        const workflows = Object.values(mastra.listWorkflows() || {});

        return c.json({
          workflows: workflows.map((w) => ({
            name: w.name,
          })),
        });
      } catch (error) {
        console.error('Error listing workflows:', error);
        return c.json(
          {
            success: false,
            error: 'Failed to list workflows',
          },
          500
        );
      }
    },
  }),

  registerApiRoute('/workflows/details', {
    method: 'GET',
    handler: async (c) => {
      try {
        const mastra = c.get('mastra');
        const workflowName = c.req.query('name');

        if (!workflowName) {
          return c.json({ error: 'name query parameter is required' }, 400);
        }

        const workflow = mastra.getWorkflow(workflowName);

        if (!workflow) {
          return c.json({ error: 'Workflow not found' }, 404);
        }

        return c.json({
          name: workflow.name,
          steps: Object.keys(workflow.steps || {}),
        });
      } catch (error) {
        console.error('Error getting workflow:', error);
        return c.json(
          {
            success: false,
            error: 'Failed to get workflow',
          },
          500
        );
      }
    },
  }),
];

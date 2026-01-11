# Mastra Custom API Routes

Custom API routes served by the Mastra server (http://localhost:4111).

## Available Endpoints

### 1. List All Workflows
**GET** `/workflows/list`

Returns a list of all available workflows.

**Response:**
```json
{
  "workflows": [
    { "name": "textGenerationWorkflow" }
  ]
}
```

**Example:**
```bash
curl http://localhost:4111/workflows/list
```

---

### 2. Get Workflow Details
**GET** `/workflows/details?name=workflowName`

Get details about a specific workflow including its steps.

**Query Parameters:**
- `name` - Name of the workflow

**Response:**
```json
{
  "name": "textGenerationWorkflow",
  "steps": ["generateText"]
}
```

**Example:**
```bash
curl "http://localhost:4111/workflows/details?name=textGenerationWorkflow"
```

---

### 3. Run Complete Workflow
**POST** `/workflows/run`

Execute the entire workflow with provided input data.

**Request Body:**
```json
{
  "workflowName": "textGenerationWorkflow",
  "inputData": {
    "prompt": "What are the best practices for gardening?"
  }
}
```

**Response:**
```json
{
  "success": true,
  "workflowName": "textGenerationWorkflow",
  "result": {
    "text": "Generated text from AI...",
    "tokensUsed": 150
  }
}
```

**Example:**
```bash
curl -X POST http://localhost:4111/workflows/run \
  -H "Content-Type: application/json" \
  -d '{
    "workflowName": "textGenerationWorkflow",
    "inputData": {
      "prompt": "What are 3 tips for growing tomatoes?"
    }
  }'
```

---

### 4. Execute Workflow Step
**POST** `/workflows/step/execute`

Execute a specific step within a workflow.

**Request Body:**
```json
{
  "workflowName": "textGenerationWorkflow",
  "stepId": "generateText",
  "inputData": {
    "prompt": "What are the best practices for gardening?"
  }
}
```

**Response:**
```json
{
  "success": true,
  "workflowName": "textGenerationWorkflow",
  "stepId": "generateText",
  "result": {
    "text": "Generated text from AI...",
    "tokensUsed": 150
  }
}
```

**Example:**
```bash
curl -X POST http://localhost:4111/workflows/step/execute \
  -H "Content-Type: application/json" \
  -d '{
    "workflowName": "textGenerationWorkflow",
    "stepId": "generateText",
    "inputData": {
      "prompt": "How to water succulents?"
    }
  }'
```

---

## Error Responses

All endpoints return appropriate HTTP status codes and error messages:

**400 Bad Request:**
```json
{
  "error": "workflowName is required"
}
```

**404 Not Found:**
```json
{
  "error": "Workflow not found"
}
```

**500 Internal Server Error:**
```json
{
  "success": false,
  "error": "Failed to execute workflow"
}
```

---

## Integration with Frontend

These routes can be called from your React frontend using fetch or axios:

```typescript
// Run workflow
const response = await fetch('http://localhost:4111/workflows/run', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({
    workflowName: 'textGenerationWorkflow',
    inputData: { prompt: 'Your prompt here' }
  })
});

const data = await response.json();
console.log(data.result);
```

---

## Notes

- These routes are served by the Mastra server (not the Express server)
- Mastra server runs on port 4111 by default
- Routes are registered in `src/mastra/index.ts` using `registerApiRoute` from `@mastra/core/server`

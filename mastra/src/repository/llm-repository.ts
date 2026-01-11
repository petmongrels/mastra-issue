import { createLogger } from '@mastra/core/logger';
import type { LLMRequest, LLMResponse } from '../domain/llm-message';

const logger = createLogger({ type: 'CONSOLE' });

export class LLMRepository {
  async chat(request: LLMRequest): Promise<LLMResponse> {
    const model = request.model || 'gpt-4o-mini';

    try {
      logger.info('Making LLM chat request', { model, messageCount: request.messages.length });

      const response: LLMResponse = {
        content: '',
        model,
      };

      return response;
    } catch (error) {
      logger.error('LLM chat request failed', { error });
      throw error;
    }
  }
}

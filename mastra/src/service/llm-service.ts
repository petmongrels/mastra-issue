import type { LLMRequest, LLMResponse } from '../domain/llm-message';
import { LLMRepository } from '../repository/llm-repository';

export class LLMService {
  private repository: LLMRepository;

  constructor() {
    this.repository = new LLMRepository();
  }

  async chat(request: LLMRequest): Promise<LLMResponse> {
    return this.repository.chat(request);
  }

  async generate(prompt: string, model?: string): Promise<string> {
    const response = await this.repository.chat({
      messages: [{ role: 'user', content: prompt }],
      model,
    });
    return response.content;
  }
}

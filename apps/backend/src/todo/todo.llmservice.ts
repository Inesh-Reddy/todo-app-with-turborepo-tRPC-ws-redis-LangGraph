import { Injectable } from '@nestjs/common';
import { ChatOpenAI } from '@langchain/openai';
import { HumanMessage, SystemMessage } from '@langchain/core/messages';

export type LlmResponse = {
  description: string;
  priority: string;
};

@Injectable()
export class TodollmService {
  private model: ChatOpenAI;

  constructor() {
    this.model = new ChatOpenAI({
      model: 'gpt-4',
    });
  }

  async createDescription(title: string): Promise<LlmResponse> {
    try {
      console.log('Generating description for title:', title);

      const messages = [
        new SystemMessage(
          `Write a concise, user-friendly description for a TODO item titled: "${title}". Keep it under 100 characters and make it actionable.`,
        ),
        new HumanMessage(title),
      ];

      const llmdescription = await this.model.invoke(messages);

      const messages2 = [
        new SystemMessage(
          `Determine the priority level for a TODO item titled: "${title}" with description: "${llmdescription.content as string}". Return only one word: "high", "medium", or "low".`,
        ),
        new HumanMessage(title),
      ];

      const llmpriority = await this.model.invoke(messages2);

      const result: LlmResponse = {
        description: (llmdescription.content as string).trim(),
        priority: (llmpriority.content as string).trim().toLowerCase(),
      };

      console.log('LLM generated result:', result);
      return result;
    } catch (error) {
      console.error('Error generating LLM content:', error);
      // Fallback in case LLM fails
      return {
        description: `Complete task: ${title}`,
        priority: 'medium',
      };
    }
  }
}

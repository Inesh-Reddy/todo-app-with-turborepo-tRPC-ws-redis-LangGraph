import { Injectable } from '@nestjs/common';
import { ChatOpenAI } from '@langchain/openai';
import { HumanMessage, SystemMessage } from '@langchain/core/messages';

const model = new ChatOpenAI({ model: 'gpt-4' });

export type llmResponse = {
  description: string;
  priority: string;
};

@Injectable()
export class TodollmService {
  async createDescription(title: string): Promise<llmResponse> {
    const messages = [
      new SystemMessage(
        `Write a concise, user-friendly description for a TODO item titled: ${title}`,
      ),
      new HumanMessage(title),
    ];

    const llmdescription = await model.invoke(messages);

    const messages2 = [
      new SystemMessage(
        `Write a concise, priority in { "high", "medium", "low" } for a TODO item titled: ${title} and description: ${llmdescription.content as string}`,
      ),
      new HumanMessage(title),
    ];
    const llmpriority = await model.invoke(messages2);

    const result: llmResponse = {
      description: llmdescription.content as string,
      priority: llmpriority.content as string,
    };

    return result;
  }
}

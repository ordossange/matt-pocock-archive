import { google } from '@ai-sdk/google';
import { tavily } from '@tavily/core';
import {
  convertToModelMessages,
  stepCountIs,
  streamText,
  tool,
  type InferUITools,
  type UIMessage,
} from 'ai';
import { z } from 'zod';

// NOTE: We define a type for the UI message
// that includes the tools, using the InferUITools
// utility type.
export type MyUIMessage = UIMessage<
  never,
  never,
  InferUITools<typeof tools>
>;

const tavilyClient = tavily({
  apiKey: process.env.TAVILY_API_KEY,
});

const tools = {
  searchWeb: tool({
    description: 'Search the web for information',
    inputSchema: z.object({
      q: z.string().describe('The query to search the web for'),
    }),
    execute: async ({ q }) => {
      const result = await tavilyClient.search(q, {
        maxResults: 5,
      });

      return result.results.map((result) => ({
        title: result.title,
        url: result.url,
        publishedDate: result.publishedDate,
        content: result.content,
      }));
    },
  }),
};

export const POST = async (req: Request): Promise<Response> => {
  const body: { messages: UIMessage[] } = await req.json();
  const { messages } = body;

  const result = streamText({
    model: google('gemini-2.0-flash'),
    system: `
      You are a research assistant.

      You can search the web for information using the searchWeb tool.

      Before you begin searching, assess whether the user's query requires a breadth-first or depth-first search.
      
      Create a plan before you begin searching.

      Use markdown links to format the results of the searchWeb tool.

      The current date is ${new Date().toISOString()}.
    `,
    messages: convertToModelMessages(messages),
    tools,
    stopWhen: stepCountIs(10),
  });

  return result.toUIMessageStreamResponse();
};

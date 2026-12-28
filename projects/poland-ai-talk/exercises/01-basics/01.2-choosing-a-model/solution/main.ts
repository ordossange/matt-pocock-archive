import { anthropic } from '@ai-sdk/anthropic';
import { streamText } from 'ai';

const result = await streamText({
  // NOTE: We replaced it with 'anthropic'.
  model: anthropic('claude-3-7-sonnet-20250219'),
  prompt: `
    Give the first paragraph of a story about an imaginary planet.
  `,
});

for await (const chunk of result.textStream) {
  process.stdout.write(chunk);
}

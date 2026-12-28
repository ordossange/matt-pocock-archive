import { google } from '@ai-sdk/google';
import { streamText } from 'ai';

const result = await streamText({
  // TODO: Replace with an Anthropic model.
  model: google('gemini-2.0-flash'),
  prompt: `
    Give the first paragraph of a story about an imaginary planet.
  `,
});

for await (const chunk of result.textStream) {
  process.stdout.write(chunk);
}

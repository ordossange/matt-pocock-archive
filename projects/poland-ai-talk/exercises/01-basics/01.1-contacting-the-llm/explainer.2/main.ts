import { google } from '@ai-sdk/google';
import { streamObject, streamText } from 'ai';
import z from 'zod';

const result = streamText({
  model: google('gemini-2.0-flash'),
  prompt: `
    Give the first paragraph of a story about an imaginary planet.
  `,
});

console.log('streamText:');
for await (const chunk of result.textStream) {
  process.stdout.write(chunk);
}
console.log('\n');

const objectResult = streamObject({
  model: google('gemini-2.0-flash'),
  prompt: `
    Give me an array of key facts from the following text:

    ${await result.text}

    Remove all flowerly language. Speak as if you are a scientist.
  `,
  schema: z.object({
    facts: z
      .array(z.string())
      .describe('An array of key facts from the text.'),
  }),
});

console.log('streamObject:');
for await (const chunk of objectResult.partialObjectStream) {
  console.log(chunk);
}
console.log('\n');

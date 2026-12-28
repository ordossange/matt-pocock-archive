import { google } from '@ai-sdk/google';
import { generateObject, generateText, streamText } from 'ai';
import z from 'zod';

const result = await generateText({
  model: google('gemini-2.0-flash'),
  prompt: `
    Give the first paragraph of a story about an imaginary planet.
  `,
});

console.log('generateText:');
console.log(result.text);

const objectResult = await generateObject({
  model: google('gemini-2.0-flash'),
  prompt: `
    Give me an array of key facts from the following text:

    ${result.text}

    Remove all flowerly language. Speak as if you are a scientist.
  `,
  schema: z.object({
    facts: z
      .array(z.string())
      .describe('An array of key facts from the text.'),
  }),
});

console.log('generateObject:');
console.log(objectResult.object);

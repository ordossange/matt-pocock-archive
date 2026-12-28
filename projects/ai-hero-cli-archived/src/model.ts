import { anthropic } from '@ai-sdk/anthropic';
import type { Config } from './config.ts';
import type { LanguageModelV1 } from 'ai';
import { openai } from '@ai-sdk/openai';
import { google } from '@ai-sdk/google';

export const getModel = (
  config: Config,
): {
  thoughts: LanguageModelV1;
  score: LanguageModelV1;
} => {
  switch (config.provider) {
    case 'anthropic':
      process.env.ANTHROPIC_API_KEY = config.apiKey;
      return {
        thoughts: anthropic('claude-4-sonnet-20250514'),
        score: anthropic('claude-3-5-haiku-latest'),
      };
    case 'openai':
      process.env.OPENAI_API_KEY = config.apiKey;
      return {
        thoughts: openai('gpt-4o'),
        score: openai('gpt-4o-mini'),
      };
    case 'google':
      process.env.GOOGLE_GENERATIVE_AI_API_KEY = config.apiKey;
      return {
        thoughts: google('gemini-2.5-flash-preview-04-17'),
        score: google('gemini-2.5-flash-preview-04-17'),
      };
  }
};

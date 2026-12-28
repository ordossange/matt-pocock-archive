import { homedir } from 'os';
import path from 'path';
import { readFileSync, writeFileSync, existsSync } from 'fs';
import * as z from '@zod/mini';
import * as c from '@clack/prompts';

const configSchema = z.object({
  provider: z.enum(['anthropic', 'openai', 'google']),
  apiKey: z.string(),
});

const CONFIG_LOCATION = path.join(homedir(), '.ai-hero-config.json');

export type Config = z.output<typeof configSchema>;

export function readConfig(): Config | null {
  if (!existsSync(CONFIG_LOCATION)) {
    return null;
  }

  const configData = readFileSync(CONFIG_LOCATION, 'utf-8');
  const parsed = configSchema.parse(JSON.parse(configData));
  return parsed;
}

export function writeConfig(config: Config): void {
  const configData = JSON.stringify(config, null, 2);
  writeFileSync(CONFIG_LOCATION, configData, 'utf-8');
}

export async function setupConfig(): Promise<Config> {
  const provider = await c.select({
    message: 'Which AI provider do you want to use?',
    options: [
      { label: 'Anthropic', value: 'anthropic' },
      { label: 'OpenAI', value: 'openai' },
      { label: 'Google', value: 'google' },
    ],
  });

  if (c.isCancel(provider)) {
    throw new Error('User cancelled');
  }

  const apiKey = await c.password({
    message: 'Enter your API key',
    mask: '*',
  });

  if (c.isCancel(apiKey)) {
    throw new Error('User cancelled');
  }

  writeConfig({ provider, apiKey });

  return { provider, apiKey };
}

export function setupConfigIfNeeded(): Promise<Config> {
  const config = readConfig();
  if (config) {
    return Promise.resolve(config);
  }

  return setupConfig();
}

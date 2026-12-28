import * as c from '@clack/prompts';
import { generateText, smoothStream, streamText, type CoreMessage } from 'ai';
import { Command } from 'commander';
import { readFileSync } from 'fs';
import { readFile } from 'fs/promises';
import { parse } from 'jsonc-parser';
import path from 'path';
import type { CompilerOptions } from 'typescript';
import { setupConfig, setupConfigIfNeeded } from './config.ts';
import { getModel } from './model.ts';

export const command = new Command();

const getDocsForTSConfigOption = (option: keyof CompilerOptions) => {
  try {
    return readFileSync(
      path.resolve(import.meta.dirname, `../docs/tsconfig/${option}.md`),
      'utf8',
    );
  } catch (error) {
    c.log.warn(`No docs found for ${option}`);
    return '';
  }
};

command
  .command('hows-my-tsconfig [tsconfig-path]')
  .action(async (tsconfigPath = 'tsconfig.json') => {
    c.intro("OK, let's check your tsconfig.json for you.");

    const config = await setupConfigIfNeeded();

    const models = getModel(config);

    const tsconfig = await readFile(tsconfigPath, 'utf8');

    const parsedTsconfig = parse(tsconfig);

    const compilerOptions = parsedTsconfig.compilerOptions as CompilerOptions;

    if (!compilerOptions) {
      c.log.error('No compilerOptions found in tsconfig.json');
      c.outro();
      return;
    }

    const docs = Object.keys(compilerOptions).map((option) => {
      return {
        option,
        docs: getDocsForTSConfigOption(option as keyof CompilerOptions),
      };
    });

    const system = readFileSync(
      path.resolve(import.meta.dirname, '../prompts/hows-my-tsconfig.md'),
      'utf8',
    ).replace(
      '{{docs}}',
      docs.map((doc) => `### ${doc.option}\n\n${doc.docs}`).join('\n\n'),
    );

    const messages: CoreMessage[] = [
      {
        role: 'system',
        content: system,
      },
      {
        role: 'user',
        content: tsconfig,
      },
    ];

    const thoughts = streamText({
      model: models.thoughts,
      messages,
      onError: ({ error }) => {
        if (error instanceof Error) {
          c.log.error(error.message);
        } else {
          c.log.error('An unknown error occurred');
        }
      },
      experimental_transform: [
        smoothStream({
          chunking: 'word',
        }),
      ],
    });

    await c.stream.message(thoughts.textStream);

    messages.push({
      role: 'assistant',
      content: await thoughts.text,
    });

    const score = await generateText({
      model: models.score,
      system: readFileSync(
        path.resolve(
          import.meta.dirname,
          '../prompts/hows-my-tsconfig-score.md',
        ),
        'utf8',
      ),
      prompt: await thoughts.text,
    });

    c.log.success(await score.text);

    messages.push({
      role: 'assistant',
      content: score.text,
    });

    while (true) {
      const response = await c.text({
        message: 'Ask a question',
        placeholder: '',
      });

      if (c.isCancel(response)) {
        break;
      }

      messages.push({
        role: 'user',
        content: response,
      });

      const followup = streamText({
        model: models.thoughts,
        messages,
      });

      await c.stream.message(followup.textStream);

      messages.push({
        role: 'assistant',
        content: await followup.text,
      });
    }

    c.outro('Goodbye!');
  });

command
  .command('setup')
  .description('Setup the AI Hero CLI with the AI you want to use')
  .action(async () => {
    await setupConfig();
    c.outro('Setup complete');
  });

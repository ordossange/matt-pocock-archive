import { google } from '@ai-sdk/google';
import { streamObject } from 'ai';
import { readFileSync } from 'fs';
import path from 'path';
import { z } from 'zod';

const invoicePath = path.join(
  import.meta.dirname,
  './invoice-1.pdf',
);

const result = await streamObject({
  model: google('gemini-2.5-flash'),
  system: `You are a helpful assistant that extracts data from invoices.
    You will receive an invoice.
    Please extract the data from the invoice.
    `,
  schema: z
    .object({
      total: z
        .number()
        .describe('The total amount of the invoice.'),
      currency: z
        .string()
        .describe('The currency of the total amount.'),
      invoiceNumber: z.string().describe('The invoice number.'),
      companyAddress: z
        .string()
        .describe(
          'The address of the company or person issuing the invoice.',
        ),
      companyName: z
        .string()
        .describe(
          'The name of the company issuing the invoice.',
        ),
      invoiceeAddress: z
        .string()
        .describe(
          'The address of the company or person receiving the invoice.',
        ),
    })
    .describe('The extracted data from the invoice.'),
  messages: [
    {
      role: 'user',
      content: [
        {
          type: 'file',
          data: readFileSync(invoicePath),
          mediaType: 'application/pdf',
          filename: 'invoice.pdf',
        },
      ],
    },
  ],
});

for await (const chunk of result.partialObjectStream) {
  console.clear();
  console.log(chunk);
}

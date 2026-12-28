import React from 'react';
import { Loader2, SearchIcon } from 'lucide-react';
import ReactMarkdown from 'react-markdown';
import type { MyUIMessage } from '../api/chat.ts';

export const Wrapper = (props: {
  children: React.ReactNode;
}) => {
  return (
    <div className="flex flex-col w-full max-w-md py-24 mx-auto stretch">
      {props.children}
    </div>
  );
};

export const Message = ({
  role,
  parts,
}: {
  role: string;
  parts: MyUIMessage['parts'];
}) => {
  const prefix = role === 'user' ? 'User: ' : 'AI: ';

  return (
    <div className="flex flex-col gap-2 my-6">
      <p className="text-sm text-gray-400">{prefix}</p>
      {parts.map((part) => {
        if (part.type === 'text') {
          return (
            <div className="prose prose-invert">
              <ReactMarkdown>{part.text}</ReactMarkdown>
            </div>
          );
        }
        if (part.type === 'tool-searchWeb') {
          if (
            part.state === 'input-available' ||
            part.state === 'output-available'
          ) {
            return (
              <div className="p-4 bg-gray-800 rounded space-y-4">
                <div className="flex items-center gap-2">
                  {part.state === 'output-available' && (
                    <SearchIcon className="size-6" />
                  )}
                  {part.state === 'input-available' && (
                    <Loader2 className="size-6 animate-spin" />
                  )}
                  <p className="text-gray-300 text-sm">
                    {part.input.q}
                  </p>
                </div>
                {part.state === 'output-available' && (
                  <div className="flex flex-col gap-3">
                    {part.output.map((result) => (
                      <a
                        key={result.url}
                        href={result.url}
                        className="flex items-center gap-2"
                      >
                        <img
                          src={`https://www.google.com/s2/favicons?domain=${new URL(result.url).hostname}`}
                          className="w-6 h-6"
                        />
                        <p className="text-gray-400 text-xs">
                          {result.title}
                        </p>
                      </a>
                    ))}
                  </div>
                )}
              </div>
            );
          }
        }
      })}
    </div>
  );
};

export const ChatInput = ({
  input,
  onChange,
  onSubmit,
  disabled,
}: {
  input: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  onSubmit: (e: React.FormEvent) => void;
  disabled?: boolean;
}) => (
  <form onSubmit={onSubmit}>
    <input
      className={`fixed bottom-0 w-full max-w-md p-2 mb-8 border-2 border-zinc-700 rounded shadow-xl bg-gray-800 ${
        disabled ? 'opacity-50 cursor-not-allowed' : ''
      }`}
      value={input}
      placeholder={
        disabled
          ? 'Please handle tool calls first...'
          : 'Say something...'
      }
      onChange={onChange}
      disabled={disabled}
      autoFocus
    />
  </form>
);

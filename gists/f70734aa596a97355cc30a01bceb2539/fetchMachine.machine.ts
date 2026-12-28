import { Machine, assign } from 'xstate';
import { FetchOptions } from './fetchMachine.machine.typed';

export type MessageStatus = { status: string };

export type FetchEvent =
  | {
      type: 'done.invoke.fetchData';
      data: Response;
    }
  | {
      type: 'done.invoke.parseJson';
      data: MessageStatus;
    }
  | {
      type: 'error.platform.fetchData';
      data: { message: string };
    }
  | {
      type: 'error.platform.parseJson';
      data: { message: string };
    }
  | {
      type: 'START';
      remoteSystem: string;
      messageId: string;
    }
  | {
      type: 'endSuccessful';
      messageStatus: MessageStatus;
    };

interface FetchStateSchema {
  states: {
    idle: {};
    loading: {};
    parsing: {};
    notFound: {};
    success: {};
    failure: {};
  };
}

interface FetchContext {
  response: Response | undefined;
  error: string;
  remoteSystem: string;
  messageId: string;
  messageStatus: MessageStatus | undefined;
}

export const fetchMachine = Machine<FetchContext, FetchStateSchema, FetchEvent>(
  {
    id: 'fetch',
    initial: 'idle',
    context: {
      messageStatus: undefined,
      response: undefined,
      error: '',
      remoteSystem: '',
      messageId: '',
    },
    states: {
      idle: {
        on: { START: 'loading' },
      },
      loading: {
        onEntry: 'setSearchParams',
        invoke: {
          src: 'fetchData',
          onDone: [
            {
              target: 'notFound',
              actions: 'setResponse',
              cond: 'isNotFound',
            },
            {
              target: 'parsing',
              actions: 'setResponse',
            },
          ],
          onError: {
            target: 'failure',
            actions: 'setError',
          },
        },
      },
      parsing: {
        invoke: {
          src: 'parseJson',
          onDone: {
            target: 'success',
            actions: 'setResult',
          },
          onError: {
            target: 'failure',
            actions: 'setError',
          },
        },
      },
      notFound: {
        on: { START: 'loading' },
      },
      success: {
        on: { START: 'loading' },
      },
      failure: {
        on: {
          START: 'loading',
        },
      },
    },
  },
);

const options: FetchOptions<FetchContext, FetchEvent> = {
  actions: {
    setSearchParams: assign((ctx, e) => {
      if (e.type === 'START') {
        return {
          remoteSystem: e.remoteSystem,
          messageId: e.messageId,
        };
      } else return ctx;
    }),
    setResult: assign((ctx, e) => {
      return { messageStatus: e.data };
    }),
    setResponse: assign((ctx, e) => ({
      response: e.data,
    })),
    setError: assign((ctx, event) => ({
      error: event.data.message,
    })),
  },
  services: {
    fetchData: async (_, e) => {
      const response = await fetch(
        `/api/v0/message/${e.remoteSystem}/${e.messageId}`,
        {
          method: 'Get',
          credentials: 'include',
        },
      );

      return response;
    },
    parseJson: (ctx, e) => {
      const resp = e.data;
      return resp.json();
    },
  },
  guards: {
    isNotFound: (ctx, e) => {
      const resp = e.data;
      return resp.status === 404;
    },
  },
};

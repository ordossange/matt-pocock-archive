import { Machine } from '@xstate/compiled';

interface Context {}

type Event = { type: 'DUMMY_TYPE' };

export const machine = Machine<Context, Event, 'firebaseMachine'>({
  initial: 'idle',
  states: {
    idle: {
      invoke: {
        src: 'callFirebaseFunction',
      },
    },
  },
});


  // Available variables:
  // - Machine
  // - interpret
  // - assign
  // - send
  // - sendParent
  // - spawn
  // - raise
  // - actions
  // - XState (all XState exports)
  
  const fetchMachine = Machine({
  id: 'fetchMachine',
  initial: 'idle',
  context: {
    errorMessage: '',
    data: undefined,
  },
  states: {
    idle: {
      on: {
        FETCH: 'fetching',
      },
    },
    fetching: {
      invoke: {
        src: 'fetchData',
        onDone: {
          target: 'success',
          actions: assign((context, event) => ({
            data: event.data,
          })),
        },
        onError: {
          target: 'errored',
          actions: assign((context, event) => ({
            errorMessage: event.data,
          })),
        },
      },
    },
    errored: {
      on: {
        FETCH: 'fetching',
      },
    },
    success: {
      on: {
        FETCH: 'fetching',
      },
    },
  },
});
  
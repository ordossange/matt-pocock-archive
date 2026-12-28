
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
  
  const machine = Machine({
  id: 'modalMachine',
  initial: 'closed',
  states: {
    closed: {
      on: {
        OPEN: {
          target: 'open',
        },
        TOGGLE: 'open',
      },
    },
    closing: {
      after: {
        500: 'closed',
      },
    },
    open: {
      on: {
        TOGGLE: 'closing',
        CLOSE: 'closing',
      },
    },
  },
});
  
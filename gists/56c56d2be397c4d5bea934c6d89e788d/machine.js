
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
    initial: 'closed',
    states: {
      open: {
        on: {
          CLOSE: 'closed'
        }
      },
      closed: {
        on: {
          OPEN: 'checking'
        }
      },
      checking: {
        invoke: {
          src: 'checkIfTheUserCanOpen',
          onDone: 'open'
        }
      }
    }
  });
  
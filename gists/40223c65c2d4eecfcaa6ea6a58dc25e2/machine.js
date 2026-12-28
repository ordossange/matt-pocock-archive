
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
    initial: 'pending',
    states: {
      pending: {
        type: 'parallel',
        onDone: 'done',
        states: {
          first: {
            initial: 'idle',
            states: {
              idle: {
                on: {
                  COMPLETE_FIRST: 'done'
                }
              },
              done: { type: 'final' }
            },
          },
          second: {
            initial: 'idle',
            states: {
              idle: {
                on: {
                  COMPLETE_SECOND: 'done'
                }
              },
              done: { type: 'final' }
            },
          }
        },
      },
      done: {}
    }
    
  });
  
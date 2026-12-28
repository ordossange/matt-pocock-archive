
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
  
  const roadMachine = Machine({
    initial: 'checkingTheRoad',
    context: {
      canCross: true
    },
    states: {
      checkingTheRoad: {
        on: {
          '': [{
            cond: (context) => context.canCross,
            target: 'crossing'
          }, {
            target: 'waiting'
          }]
        }
      },
      crossing: {},
      waiting: {
        on: {
          CHECK_AGAIN: 'checkingTheRoad'
        }
      }
    }
  });
  
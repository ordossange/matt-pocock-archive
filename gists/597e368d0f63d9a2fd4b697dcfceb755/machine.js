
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
  initial: 'checkingIfUserIsLoggedIn',
  states: {
    checkingIfUserIsLoggedIn: {
      invoke: {
        src: 'checkIfUserIsLoggedIn',
        onError: {
          target: 'loggedOut',
        },
        onDone: {
          target: 'loggedIn',
        },
      },
    },
    loggedIn: {
      initial: 'checkingRole',
      states: {
        checkingRole: {
          on: {
            REPORT_AGENCY_ADMIN: {
              target: 'agencyAdmin',
            },
            REPORT_DEVELOPER_ADMIN: {
              target: 'developerAdmin',
            },
            REPORT_SUPER_ADMIN: {
              target: 'superAdmin',
            },
            REPORT_AGENCY_AGENT: {
              target: 'agencyAgent',
            },
          },
          invoke: {
            src: 'checkUserRole',
            onError: {
              target: 'couldNotDetermineRole',
            },
          },
        },
        couldNotDetermineRole: {},
        agencyAdmin: {},
        agencyAgent: {},
        developerAdmin: {},
        superAdmin: {},
      },
    },
    loggedOut: {
      on: {
        LOG_IN: {
          target: 'loggedIn',
        },
      },
    },
  },
});
  
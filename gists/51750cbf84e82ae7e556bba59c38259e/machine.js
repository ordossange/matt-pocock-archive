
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
  initial: 'organisationSelected',
  states: {
    organisationSelected: {
      on: {
        CHOOSE_CURRENCY_BOOK: 'currencyBookSelected',
        CHOOSE_BUSINESS_UNIT: 'businessUnitSelected',
      },
    },
    businessUnitSelected: {
      initial: 'noUnitChosen',
      exit: [
        assign((context) => ({
          itemId: undefined,
        })),
      ],
      on: {
        MAKE_SUB_CHOICE: {
          target: '.unitChosen',
          actions: [
            assign((context, event) => ({
              itemId: event.id,
            })),
          ],
        },
        SELECT_ORGANISATION: 'organisationSelected',
        CHOOSE_CURRENCY_BOOK: 'currencyBookSelected',
      },
      states: {
        noUnitChosen: {},
        unitChosen: {},
      },
    },
    currencyBookSelected: {
      initial: 'noBookChosen',
      exit: [
        assign((context) => ({
          itemId: undefined,
        })),
      ],
      on: {
        SELECT_ORGANISATION: 'organisationSelected',
        CHOOSE_BUSINESS_UNIT: 'businessUnitSelected',
        MAKE_SUB_CHOICE: {
          target: '.bookChosen',
          actions: [
            assign((context, event) => ({
              itemId: event.id,
            })),
          ],
        },
      },
      states: {
        noBookChosen: {},
        bookChosen: {},
      },
    },
  },
});
  
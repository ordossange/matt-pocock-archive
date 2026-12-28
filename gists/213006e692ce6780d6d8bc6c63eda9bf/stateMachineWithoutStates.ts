interface Context {
  rowIndexOpen: number | 'none-open';
}

type Event =
  | { type: 'PRESS_ROW_EXPAND_BUTTON'; index: number }
  | {
      type: 'CLOSE_ALL_ROWS';
    };

export const expandableRowLogicMachine = Machine<
  Context,
  Event,
>(
  {
    id: 'jcapExpandableRowLogic',
    context: {
      rowIndexOpen: 'none-open',
    },
    on: {
      PRESS_ROW_EXPAND_BUTTON: [
        {
          cond: 'thisRowIsAlreadyOpen',
          actions: 'closeAllRows',
        },
        {
          actions: 'setRowOpenToContext',
        },
      ],
      CLOSE_ALL_ROWS: {
        actions: 'closeAllRows',
      },
    },
  },
  {
    guards: {
      thisRowIsAlreadyOpen: (context, event) => {
        return event.index === context.rowIndexOpen;
      },
    },
    actions: {
      closeAllRows: assign((context) => {
        return {
          rowIndexOpen: 'none-open',
        };
      }),
      setRowOpenToContext: assign((context, event) => {
        return {
          rowIndexOpen: event.index,
        };
      }),
    },
  },
);
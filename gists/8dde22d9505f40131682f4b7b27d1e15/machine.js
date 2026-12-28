const offlineQueueMachine = new Machine(
  {
    id: 'offlineQueue',
    initial: 'unknown',
    context: {
      currentJobRunning: false,
      offlineQueue: [],
      offlineRetryQueueBacklog: [],
      syncedElementsRequested: [],
      jobAttempts: 0,
    },
    states: {
      unknown: {
        on: {
          '': [
            {
              target: 'syncingData',
              cond: 'eitherQueueContainsJobs',
            },
            {
              target: 'idle',
            },
          ],
        },
      },
      idle: {
        on: {
          ADD_TO_QUEUE: {
            actions: ['addToOfflineQueue'],
            target: 'syncingData',
          },
          REQUEST_SYNC: {
            actions: ['addToSyncedElementsList'],
            target: 'syncingData',
          },
        },
      },
      syncingData: {
        initial: 'unknown',
        onDone: 'unknown',
        on: {
          ADD_TO_QUEUE: {
            actions: ['addToOfflineQueue'],
          },
          REQUEST_SYNC: {
            actions: ['addToSyncedElementsList'],
          },
        },
        states: {
          unknown: {
            on: {
              '': [
                {
                  target: 'sendingQueue',
                  cond: 'queueContainsJobs',
                },
                {
                  target: 'fetchingData',
                  cond: 'hasSyncBeenRequested',
                },
                { target: 'syncComplete' },
              ],
            },
          },
          fetchingData: {
            initial: 'fetching',
            states: {
              fetching: {
                on: {
                  FETCH_ERROR: 'error',
                  FETCH_FULFILLED: [
                    {
                      cond: 'queueContainsJobs',
                      target: 'interruptedByJob',
                    },
                    { target: 'fulfilledOne' },
                  ],
                },
              },
              fulfilledOne: {
                entry: ['removeFromSyncedElements'],
                on: {
                  '': [
                    {
                      cond: 'hasSyncBeenRequested',
                      target: 'fetching',
                    },
                    {
                      target: 'fulfilledAll',
                    },
                  ],
                },
              },
              fulfilledAll: {
                type: 'final',
              },
              interruptedByJob: {
                type: 'final',
              },
              error: {
                entry: ['reportToBugSnag', 'removeFromSyncedElements'],
                type: 'final',
              },
            },
            onDone: 'unknown',
          },
          sendingQueue: {
            initial: 'sending',
            states: {
              sending: {
                on: {
                  '': [
                    {
                      cond: 'offlineQueueErroredTooMuch',
                      target: 'tooManyErrors',
                    },
                  ],
                  SEND_ERROR: 'error',
                  SEND_SUCCESS: 'fulfilledOne',
                },
              },
              fulfilledOne: {
                entry: ['removeFromQueue', 'clearJobAttempts'],
                on: {
                  '': [
                    {
                      target: 'sending',
                      cond: 'queueContainsJobs',
                    },
                    {
                      target: 'fulfilledAll',
                    },
                  ],
                },
              },
              error: {
                entry: ['incrementJobAttempts'],
                on: {
                  '': [
                    {
                      cond: 'hasSyncBeenRequested',
                      target: 'tooManyErrors',
                    },
                  ],
                },
                after: {
                  2000: { target: 'sending' },
                },
              },
              tooManyErrors: {
                entry: [
                  'performRealmMigrationBackOneStep',
                  'notifyUser',
                  'reportToBugSnag',
                  'removeFromQueue',
                  'clearJobAttempts',
                  'addToOfflineQueueRetryBacklog',
                ],
                type: 'final',
              },
              fulfilledAll: {
                type: 'final',
              },
            },
            onDone: [
              {
                cond: 'hasSyncBeenRequested',
                target: 'fetchingData',
              },
              {
                target: 'syncComplete',
              },
            ],
          },
          syncComplete: {
            type: 'final',
          },
        },
      },
    },
  },
  {
    guards: {
      isCurrentJobRunning: context => context.currentJobRunning,
      eitherQueueContainsJobs: context =>
        context.offlineQueue.length > 0 ||
        context.syncedElementsRequested.length > 0,
      queueContainsJobs: context => context.offlineQueue.length > 0,
      hasSyncBeenRequested: context =>
        context.syncedElementsRequested.length > 0,
      offlineQueueErroredTooMuch: context => context.jobAttempts > 2,
    },
    actions: {
      addToOfflineQueue: assign((context, event) => ({
        offlineQueue: [...context.offlineQueue, event.payload],
      })),
      removeFromQueue: assign({
        offlineQueue: context =>
          context.offlineQueue.filter(
            (_, index, array) => index < array.length - 1
          ),
      }),
      removeFromSyncedElements: assign(context => ({
        syncedElementsRequested: context.syncedElementsRequested.filter(
          (_, index, array) => index < array.length - 1
        ),
      })),
      addToSyncedElementsList: assign({
        syncedElementsRequested: (context, event) => [
          ...context.syncedElementsRequested,
          event.payload,
        ],
      }),
      incrementJobAttempts: assign({
        jobAttempts: context => context.jobAttempts + 1,
      }),
      clearJobAttempts: assign({
        jobAttempts: 0,
      }),
      addToOfflineQueueRetryBacklog: assign({
        offlineRetryQueueBacklog: (context, event) => [
          ...context.offlineRetryQueueBacklog,
          event.payload,
        ],
      }),
    },
  }
);

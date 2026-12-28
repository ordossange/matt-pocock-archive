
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
  initial: 'loadingScript',
  id: 'matterportSdkMachine',
  states: {
    loadingScript: {
      invoke: {
        src: 'loadScript',
        onDone: {
          target: 'checkingIfIframeIsVisible',
        },
      },
    },
    checkingIfIframeIsVisible: {
      invoke: {
        src: 'checkIfIframeIsVisible',
        onDone: {
          target: 'loadingSdk',
        },
        onError: {
          target: 'waitingForIframeToBeVisible',
        },
      },
    },
    waitingForIframeToBeVisible: {
      on: {
        REPORT_IFRAME_IS_VISIBLE: 'loadingSdk',
      },
    },
    loadingSdk: {
      on: {
        REPORT_IFRAME_NOT_VISIBLE: 'waitingForIframeToBeVisible',
        SDK_LOADED: 'complete',
      },
      invoke: {
        src: 'loadSdk',
        onError: 'complete',
      },
    },
    complete: {
      entry: ['removeMattertagsIfRequired'],
      on: {
        LOAD_SWEEP: {
          actions: 'cacheSweepData',
        },
        RELOAD_SDK: 'loadingSdk',
        REPORT_IFRAME_IS_VISIBLE: 'loadingSdk',
      },
      invoke: {
        src: 'subscribeToSweepData',
      },
    },
  },
});
  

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
  initial: 'awaitingFile',
  id: 'csvUploadMachine',
  states: {
    awaitingFile: {
      initial: 'isGoodFormat',
      on: {
        UPLOAD_FILE: [
          {
            cond: 'fileIsCorrectlyFormatted',
            actions: ['assignFileToContext'],
            target: 'displayingFile',
          },
        ],
        REPORT_FILE_UPLOAD_ERROR: {
          target: '.isNotGoodFormat',
          actions: 'assignErrorToState',
        },
      },
      states: {
        isGoodFormat: {},
        isNotGoodFormat: {},
      },
    },
    displayingFile: {
      initial: 'validating',
      onDone: 'uploading',
      on: {
        START_FROM_BEGINNING: {
          target: 'awaitingFile',
          actions: ['clearRowsFromContext'],
        },
      },
      states: {
        validating: {
          invoke: {
            src: 'asyncValidateRows',
            onDone: [
              {
                cond: 'areAllRowsValid',
                target: 'goodToGo',
              },
              {
                target: 'rowsHaveErrors',
                actions: ['reportErroredRowsToContext'],
              },
            ],
          },
        },
        editRowModalOpen: {
          on: {
            ADJUST_ROW: {
              target: 'validating',
              actions: ['adjustRow'],
            },
            CLOSE_EDIT_ROW_MODAL: 'validating',
          },
        },
        goodToGo: {
          on: {
            OPEN_EDIT_ROW_MODAL: {
              target: 'editRowModalOpen',
              actions: 'assignEditingRowIdToContext',
            },
            BEGIN_UPLOAD: 'complete',
            DELETE_ROW: {
              target: 'validating',
              actions: 'removeRowFromContext',
            },
          },
        },
        rowsHaveErrors: {
          on: {
            OPEN_EDIT_ROW_MODAL: {
              target: 'editRowModalOpen',
              actions: 'assignEditingRowIdToContext',
            },
            DELETE_ROW: {
              target: 'validating',
              actions: 'removeRowFromContext',
            },
          },
        },
        complete: {
          type: 'final',
        },
      },
    },
    uploading: {
      initial: 'checkingIfThereIsARowToUpload',
      onDone: 'displayingResults',
      states: {
        checkingIfThereIsARowToUpload: {
          on: {
            '': [
              {
                cond: 'isThereARowToUpload',
                target: 'uploadingRow',
              },
              {
                target: 'complete',
              },
            ],
          },
        },
        uploadingRow: {
          invoke: {
            src: 'uploadRow',
            onDone: [
              {
                cond: 'didUploadRowComeBackWithErrors',
                actions: 'recordThatRowUploadFailed',
                target: 'checkingIfThereIsARowToUpload',
              },
              {
                actions: ['recordThatRowUploadWasSuccessful'],
                target: 'checkingIfThereIsARowToUpload',
              },
            ],
          },
        },
        complete: {
          type: 'final',
        },
      },
    },
    displayingResults: {
      on: {
        RETRY_ONLY_FAILED_ROWS: {
          target: 'displayingFile',
          actions: ['moveErroredRowsToCache'],
        },
        START_FROM_BEGINNING: {
          target: 'awaitingFile',
          actions: ['clearRowsFromContext'],
        },
      },
    },
  },
});
  
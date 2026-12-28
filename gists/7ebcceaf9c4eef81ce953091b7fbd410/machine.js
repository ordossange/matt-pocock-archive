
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
  initial: 'beforeSending',
  on: {
    ANSWER_ON_BEHALF_OF_USER: {
      target: 'approved.answeredByAdmin',
    },
    ADMIN_MARK_AS_NA: {
      target: 'notApplicable',
    },
  },
  states: {
    beforeSending: {
      on: {
        ADMIN_SEND: {
          target: 'unanswered',
          actions: 'notifyUserThatQuestionHasBeenAsked',
        },
      },
      meta: {
        description: `Before the question has been sent`,
      },
    },
    notApplicable: {
      on: {
        ADMIN_MARK_AS_APPLICABLE: [{
          cond: 'hasBeenSentBefore',
          target: 'unanswered.askedAgain'
        }, {
          target: 'beforeSending'
        }]
      }
    },
    unanswered: {
      initial: 'neverAskedBefore',
      on: {
        ANSWERED: {
          target: 'pendingApproval',
        },
      },
      states: {
        neverAskedBefore: {
          on: {
            QUESTION_EDITED: {
              
            },
          }
          
        },
        answerRejected: {
          on: {
            APPROVE: {
              target: '#approved',
            },
            QUESTION_EDITED: {
              target: 'askedAgain',
            },
          }
        },
        askedAgain: {
          on: {
            APPROVE: {
              target: '#approved',
            },
            QUESTION_EDITED: {
              
            },
          }
        },
      },
    },
    pendingApproval: {
      on: {
        APPROVE: {
          target: 'approved',
        },
        REJECT: {
          target: 'unanswered.answerRejected',
        },
        QUESTION_EDITED: {
          target: 'superceded',
        },
      },
    },
    superceded: {
      on: {
        ADMIN_APPROVE_PREVIOUS_ANSWER: {
          target: 'approved.answeredByCustomer',
        },
        ADMIN_RE_ASK_QUESTION: {
          target: 'unanswered.askedAgain'
        }
      }
    },
    approved: {
      id: 'approved',
      initial: 'answeredByCustomer',
      on: {
        RE_ASKED: {
          target: 'unanswered.askedAgain',
        },
        QUESTION_EDITED: {
          target: 'superceded',
        },
      },
      states: {
        answeredByCustomer: {},
        answeredByAdmin: {},
      },
    },
  },
});
  
const matterportDemoMachine = Machine(
  {
    id: 'matterportDemo',
    initial: 'awaitingData',
    states: {
      awaitingData: {
        on: {
          RECEIVE_DATA: [
            {
              cond: 'isUnauthorised',
              target: 'youDoNotHavePermissionToViewThisPage',
            },
            {
              cond: 'viewingHasEnded',
              target: 'viewingHasEnded',
            },
            {
              cond: 'isViewerAndMeetingHasNotBegun',
              target: 'inViewerWaitingArea',
            },
            {
              target: 'inViewing',
            },
          ],
        },
      },
      inViewerWaitingArea: {
        initial: 'waiting',
        states: {
          waiting: {
            on: {
              REPORT_VIEWING_STARTED: 'meetingIsReady',
            },
          },
          meetingIsReady: {
            on: {
              JOIN_VIEWING: 'readyToJoin',
            },
          },
          readyToJoin: {
            type: 'final',
          },
        },
        onDone: 'inViewing',
      },
      youDoNotHavePermissionToViewThisPage: { type: 'final' },
      viewingHasEnded: {
        type: 'final',
      },
      inViewing: {
        type: 'parallel',
        activities: ['updateViewingWithMyPresence'],
        on: {
          END_VIEWING_AS_ADMIN: {
            actions: [
              'endViewing',
              'goToScheduledViewingsPage',
              'toastSayingYouHaveEndedTheViewing',
            ],
          },
          REPORT_VIEWING_ENDED: {
            target: 'viewingHasEnded',
          },
          LEAVE_VIEWING_AS_GUEST: {
            actions: ['goToLoginScreen', 'toastSayingYouHaveLeft'],
          },
        },
        states: {
          chatTabs: {
            initial: 'chatTab',
            states: {
              chatTab: {
                on: {
                  GO_TO_CALL_TAB: 'callTab',
                  SEND_CHAT_MESSAGE: {
                    actions: 'sendChatMessage',
                  },
                },
              },
              callTab: {
                initial: 'noNotificationBadge',
                states: {
                  noNotificationBadge: {
                    on: {
                      RECEIVE_NEW_MESSAGES: 'showNotificationBadge',
                    },
                  },
                  showNotificationBadge: {},
                },
                on: {
                  GO_TO_CHAT_TAB: 'chatTab',
                },
              },
            },
          },
          guideStatus: {
            initial: 'checkingGuideStatus',
            states: {
              checkingGuideStatus: {
                on: {
                  '': [
                    {
                      cond: 'isInControlOfTheViewing',
                      target: 'inControl',
                    },
                    {
                      target: 'notInControl',
                    },
                  ],
                },
              },
              inControl: {
                on: {
                  GIVE_CONTROL_BACK_TO_HOST: {
                    target: 'notInControl',
                    actions: 'giveControlToHost',
                  },
                  GIVE_CONTROL_TO_VIEWER: {
                    target: 'notInControl',
                    actions: 'giveControlToViewer',
                    cond: 'isHost',
                  },
                },
              },
              notInControl: {
                on: {
                  RETRIEVE_CONTROL_AS_HOST: {
                    target: 'inControl',
                    cond: 'isHost',
                    actions: 'giveControlToHost',
                  },
                  REPORT_IN_CONTROL: 'inControl',
                },
              },
            },
          },
          callStatus: {
            initial: 'checking',
            states: {
              checking: {
                on: {
                  '': [
                    {
                      cond: 'isHost',
                      target: 'performingChecks',
                    },
                    {
                      target: 'notInCall',
                    },
                  ],
                },
              },
              notInCall: {
                on: {
                  JOIN_CALL: 'performingChecks',
                },
              },
              performingChecks: {
                invoke: {
                  src: 'joinChimeCall',
                  onError: 'callErrored',
                  onDone: 'showingCallOptions',
                },
              },
              showingCallOptions: {
                on: {
                  BEGIN: 'inCall',
                },
              },
              inCall: {
                type: 'parallel',
                on: {
                  END_CALL: 'notInCall',
                },
                states: {
                  video: {
                    initial: 'checking',
                    states: {
                      checking: {
                        on: {
                          '': [
                            {
                              cond: 'choseNoVideo',
                              target: 'noVideo',
                            },
                            {
                              cond: 'isHost',
                              target: 'video',
                            },
                            {
                              target: 'noVideo',
                            },
                          ],
                        },
                      },
                      noVideo: {
                        on: {
                          TURN_ON_VIDEO: {
                            cond: 'isHost',
                            target: 'showingVideoOptions',
                          },
                        },
                      },
                      showingVideoOptions: {
                        on: {
                          CHOOSE_VIDEO_OPTION: {
                            cond: 'isHost',
                            target: 'video',
                          },
                        },
                      },
                      video: {
                        on: {
                          HIDE_VIDEO: 'noVideo',
                        },
                      },
                    },
                  },
                  microphone: {
                    initial: 'checking',
                    states: {
                      checking: {
                        on: {
                          '': [
                            {
                              cond: 'isHost',
                              target: 'unmuted',
                            },
                            {
                              cond: 'choseMicrophoneUnmuted',
                              target: 'unmuted',
                            },
                            {
                              target: 'muted',
                            },
                          ],
                        },
                      },
                      muted: {
                        onEntry: 'ensureMicrophoneMuted',
                        on: {
                          UNMUTE: 'unmuted',
                          HEAR_LOUD_SOUND_FROM_MICROPHONE: {
                            actions: 'showToastWarningThatTheyAreMuted',
                          },
                        },
                      },
                      unmuted: {
                        onEntry: 'ensureMicrophoneUnmuted',
                        on: {
                          MUTE: 'muted',
                        },
                      },
                    },
                  },
                },
              },
              callErrored: {
                type: 'final',
              },
            },
          },
        },
      },
    },
  },
  {
    guards: {
      isViewerAndMeetingHasNotBegun: () => false,
      isHost: () => true,
      isUnauthorised: () => false,
      isInControlOfTheViewing: () => false,
      viewingHasEnded: () => false,
      choseNoVideo: () => false,
      choseMicrophoneUnmuted: () => false,
    },
  },
);
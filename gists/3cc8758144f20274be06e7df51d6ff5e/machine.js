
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
    id: 'matterportDemo',
    initial: 'awaitingData',
    context: {
      audioInputDevices: [],
      audioOutputDevices: [],
      videoInputDevices: [],
      isJoiningMuted: false,
    },
    on: {
      RECEIVE_DATA: {
        actions: 'assignDataToContext',
      },
    },
    states: {
      awaitingData: {
        on: {
          RECEIVE_DATA: [
            {
              cond: 'isUnauthorised',
              target: 'youDoNotHavePermissionToViewThisPage',
            },
            {
              cond: 'hasNeverLoggedInToThisViewingBefore',
              target: 'creatingUserViewing',
            },
            {
              cond: 'viewingHasEnded',
              target: 'viewingHasEnded',
              actions: 'assignDataToContext',
            },
            {
              cond: 'isViewerAndHostIsNotHere',
              target: 'inViewerWaitingArea',
              actions: 'assignDataToContext',
            },
            {
              cond: 'isViewerAndMeetingHasNotBegun',
              target: 'inViewerWaitingArea',
              actions: 'assignDataToContext',
            },
            {
              target: 'inViewing',
              actions: 'assignDataToContext',
            },
          ],
        },
      },
      creatingUserViewing: {
        invoke: {
          src: 'createUserViewing',
          onDone: 'awaitingData',
          onError: 'youDoNotHavePermissionToViewThisPage',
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
          GIVE_CONTROL_BACK_TO_HOST: {
            actions: 'giveControlToHost',
            cond: 'isNotHost',
          },
          GIVE_CONTROL_TO_VIEWER: {
            actions: 'giveControlToViewer',
            cond: 'isHost',
          },
          RETRIEVE_CONTROL_AS_HOST: {
            cond: 'isHost',
            actions: 'giveControlToHost',
          },
        },
        states: {
          chatTabs: {
            initial: 'callTab',
            states: {
              chatTab: {
                on: {
                  GO_TO_CALL_TAB: 'callTab',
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
          callStatus: {
            initial: 'requestingChimeAudioOptions',
            states: {
              notInCall: {
                on: {
                  JOIN_CALL: 'requestingChimeAudioOptions',
                },
                onEntry: 'reportHasNotJoinedCall',
              },
              requestingChimeAudioOptions: {
                invoke: {
                  src: 'requestChimeAudioOptions',
                  onError: 'callErrored',
                  onDone: [
                    {
                      target: 'showingInitialCallOptionsModal',
                      actions: 'assignOptionsToState',
                    },
                  ],
                },
              },
              showingInitialCallOptionsModal: {
                on: {
                  BEGIN_CALL: [
                    {
                      cond: 'hasProvidedAnInputDevice',
                      target: 'beginningCall',
                    },
                  ],
                  BEGIN_CALL_MUTED: [
                    {
                      cond: 'hasProvidedAnInputDevice',
                      target: 'beginningCall',
                      actions: assign(() => {
                        return {
                          isJoiningMuted: true,
                        };
                      }),
                    },
                  ],
                  CHOOSE_DEVICE: {
                    actions: 'assignDeviceToContext',
                  },
                  REFUSE_TO_JOIN_CALL: 'notInCall',
                },
              },
              beginningCall: {
                invoke: {
                  src: 'joiningChimeCall',
                  onDone: 'inCall',
                  onError: 'callErrored',
                },
              },
              inCall: {
                type: 'parallel',
                on: {
                  END_CALL: 'notInCall',
                },
                onEntry: 'reportHasJoinedCall',
                states: {
                  callOptionsModal: {
                    initial: 'closed',
                    states: {
                      closed: {
                        on: {
                          OPEN_CALL_OPTIONS_MODAL: 'open',
                        },
                      },
                      open: {
                        on: {
                          CLOSE_CALL_OPTIONS_MODAL: 'closed',
                          CHOOSE_DEVICE: {
                            actions: [
                              'assignDeviceToContext',
                              'tellChimeThatIChoseANewDevice',
                            ],
                          },
                        },
                      },
                    },
                  },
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
                        onEntry: ['reportHostIsNotSharingVideo'],
                        on: {
                          TURN_ON_VIDEO: {
                            cond: 'isHost',
                            target: 'showingVideoOptions',
                          },
                        },
                      },
                      showingVideoOptions: {
                        on: {
                          CHOOSE_DEVICE: {
                            actions: 'assignDeviceToContext',
                          },
                          CONFIRM_VIDEO_OPTION: {
                            cond: 'hasSelectedAVideoInputDevice',
                            target: 'video',
                            actions: ['turnOnVideoOnChime'],
                          },
                          CANCEL_VIDEO_OPTIONS_MODAL: 'noVideo',
                        },
                      },
                      video: {
                        onEntry: ['reportHostIsSharingVideo'],
                        onExit: ['reportHostIsNotSharingVideo'],
                        on: {
                          HIDE_VIDEO: {
                            target: 'noVideo',
                            actions: 'turnOffVideoOnChime',
                          },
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
                              cond: 'choseMicrophoneMuted',
                              target: 'muted',
                            },
                            {
                              target: 'unmuted',
                            },
                          ],
                        },
                      },
                      muted: {
                        onEntry: 'ensureMicrophoneMuted',
                        on: {
                          UNMUTE: 'unmuted',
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
                onEntry: 'reportHasNotJoinedCall',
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
      choseMicrophoneMuted: () => false,
    },
    activities: {},
  },);
  
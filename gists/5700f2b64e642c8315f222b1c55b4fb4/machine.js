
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
  
  const fetchMachine = Machine(
  {
    id: 'matterportDemo',
    initial: 'awaitingPermissions',
    context: {
      audioInputDevices: [],
      audioOutputDevices: [],
      videoInputDevices: [],
      isJoiningMuted: false,
      loggedInUserUsername: null,
    },
    states: {
      awaitingPermissions: {
        initial: 'awaitingInitialData',
        on: {
          REPORT_NO_PERMISSION_TO_VIEW: 'youDoNotHavePermissionToViewThisPage',
        },
        states: {
          awaitingInitialData: {
            on: {
              RECEIVE_DATA: {
                actions: 'assignDataToContext',
                target: 'checkingLoginStatus',
              },
            },
          },
          checkingLoginStatus: {
            on: {
              '': [
                {
                  cond: (context) => {
                    return context.authStatus === 'loggedIn';
                  },
                  target: 'isLoggedIn',
                },
                {
                  cond: (context) => context.authStatus === 'loggedOut',
                  target: 'isAnonymous',
                },
              ],
            },
          },
          errored: {
            onEntry: send('REPORT_NO_PERMISSION_TO_VIEW'),
          },
          isLoggedIn: {
            on: {
              '': [{ target: 'awaitingFirstPacketOfData' }],
            },
          },
          isAnonymous: {
            initial: 'checkingForSessionIdInLocalStorage',
            states: {
              checkingForSessionIdInLocalStorage: {
                invoke: {
                  src: 'checkForSessionId',
                  onDone: {
                    target: 'checkingForAccess',
                    actions: assign((context, event) => {
                      return {
                        anonymousSessionId: event.data,
                      };
                    }),
                  },
                },
              },
              checkingForAccess: {
                on: {
                  '': [
                    {
                      cond: (context) => Boolean(context.anonymousSessionId),
                      target: 'checksComplete',
                    },
                    {
                      cond: (context) => {
                        return Boolean(context.passcodeOnSearchParams);
                      },
                      target: 'checkingUserPin',
                    },
                    {
                      actions: send('REPORT_NO_PERMISSION_TO_VIEW'),
                      target: 'errored',
                    },
                  ],
                },
              },
              checkingUserPin: {
                invoke: {
                  src: 'checkUserPin',
                  onDone: {
                    target: 'checksComplete',
                    actions: [
                      'saveSessionIdToLocalStorage',
                      assign((context, event) => ({
                        anonymousSessionId: event.data,
                      })),
                    ],
                  },
                  onError: {
                    actions: send('REPORT_NO_PERMISSION_TO_VIEW'),
                  },
                },
              },
              errored: {
                onEntry: send('REPORT_NO_PERMISSION_TO_VIEW'),
              },
              checksComplete: {
                type: 'final',
              },
            },
            onDone: 'awaitingFirstPacketOfData',
          },
          awaitingFirstPacketOfData: {
            onEntry: 'startDataStream',
            on: {
              RECEIVE_DATA: [
                {
                  cond: (c, e) => {
                    return Boolean(
                      e.dataHasErrored || e.data?.Viewings_by_pk === null,
                    );
                  },
                  actions: send('REPORT_NO_PERMISSION_TO_VIEW'),
                  target: 'errored',
                },
                {
                  cond: (c, e) => {
                    return Boolean(e.data?.Viewings_by_pk);
                  },
                  actions: 'assignDataToContext',
                  target: 'complete',
                },
              ],
            },
          },
          complete: {
            type: 'final',
          },
        },
        onDone: [
          {
            cond: (context) => {
              const hasLoggedInBefore = Boolean(
                context.data?.Viewings_by_pk?.Viewers.find(
                  (v) =>
                    v.User?.id === context.loggedInUserUsername ||
                    v.anonymous_session?.user_id === context.anonymousSessionId,
                ),
              );
              return !hasLoggedInBefore;
            },
            target: 'creatingUserViewing',
          },
          { target: 'processingData' },
        ],
      },
      processingData: {
        on: {
          '': [
            {
              cond: (context, event) => {
                const isLoggedInButCannotAccessThisPage =
                  Boolean(context.loggedInUserUsername) &&
                  !context.data?.Viewings_by_pk;
                return Boolean(isLoggedInButCannotAccessThisPage);
              },
              target: 'youDoNotHavePermissionToViewThisPage',
            },
            {
              cond: (context, event) => {
                const isViewer =
                  context.data?.Viewings_by_pk?.owner_id !==
                  context.loggedInUserUsername;

                if (!isViewer) return false;

                const hostViewer = context.data?.Viewings_by_pk?.Viewers.find(
                  (viewer) =>
                    viewer.User?.id === context.data?.Viewings_by_pk?.owner_id,
                );

                if (!hostViewer) return true;
                return !isUserInTheViewing({
                  lastSeenUtc: hostViewer.last_seen_utc,
                  loggedInUsername: context.loggedInUserUsername || undefined,
                  viewerUserId: hostViewer.User?.id,
                });
              },
              target: 'inViewerWaitingArea',
            },
            {
              cond: (context) => {
                const viewingHasEnded = Boolean(
                  context.data?.Viewings_by_pk?.ended_at,
                );
                return viewingHasEnded;
              },
              target: 'viewingHasEnded',
            },
            {
              target: 'inViewing',
            },
          ],
        },
      },
      creatingUserViewing: {
        initial: 'checkingIfUserIsAnonymous',
        states: {
          checkingIfUserIsAnonymous: {
            on: {
              '': [
                {
                  cond: (context) => Boolean(context.anonymousSessionId),
                  target: 'addingDisplayName',
                },
                { target: 'creating' },
              ],
            },
          },
          addingDisplayName: {
            on: {
              ADDED_DISPLAY_NAME: {
                actions: assign((context, event) => {
                  return {
                    chosenDisplayName: event.name,
                  };
                }),
                target: 'creating',
              },
            },
          },
          creating: {
            invoke: {
              src: 'createUserViewing',
              onError: 'errored',
              onDone: 'complete',
            },
          },
          errored: {
            onEntry: send('REPORT_NO_PERMISSION_TO_VIEW'),
          },
          complete: {
            type: 'final',
          },
        },
        on: {
          REPORT_NO_PERMISSION_TO_VIEW: 'youDoNotHavePermissionToViewThisPage',
        },
        onDone: 'processingData',
      },
      inViewerWaitingArea: {
        initial: 'waiting',
        on: {
          RECEIVE_DATA: {
            actions: 'assignDataToContext',
          },
        },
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
          RECEIVE_DATA: {
            actions: 'assignDataToContext',
          },
          END_VIEWING_AS_HOST: {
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
                      target: 'beginningCall',
                    },
                  ],
                  BEGIN_CALL_MUTED: [
                    {
                      target: 'beginningCall',
                      actions: assign((context) => {
                        return {
                          ...context,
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
      isTryingToAccessViaPasscode: () => false,
      isInControlOfTheViewing: () => false,
      viewingHasEnded: () => false,
      choseNoVideo: () => false,
      choseMicrophoneMuted: () => false,
    },
    activities: {},
  },
).withConfig({
  guards: {
    hasAnonymousSessionId: (context, event) => {
      if (event.type !== 'RECEIVE_DATA') return false;
      return (
        Boolean(context.anonymousSessionId) &&
        event.authStatus === 'loggedOut' &&
        !event.data
      );
    },
    isHost: (context) =>
      context.data?.Viewings_by_pk?.owner_id === context.loggedInUserUsername,
    isNotHost: (context) =>
      context.data?.Viewings_by_pk?.owner_id !== context.loggedInUserUsername,
    isLoggedOut: (context, event) => {
      if (event.type !== 'RECEIVE_DATA') return false;
      return event.authStatus === 'loggedOut' && !event.data;
    },
    isTryingToAccessViaPasscode: (context, event) => {
      if (event.type !== 'RECEIVE_DATA') return false;
      return (
        event.authStatus === 'loggedOut' &&
        Boolean(event.passcodeOnSearchParams) &&
        !event.data
      );
    },
    isInControlOfTheViewing: (context) => {
      const controllerId = getControllerIdFromData(context?.data);
      return Boolean(
        controllerId && controllerId === context.loggedInUserUsername,
      );
    },
    choseNoVideo: (context) => !context.selectedVideoInputDevice,
    choseMicrophoneMuted: (context) => context.isJoiningMuted,
    hasSelectedAVideoInputDevice: (context) =>
      Boolean(context.selectedVideoInputDevice),
  },
})
  
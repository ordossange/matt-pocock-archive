const videoViewMachine = Machine(
  {
    context: {
      localIp: "",
      timeToStartVideoFrom: 0,
      isConnectedToNetwork: false,
      isConnectedToExternalScreen: false,
      src: "",
      videoId: "",
      videoViewId: "",
      timeElapsed: undefined,
    },
    initial: "idle",
    states: {
      idle: {
        on: {
          PLAY_VIDEO: "pendingResumeModal",
        },
      },
      pendingResumeModal: {
        initial: "checkingInternetConnection",
        onDone: [
          {
            cond: context => context.timeElapsed > 0,
            target: "showingResumeModal",
          },
          {
            target: "playing",
          },
        ],
        states: {
          checkingInternetConnection: {
            on: {
              "": [
                {
                  cond: "isNotConnectedToInternet",
                  target: "checkingRealmForVideoView",
                },
                {
                  target: "fetchingMostRecentVideoView",
                },
              ],
            },
          },
          fetchingMostRecentVideoView: {
            invoke: {
              src: () => Promise.resolve(),
              onDone: [
                {
                  action: assign({
                    timeElapsed: (context, event) => event.data["time-elapsed"],
                  }),
                  target: "creatingVideoView",
                },
              ],
              onError: "creatingVideoView",
            },
          },
          creatingVideoView: {
            invoke: {
              src: () => Promise.resolve(),
              onDone: [
                {
                  target: "checkingRealmForVideoView",
                  cond: context => typeof context.timeElapsed === "undefined",
                },
              ],
            },
          },
          checkingRealmForVideoView: {
            invoke: {
              src: () => Promise.resolve(),
              onDone: "complete",
            },
          },
          complete: {
            type: "final",
          },
        },
      },
      showingResumeModal: {},
      playing: {
        initial: 'checkingTypeToPlay',
        onDone: 'stopping',
        states: {
          checkingTypeToPlay: {
            on: {
              '': [{
                cond: 'shouldPlayOfflineBrightcoveVideo',
                target: 'playingOfflineBrightcoveVideo'
              }]
            }
          },
          playingBrightcoveVideo: {},
          playingOfflineBrightcoveVideo: {},
          playingFromQNAP: {},
        },
        on: {
          TRACK_VIDEO_VIEW: [{ actions: "updateVideoView" }],
        },
      },
      paused: {},
      seeking: {},
      stopping: {
        states: {
          sendingVideoView: {},
        },
      },
    },
  },
  {
    guards: {
      isNotConnectedToInternet: context => !context.isConnectedToNetwork,
    },
  },
);

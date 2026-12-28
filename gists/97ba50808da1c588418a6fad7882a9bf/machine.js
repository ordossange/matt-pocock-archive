  const videoMachine = Machine({
    id: 'video',
    initial: 'idle',
    states: {
      idle: {
        on: {
          PLAY_VIDEO_THE_USER_HAS_NOT_PLAYED_BEFORE: 'playing',
          PLAY_VIDEO_A_USER_HAS_PLAYED_BEFORE: 'showingResumeOrPlayModal'
        }
      },
      showingResumeOrPlayModal: {
        on: {
          PLAY: 'playing',
        RESUME: 'playing'
        }
        
      },
      errored: {
        on: {
          CLOSE: 'idle'
        }
      },
      playing: {
        on: {
          VIDEO_ERROR: 'errored',
          PROGRESS: {
            actions: 'reportProgressToApi'
          },
          COMPLETE: 'idle'
        }
      },
    }
  });
  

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
  
  const videoBannerMachine = Machine({
    id: 'videoBanner',
    initial: 'initial',
    context: {
      hasImageLoaded: false,
    },
    states: {
      initial: {
        on: {
          '': [
            {
              cond: 'areVideoAndImageLoaded',
              target: 'autoplayVideo'
            },
            {
              cond: 'isImageLoaded',
              target: 'loadingVideo'
            },
            {
              target: 'loadingImage'
            }
          ]
        }
      },
      loadingVideo: {
        on: {
          VIDEO_LOADED: 'autoplayVideo',
          VIDEO_ERROR: 'videoComplete'
        }
      },
      loadingImage: {
        on: {
          IMAGE_LOADED: 'loadingVideo'
        }
      },
      autoplayVideo: {
        on: {
          VIDEO_END: 'videoComplete',
          SCROLL_AWAY: 'videoPausedInView',
          SHOW_ANOTHER_SLIDE: 'videoPausedOutOfView'
        }
      },
      videoComplete: {
        type: 'final'
      },
      videoPausedOutOfView: {
        on: {
          SHOW_SLIDE: 'autoplayVideo'
        }
      },
      videoPausedInView: {
        on: {
          SCROLL_IN: 'autoplayVideo',
        }
      }
    },
  }, {
    guards: {
      areVideoAndImageLoaded: () => false,
      isImageLoaded: () => false
    }
  });
  
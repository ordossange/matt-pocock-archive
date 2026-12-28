Machine(
  {
    initial: 'noWarning',
    on: {
      REPORT_NETWORK_QUALITY: {
        actions: ['assignNetworkQualityToContext'],
      },
    },
    states: {
      noWarning: {
        id: 'noNetworkQualityWarning',
        on: {
          REPORT_NETWORK_QUALITY: [
            {
              cond: 'isNetworkQualityBadOrWorse',
              target: 'showingWarning',
              actions: ['assignNetworkQualityToContext'],
            },
          ],
        },
      },
      showingWarning: {
        initial: 'preventingClosingTooQuickly',
        on: {
          DISMISS_NETWORK_QUALITY_WARNING: 'hasDismissedWarning',
        },
        states: {
          preventingClosingTooQuickly: {
            after: {
              2000: 'canCloseAutomatically',
            },
          },
          canCloseAutomatically: {
            on: {
              REPORT_NETWORK_QUALITY: {
                cond: 'hasNetworkQualityImproved',
                target: '#noNetworkQualityWarning',
                actions: ['assignNetworkQualityToContext'],
              },
            },
          },
        },
      },
      hasDismissedWarning: {},
    },
  }
);

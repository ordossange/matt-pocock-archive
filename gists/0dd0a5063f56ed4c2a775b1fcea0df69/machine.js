
  const dayMachine = Machine({
    id: 'day',
    initial: 'asleep',
    context: {
    },
    states: {
      asleep: {
        on: {
          NEXT: 'makeTeaForLou'
        }
      },
      makeTeaForLou: {
        on: {
          NEXT: [
            {
              cond: 'notEnoughSleep',
              target: 'showering',
            },
            {
              target: 'gym'
            }
          ]
        }
      },
      gym: {
        on: {
          NEXT: 'showering'
        }
      },
      showering: {
        on: {
          NEXT: 'eatingBreakfast'
        }
      },
      eatingBreakfast: {
        on: {
          NEXT: [
            {
              cond: 'thereIsWashingToDo',
              target: 'washingUpAfterBreakfast'
              
            },
            {
              
            }
          ]
        }
      },
      washingUpAfterBreakfast: {
        on: {
          NEXT: [
            {
              cond: 'thereIsWashingToHangOut',
              target: 'hangingOutWashing'
            }
          ]
        }
      },
      hangingOutWashing: {
        on: {
          NEXT: 'workingMorning'
        }
      },
      workingMorning: {
        on: {
          NEXT: [
            {
              cond: 'louIsMakingLunch',
              target: 'eatLunch'
            },
            {
              target: 'makeLunch'
            }
          ]
        }
      },
      makeLunch: {
        on: {
          NEXT: 'eatLunch'
        }
      },
      eatLunch: {
        on: {
          NEXT: 'workingAfternoon'
        }
      },
      workingAfternoon: {}
    }
  }, {
    guards: {
      notEnoughSleep: () => false,
      thereIsWashingToDo: () => true,
      thereIsWashingToHangOut: () => true,
      louIsMakingLunch: () => false
    }
  });
  
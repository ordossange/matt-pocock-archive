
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
  id: "servicesAndMachinesCrudModel",
  initial: "nothingCreated",
  states: {
    nothingCreated: {
      on: {
        CREATE_SYSTEM: {
          target: "systemCreated",
        },
      },
      meta: {
        test: async () => {
          const user = await getLoggedInUser();

          expect(user.machinesCount).toEqual(0);
          expect(user.systemsCount).toEqual(0);
        },
      },
    },
    systemCreated: {
      type: "parallel",
      meta: {
        test: async () => {
          const user = await getLoggedInUser();

          expect(user.systemsCount).toEqual(1);
        },
      },
      states: {
        editState: {
          initial: "noEditMade",
          states: {
            noEditMade: {
              on: {
                UPDATE_SYSTEM: {
                  target: "editMade",
                },
              },
            },
            editMade: {
              meta: {
                test: async () => {
                  const user = await getLoggedInUser();

                  expect(user.systems[0].name).toEqual("Updated System Name");
                },
              },
            },
          },
        },
        childMachines: {
          initial: "noMachinesInside",
          states: {
            noMachinesInside: {
              on: {
                CREATE_MACHINE: {
                  target: "oneMachineCreated",
                },
              },
              meta: {
                test: async () => {
                  const user = await getLoggedInUser();

                  expect(user.machinesCount).toEqual(0);
                },
              },
            },
            oneMachineCreated: {
              initial: "noEditMade",
              on: {
                DELETE_SYSTEM: {
                  target: "#couldNotDeleteSystemBecauseMachinesAreInside",
                },
                CREATE_MACHINE: {
                  target: "twoMachinesCreated",
                },
              },
              meta: {
                test: async () => {
                  const user = await getLoggedInUser();

                  expect(user.machinesCount).toEqual(1);
                },
              },
              states: {
                noEditMade: {
                  meta: {
                    test: async () => {
                      const user = await getLoggedInUser();

                      expect(user.machines[0].name).toEqual("Machine Name");
                    },
                  },
                  on: {
                    UPDATE_MACHINE: {
                      target: "editMade",
                    },
                  },
                },
                editMade: {
                  meta: {
                    test: async () => {
                      const user = await getLoggedInUser();

                      expect(user.machines[0].name).toEqual(
                        "Updated Machine Name",
                      );
                    },
                  },
                },
              },
            },
            twoMachinesCreated: {
              meta: {
                test: async () => {
                  const user = await getLoggedInUser();

                  expect(user.machinesCount).toEqual(2);
                },
              },
              on: {
                DELETE_SYSTEM: {
                  target: "#couldNotDeleteSystemBecauseMachinesAreInside",
                },
                DELETE_MACHINE: {
                  target: "oneMachineRemaining",
                },
              },
            },
            oneMachineRemaining: {
              meta: {
                test: async () => {
                  const user = await getLoggedInUser();

                  expect(user.machinesCount).toEqual(1);
                },
              },
              on: {
                DELETE_SYSTEM: {
                  target: "#couldNotDeleteSystemBecauseMachinesAreInside",
                },
                DELETE_MACHINE: {
                  target: "noMachinesRemaining",
                },
              },
            },
            noMachinesRemaining: {
              meta: {
                test: async () => {
                  const user = await getLoggedInUser();

                  expect(user.machinesCount).toEqual(0);
                },
              },
              on: {
                DELETE_SYSTEM: {
                  target: "#systemDeleted",
                },
              },
            },
          },
        },
      },
    },
    couldNotDeleteSystemBecauseMachinesAreInside: {
      id: "couldNotDeleteSystemBecauseMachinesAreInside",
      meta: {
        test: async () => {
          const user = await getLoggedInUser();
          const error = await testUtils.queryServerAndExpectFailure({
            query: gql`
              mutation ($id: String!) {
                deleteSystem(id: $id) {
                  id
                }
              }
            `,
            variables: {
              id: user.systems[0].id,
            },
          });

          expect(error.extensions.code).toEqual(
            "system_cannot_be_deleted_if_machines_inside",
          );
        },
      },
    },
    systemDeleted: {
      id: "systemDeleted",
      meta: {
        test: async () => {
          const user = await getLoggedInUser();

          expect(user.systemsCount).toEqual(0);
        },
      },
    },
  },
});
  
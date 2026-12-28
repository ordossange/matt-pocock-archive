import { Machine, UpdatePropertyStateMachine } from 'xstate';

interface Context {
  imageId?: string;
  isDeletingImage: boolean;
}

type Event = {
  type: 'UPDATE';
  mode: UpdateMode;
};

const machine: UpdatePropertyStateMachine = Machine<Context, Event>({});
  
const [state, dispatch, service] = useMachine(updatePropertyMachine, {
  services: {},
});

state.matches('addingImage');
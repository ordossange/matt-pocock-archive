import { useMachine } from '@xstate/compiled/react';
import { machine } from './firebaseMachine.machine';
import * as firebase from 'firebase';

const App = () => {
  const [state, dispatch] = useMachine(machine, {
    services: {
      callFirebaseFunction: () => {
        firebase.doSomething();
      },
    },
  });
};

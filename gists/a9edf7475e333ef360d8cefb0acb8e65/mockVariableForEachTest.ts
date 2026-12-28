import produce from 'immer';

export const mockVariableForEachTest = <T>(
  initial: T,
): [() => T, (func: (mock: T) => void) => void] => {
  let variable = initial;

  const modify = (func: (variable: T) => void) => {
    variable = produce(variable, func);
  };

  afterEach(() => {
    modify(() => initial);
  });

  return [() => variable, modify];
};

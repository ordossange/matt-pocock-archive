const createUser = async (event: CreateUserReceivableEvent, callback: (event: CreateUserSendableEvent) => void) => {
  if (event.type === 'SUBMIT') {
    const data = await doSomething();
    callback({ type: "SUCCESS", data })
  }
}